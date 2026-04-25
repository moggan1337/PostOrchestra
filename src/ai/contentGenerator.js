const { Configuration, OpenAIApi } = require('openai');

const configuration = new Configuration({
  apiKey: process.env.OPENAI_API_KEY,
});

const openai = new OpenAIApi(configuration);

// Platform-specific content templates
const platformConfigs = {
  twitter: {
    maxLength: 280,
    style: 'concise, engaging, uses hashtags strategically',
    emoji: 'moderate'
  },
  linkedin: {
    maxLength: 3000,
    style: 'professional, thought-leadership, value-driven',
    emoji: 'minimal'
  },
  instagram: {
    maxLength: 2200,
    style: 'visual storytelling, conversational, uses emojis',
    emoji: 'frequent'
  },
  facebook: {
    maxLength: 500,
    style: 'community-focused, shareable, conversational',
    emoji: 'moderate'
  }
};

// Content type generators
const contentTypes = [
  'educational_tip',
  'behind_the_scenes',
  'user_testimonial',
  'product_highlight',
  'industry_news',
  'question_poll',
  'how_to_guide',
  'motivationMonday',
  'throwback',
  'team_spotlight'
];

// Generate varied content using AI
async function generateContent(options) {
  const {
    topics = [],
    platforms = ['twitter', 'linkedin'],
    count = 7,
    focusTopic = null
  } = options;

  const posts = [];
  const selectedTopics = focusTopic ? [focusTopic, ...topics] : topics;
  const usedTypes = new Set();

  for (let i = 0; i < count; i++) {
    const platform = platforms[i % platforms.length];
    const config = platformConfigs[platform];
    
    // Cycle through content types
    let contentType = contentTypes[i % contentTypes.length];
    while (usedTypes.has(contentType) && usedTypes.size < contentTypes.length) {
      contentType = contentTypes[(contentTypes.indexOf(contentType) + 1) % contentTypes.length];
    }
    usedTypes.add(contentType);

    const topic = selectedTopics[i % Math.max(selectedTopics.length, 1)] || 'general updates';

    const post = await generateSinglePost({
      platform,
      config,
      contentType,
      topic
    });

    posts.push({
      ...post,
      platform,
      contentType,
      topic,
      scheduledFor: calculateNextPostTime(i)
    });
  }

  return posts;
}

// Generate a single AI-powered post
async function generateSinglePost({ platform, config, contentType, topic }) {
  // If OpenAI API is configured, use it
  if (configuration.apiKey) {
    try {
      const prompt = buildPrompt({ platform, config, contentType, topic });
      
      const completion = await openai.createChatCompletion({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: `You are a social media expert creating ${platform} content. 
                     Max length: ${config.maxLength} characters.
                     Style: ${config.style}
                     Create engaging, original content.`
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 500,
        temperature: 0.8
      });

      return {
        content: completion.data.choices[0].message.content.trim(),
        generated: true,
        model: 'gpt-3.5-turbo'
      };
    } catch (error) {
      console.error('OpenAI API error:', error.message);
    }
  }

  // Fallback to template-based generation
  return generateTemplatePost({ platform, config, contentType, topic });
}

// Build prompt for AI generation
function buildPrompt({ platform, config, contentType, topic }) {
  const prompts = {
    educational_tip: `Create an educational ${platform} post about ${topic}. Include a practical tip or insight.`,
    behind_the_scenes: `Create a behind-the-scenes ${platform} post about ${topic}. Make it authentic and engaging.`,
    user_testimonial: `Create a user testimonial ${platform} post related to ${topic}.`,
    product_highlight: `Create a product highlight ${platform} post about ${topic}. Focus on value and benefits.`,
    industry_news: `Create an industry news ${platform} post about ${topic}. Make it timely and relevant.`,
    question_poll: `Create an engaging question/poll ${platform} post about ${topic}.`,
    how_to_guide: `Create a how-to guide ${platform} post about ${topic}. Make it actionable.`,
    motivationMonday: `Create a motivational ${platform} post related to ${topic}.`,
    throwback: `Create a throwback ${platform} post related to ${topic}.`,
    team_spotlight: `Create a team spotlight ${platform} post about ${topic}.`
  };

  return prompts[contentType] || `Create a ${platform} post about ${topic}`;
}

// Template-based fallback generation
function generateTemplatePost({ platform, config, contentType, topic }) {
  const templates = {
    educational_tip: {
      twitter: `💡 Tip: When working with ${topic}, always start with a clear goal. It helps track progress and measure success! #${formatHashtag(topic)} #Tips`,
      linkedin: `When it comes to ${topic}, setting clear objectives from the start has been a game-changer for our team...\n\nHere's what we've learned:\n\n1. Define success metrics upfront\n2. Create measurable milestones\n3. Review and adjust regularly\n\nWhat's your approach? 👇`,
      instagram: `💡 Quick Tip Tuesday! 💡\n\nWhen it comes to ${topic}, here's what we swear by:\n\n✓ Start with why\n✓ Break it down\n✓ Stay consistent\n\nSave this for later! 📌\n\n#${formatHashtag(topic)} #Tips #Growth`
    },
    question_poll: {
      twitter: `🗳️ Quick question for my network:\n\nWhat's your biggest challenge with ${topic}?\n\nReply below! 👇 #${formatHashtag(topic)}`,
      linkedin: `I'd love to hear from you:\n\nWhat's the biggest challenge you face when it comes to ${topic}?\n\nShare in the comments! 💬`,
      instagram: `Hey everyone! 👋\n\nWe want to hear from YOU! \n\nWhat's your biggest struggle with ${topic}?\n\nDrop it below! 👇⬇️`
    },
    motivationMonday: {
      twitter: `🌟 Happy Monday! 🌟\n\nThis week, focus on progress over perfection. Every step counts! 💪 #Motivation #${formatHashtag(topic)}`,
      linkedin: `Monday Motivation:\n\n"Excellence is not a destination but a continuous journey."\n\nThis week, let's commit to meaningful progress in ${topic}.\n\nWhat's your focus this week? 💬`,
      instagram: `✨ Monday Vibes ✨\n\nNew week = New opportunities! 🌟\n\nThis week we're focusing on ${topic} and we want to hear about YOUR goals too!\n\nTell us in the comments! 💬✨\n\n#MondayMotivation #Goals #NewWeek`
    }
  };

  const template = templates[contentType]?.[platform] || 
    `Check out our latest update on ${topic}! Stay tuned for more insights. #${formatHashtag(topic)}`;

  return {
    content: template,
    generated: false,
    model: 'template'
  };
}

// Format topic as hashtag
function formatHashtag(topic) {
  return topic
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
    .replace(/([a-z])([A-Z])/g, '$1$2')
    .slice(0, 20);
}

// Calculate next post time (distribute posts throughout the week)
function calculateNextPostTime(index) {
  const now = new Date();
  const daysToAdd = Math.floor(index / 2);
  const hourOffset = (index % 2) * 12;
  
  const publishDate = new Date(now);
  publishDate.setDate(now.getDate() + 1 + daysToAdd);
  publishDate.setHours(9 + hourOffset, 0, 0, 0);
  
  return publishDate.toISOString();
}

// Analyze content performance
async function analyzeContent(content) {
  if (!configuration.apiKey) {
    return { score: 0, suggestions: ['Configure OpenAI API key for analysis'] };
  }

  try {
    const completion = await openai.createChatCompletion({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are a social media analytics expert. Analyze content and provide scores (1-10) and suggestions.'
        },
        {
          role: 'user',
          content: `Analyze this social media post:\n\n"${content}"\n\nProvide:\n1. Engagement score (1-10)\n2. Clarity score (1-10)\n3. Call-to-action score (1-10)\n4. Improvement suggestions`
        }
      ],
      max_tokens: 300
    });

    return {
      analysis: completion.data.choices[0].message.content,
      analyzedAt: new Date().toISOString()
    };
  } catch (error) {
    return { error: error.message };
  }
}

module.exports = {
  generateContent,
  generateSinglePost,
  analyzeContent,
  platformConfigs,
  contentTypes
};
