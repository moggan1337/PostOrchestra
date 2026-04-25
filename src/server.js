const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');
const { generateContent } = require('./ai/contentGenerator');
const { schedulePost, getScheduledPosts, cancelPost } = require('./scheduler/postScheduler');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// In-memory storage (replace with database in production)
const calendars = new Map();
const posts = new Map();

// API Routes

// Create a new content calendar
app.post('/api/calendars', (req, res) => {
  const { name, platforms, topics } = req.body;
  const calendar = {
    id: uuidv4(),
    name,
    platforms: platforms || ['twitter', 'linkedin', 'instagram'],
    topics: topics || [],
    createdAt: new Date().toISOString(),
    posts: []
  };
  calendars.set(calendar.id, calendar);
  res.status(201).json(calendar);
});

// Get all calendars
app.get('/api/calendars', (req, res) => {
  const allCalendars = Array.from(calendars.values());
  res.json(allCalendars);
});

// Get single calendar
app.get('/api/calendars/:id', (req, res) => {
  const calendar = calendars.get(req.params.id);
  if (!calendar) {
    return res.status(404).json({ error: 'Calendar not found' });
  }
  res.json(calendar);
});

// Generate AI content for a calendar
app.post('/api/calendars/:id/generate', async (req, res) => {
  const calendar = calendars.get(req.params.id);
  if (!calendar) {
    return res.status(404).json({ error: 'Calendar not found' });
  }

  const { count, topic } = req.body;
  try {
    const generatedPosts = await generateContent({
      topics: calendar.topics,
      platforms: calendar.platforms,
      count: count || 7,
      focusTopic: topic
    });

    generatedPosts.forEach(post => {
      const postId = uuidv4();
      const fullPost = {
        id: postId,
        ...post,
        calendarId: calendar.id,
        status: 'draft',
        createdAt: new Date().toISOString()
      };
      posts.set(postId, fullPost);
      calendar.posts.push(postId);
    });

    res.json({ calendar, generatedPosts });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Schedule a post
app.post('/api/posts/:id/schedule', (req, res) => {
  const post = posts.get(req.params.id);
  if (!post) {
    return res.status(404).json({ error: 'Post not found' });
  }

  const { publishAt } = req.body;
  const scheduledPost = schedulePost(post, publishAt);
  res.json(scheduledPost);
});

// Get all scheduled posts
app.get('/api/posts/scheduled', (req, res) => {
  const scheduledPosts = getScheduledPosts();
  res.json(scheduledPosts);
});

// Get all posts
app.get('/api/posts', (req, res) => {
  const allPosts = Array.from(posts.values());
  res.json(allPosts);
});

// Get single post
app.get('/api/posts/:id', (req, res) => {
  const post = posts.get(req.params.id);
  if (!post) {
    return res.status(404).json({ error: 'Post not found' });
  }
  res.json(post);
});

// Update post
app.put('/api/posts/:id', (req, res) => {
  const post = posts.get(req.params.id);
  if (!post) {
    return res.status(404).json({ error: 'Post not found' });
  }

  const updatedPost = { ...post, ...req.body, updatedAt: new Date().toISOString() };
  posts.set(req.params.id, updatedPost);
  res.json(updatedPost);
});

// Cancel scheduled post
app.delete('/api/posts/:id/schedule', (req, res) => {
  const cancelled = cancelPost(req.params.id);
  if (!cancelled) {
    return res.status(404).json({ error: 'Scheduled post not found' });
  }
  res.json({ message: 'Post schedule cancelled' });
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', service: 'PostOrchestra' });
});

// Start server
app.listen(PORT, () => {
  console.log(`PostOrchestra server running on port ${PORT}`);
});

module.exports = app;
