const cron = require('node-cron');
const { EventEmitter } = require('events');

// In-memory scheduled posts storage
const scheduledPosts = new Map();
const eventEmitter = new EventEmitter();

// Scheduler state
let isRunning = false;
let currentScheduledTask = null;

/**
 * Schedule a post for publication
 * @param {Object} post - The post to schedule
 * @param {string|Date} publishAt - When to publish the post
 * @returns {Object} The scheduled post entry
 */
function schedulePost(post, publishAt) {
  const publishDate = new Date(publishAt);
  
  if (isNaN(publishDate.getTime())) {
    throw new Error('Invalid publish date');
  }

  if (publishDate < new Date()) {
    throw new Error('Cannot schedule posts in the past');
  }

  const scheduleEntry = {
    id: `schedule_${Date.now()}_${post.id}`,
    post,
    publishAt: publishDate.toISOString(),
    status: 'scheduled',
    createdAt: new Date().toISOString(),
    platform: post.platform
  };

  scheduledPosts.set(scheduleEntry.id, scheduleEntry);
  
  // Emit event for real-time integrations
  eventEmitter.emit('postScheduled', scheduleEntry);
  
  return scheduleEntry;
}

/**
 * Get all scheduled posts
 * @param {Object} filters - Optional filters
 * @returns {Array} List of scheduled posts
 */
function getScheduledPosts(filters = {}) {
  let posts = Array.from(scheduledPosts.values());

  if (filters.platform) {
    posts = posts.filter(p => p.platform === filters.platform);
  }

  if (filters.status) {
    posts = posts.filter(p => p.status === filters.status);
  }

  if (filters.fromDate) {
    const fromDate = new Date(filters.fromDate);
    posts = posts.filter(p => new Date(p.publishAt) >= fromDate);
  }

  if (filters.toDate) {
    const toDate = new Date(filters.toDate);
    posts = posts.filter(p => new Date(p.publishAt) <= toDate);
  }

  return posts.sort((a, b) => new Date(a.publishAt) - new Date(b.publishAt));
}

/**
 * Cancel a scheduled post
 * @param {string} scheduleId - The schedule entry ID
 * @returns {boolean} Whether the cancellation was successful
 */
function cancelPost(scheduleId) {
  const schedule = scheduledPosts.get(scheduleId);
  
  if (!schedule) {
    // Also try to find by post ID
    for (const [id, entry] of scheduledPosts.entries()) {
      if (entry.post.id === scheduleId) {
        scheduledPosts.delete(id);
        eventEmitter.emit('postCancelled', { id, schedule: entry });
        return true;
      }
    }
    return false;
  }

  schedule.status = 'cancelled';
  scheduledPosts.delete(scheduleId);
  eventEmitter.emit('postCancelled', { id: scheduleId, schedule });
  
  return true;
}

/**
 * Get posts due for publication
 * @returns {Array} Posts that are due
 */
function getDuePosts() {
  const now = new Date();
  const duePosts = [];

  for (const [id, schedule] of scheduledPosts.entries()) {
    if (schedule.status === 'scheduled' && new Date(schedule.publishAt) <= now) {
      duePosts.push({ id, ...schedule });
    }
  }

  return duePosts;
}

/**
 * Mark a post as published
 * @param {string} scheduleId - The schedule entry ID
 * @returns {Object} Updated schedule entry
 */
function markAsPublished(scheduleId) {
  const schedule = scheduledPosts.get(scheduleId);
  
  if (!schedule) {
    throw new Error('Scheduled post not found');
  }

  schedule.status = 'published';
  schedule.publishedAt = new Date().toISOString();
  scheduledPosts.set(scheduleId, schedule);
  
  eventEmitter.emit('postPublished', schedule);
  
  return schedule;
}

/**
 * Start the scheduler cron job
 * @param {Function} publishCallback - Function to call when a post is due
 */
function startScheduler(publishCallback) {
  if (isRunning) {
    console.log('Scheduler already running');
    return;
  }

  // Check for due posts every minute
  currentScheduledTask = cron.schedule('* * * * *', async () => {
    try {
      const duePosts = getDuePosts();
      
      for (const schedule of duePosts) {
        console.log(`Publishing scheduled post: ${schedule.post.id}`);
        
        // Mark as processing
        schedule.status = 'processing';
        scheduledPosts.set(schedule.id, schedule);
        
        try {
          // Call the publish callback
          if (publishCallback) {
            await publishCallback(schedule);
          }
          
          // Mark as published
          markAsPublished(schedule.id);
          
        } catch (error) {
          console.error(`Error publishing post ${schedule.id}:`, error);
          schedule.status = 'failed';
          schedule.error = error.message;
          scheduledPosts.set(schedule.id, schedule);
          
          eventEmitter.emit('postFailed', schedule);
        }
      }
    } catch (error) {
      console.error('Scheduler error:', error);
    }
  });

  isRunning = true;
  console.log('Post scheduler started');
}

/**
 * Stop the scheduler
 */
function stopScheduler() {
  if (currentScheduledTask) {
    currentScheduledTask.stop();
    currentScheduledTask = null;
  }
  isRunning = false;
  console.log('Post scheduler stopped');
}

/**
 * Get scheduler status
 * @returns {Object} Scheduler status
 */
function getSchedulerStatus() {
  const stats = {
    isRunning,
    totalScheduled: scheduledPosts.size,
    byStatus: {},
    byPlatform: {}
  };

  for (const schedule of scheduledPosts.values()) {
    // Count by status
    stats.byStatus[schedule.status] = (stats.byStatus[schedule.status] || 0) + 1;
    
    // Count by platform
    stats.byPlatform[schedule.platform] = (stats.byPlatform[schedule.platform] || 0) + 1;
  }

  return stats;
}

/**
 * Reschedule a post
 * @param {string} scheduleId - The schedule entry ID
 * @param {string|Date} newPublishAt - New publication time
 * @returns {Object} Updated schedule entry
 */
function reschedulePost(scheduleId, newPublishAt) {
  const schedule = scheduledPosts.get(scheduleId);
  
  if (!schedule) {
    throw new Error('Scheduled post not found');
  }

  const publishDate = new Date(newPublishAt);
  
  if (isNaN(publishDate.getTime())) {
    throw new Error('Invalid publish date');
  }

  if (publishDate < new Date()) {
    throw new Error('Cannot reschedule to a past time');
  }

  schedule.publishAt = publishDate.toISOString();
  schedule.status = 'scheduled';
  schedule.rescheduledAt = new Date().toISOString();
  
  scheduledPosts.set(scheduleId, schedule);
  eventEmitter.emit('postRescheduled', schedule);
  
  return schedule;
}

/**
 * Clear all scheduled posts (use with caution)
 */
function clearAllScheduled() {
  const count = scheduledPosts.size;
  scheduledPosts.clear();
  eventEmitter.emit('allCleared', { count });
  return { cleared: count };
}

// Export all functions
module.exports = {
  schedulePost,
  getScheduledPosts,
  cancelPost,
  getDuePosts,
  markAsPublished,
  startScheduler,
  stopScheduler,
  getSchedulerStatus,
  reschedulePost,
  clearAllScheduled,
  eventEmitter
};
