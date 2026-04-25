# PostOrchestra 🎵

<p align="center">
  <img src="https://img.shields.io/badge/AI-Content-FF6B6B?style=for-the-badge&logo=openai&logoColor=white" alt="AI">
  <img src="https://img.shields.io/badge/Node.js-20+-339933?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js">
  <img src="https://img.shields.io/badge/Express.js-4.18-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express">
  <img src="https://img.shields.io/badge/OpenAI-GPT--3.5-412991?style=for-the-badge&logo=openai&logoColor=white" alt="OpenAI">
  <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="License">
  <img src="https://img.shields.io/badge/PRs-Welcome-brightgreen?style=for-the-badge" alt="PRs Welcome">
</p>

> 🤖 **AI-Powered Content Calendar** — Auto-generate engaging social media posts, schedule across multiple platforms, and orchestrate your content strategy with intelligent automation.

## About

PostOrchestra is an intelligent content calendar that uses AI to generate engaging social media posts, automatically schedules content across platforms, and provides a unified dashboard for managing your entire social media presence. Built with event-driven architecture for seamless integrations and real-time content generation.

**Who it's for:**
- Social media managers handling multiple client accounts
- Content creators looking for AI-assisted content ideas
- Marketing teams automating posting workflows
- Brands maintaining consistent social media presence

## Features

### AI Content Generation

| Feature | Description |
|---------|-------------|
| 🎯 **Smart Generation** | AI generates platform-specific posts using OpenAI GPT models |
| 📋 **Content Types** | Supports tips, polls, testimonials, how-tos, behind-the-scenes, and more |
| 🏷️ **Topic Modeling** | Generates content around specified topics and themes |
| ✏️ **Style Adaptation** | Automatically adjusts tone for each platform |
| 🔄 **Regeneration** | Generate multiple variations until satisfied |

### Multi-Platform Support

| Platform | Features |
|----------|----------|
| 🐦 **Twitter/X** | Tweets, threads, character-limit optimized |
| 💼 **LinkedIn** | Professional posts, articles, thought leadership |
| 📸 **Instagram** | Captions, hashtags, story ideas |
| 📘 **Facebook** | Posts, links, engaging content |

### Scheduling & Calendar

| Feature | Description |
|---------|-------------|
| 📅 **Visual Calendar** | Month/week/day views of scheduled content |
| ⏰ **Smart Scheduling** | Cron-based automated posting |
| 🔔 **Queue Management** | Manage pending and scheduled posts |
| 📊 **Publishing Status** | Track published vs. scheduled content |

### Content Management

| Feature | Description |
|---------|-------------|
| 📁 **Calendar Organization** | Group posts by calendar and topic |
| 🏷️ **Topic Tagging** | Categorize content by themes |
| 📝 **Draft Management** | Save and edit draft posts |
| 🗑️ **Scheduling Cancellation** | Cancel or reschedule posts |

## Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                      PostOrchestra System                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │                      API Layer (Express.js)               │   │
│  │  ┌────────────────────────────────────────────────────┐  │   │
│  │  │  RESTful Endpoints                                  │  │   │
│  │  │  • /api/calendars                                   │  │   │
│  │  │  • /api/posts                                       │  │   │
│  │  │  • /api/generate                                    │  │   │
│  │  │  • /api/schedule                                    │  │   │
│  │  └────────────────────────────────────────────────────┘  │   │
│  └──────────────────────────────────────────────────────────┘   │
│                              │                                   │
│  ┌────────────────────────────┴──────────────────────────────┐   │
│  │                    AI Service Layer                        │   │
│  │  ┌────────────────────────────────────────────────────┐  │   │
│  │  │              Content Generator                      │  │   │
│  │  │  ┌─────────────────────────────────────────────┐   │  │   │
│  │  │  │  OpenAI GPT-3.5-turbo Integration            │   │  │   │
│  │  │  │                                              │   │  │   │
│  │  │  │  • Prompt Engineering for each content type  │   │  │   │
│  │  │  │  • Platform-specific formatting              │   │  │   │
│  │  │  │  • Hashtag optimization                       │   │  │   │
│  │  │  │  • Tone and style adaptation                 │   │  │   │
│  │  │  └─────────────────────────────────────────────┘   │  │   │
│  │  └────────────────────────────────────────────────────┘  │   │
│  └──────────────────────────────────────────────────────────┘   │
│                              │                                   │
│  ┌────────────────────────────┴──────────────────────────────┐   │
│  │                  Scheduler Layer                            │   │
│  │  ┌────────────────────────────────────────────────────┐  │   │
│  │  │              node-cron Scheduler                   │  │   │
│  │  │  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐  │  │   │
│  │  │  │  Scheduled  │ │   Post      │ │   Publish   │  │  │   │
│  │  │  │   Jobs      │ │   Queue     │ │   Worker    │  │  │   │
│  │  │  └─────────────┘ └─────────────┘ └─────────────┘  │  │   │
│  │  └────────────────────────────────────────────────────┘  │   │
│  └──────────────────────────────────────────────────────────┘   │
│                              │                                   │
│  ┌────────────────────────────┴──────────────────────────────┐   │
│  │                      Storage Layer                          │   │
│  │  ┌────────────────────────────────────────────────────┐  │   │
│  │  │  In-Memory Store (Production: MongoDB/PostgreSQL)   │  │   │
│  │  │  • Calendars                                       │  │   │
│  │  │  • Posts                                           │  │   │
│  │  │  • Scheduled Jobs                                  │  │   │
│  │  └────────────────────────────────────────────────────┘  │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

## Tech Stack

| Layer | Technology |
|-------|------------|
| **Runtime** | Node.js 20+ |
| **Framework** | Express.js 4.18 |
| **AI** | OpenAI API (GPT-3.5-turbo) |
| **Scheduling** | node-cron |
| **Storage** | In-memory (MongoDB/PostgreSQL for production) |
| **Validation** | Express-validator |

## Installation

### Prerequisites

- Node.js 20+
- npm or pnpm
- OpenAI API key

### Steps

```bash
# Clone the repository
git clone https://github.com/moggan1337/PostOrchestra.git
cd PostOrchestra

# Install dependencies
npm install

# Copy environment configuration
cp .env.example .env

# Configure environment variables
# Edit .env with your OpenAI API key

# Start the server
npm start
```

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `OPENAI_API_KEY` | OpenAI API key for content generation | ✅ |
| `PORT` | Server port (default: 3000) | No |
| `NODE_ENV` | Environment (development/production) | No |

## Quick Start

### 1. Create a Calendar

```bash
curl -X POST http://localhost:3000/api/calendars \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Marketing 2024",
    "platforms": ["twitter", "linkedin", "instagram"],
    "topics": ["marketing", "growth", "automation"]
  }'
```

### 2. Generate AI Content

```bash
curl -X POST http://localhost:3000/api/calendars/:calendarId/generate \
  -H "Content-Type: application/json" \
  -d '{
    "count": 7,
    "contentTypes": ["educational_tip", "behind_the_scenes", "question_poll"]
  }'
```

### 3. Schedule a Post

```bash
curl -X POST http://localhost:3000/api/posts/:postId/schedule \
  -H "Content-Type: application/json" \
  -d '{
    "scheduledTime": "2024-11-20T18:00:00Z"
  }'
```

### 4. View Scheduled Posts

```bash
curl http://localhost:3000/api/posts/scheduled
```

## Content Types

PostOrchestra supports the following AI-generated content types:

| Type | Description |
|------|-------------|
| `educational_tip` | Value-packed tips and actionable advice |
| `behind_the_scenes` | Authentic glimpses behind the curtain |
| `user_testimonial` | Customer success stories and social proof |
| `product_highlight` | Feature or benefit spotlight |
| `industry_news` | Relevant industry updates and commentary |
| `question_poll` | Engagement-driving questions |
| `how_to_guide` | Step-by-step tutorials |
| `motivation_monday` | Inspirational Monday content |
| `throwback` | Nostalgic throwback content |
| `team_spotlight` | Team member features |

## API Reference

### Calendars

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/calendars` | Create a new calendar |
| `GET` | `/api/calendars` | List all calendars |
| `GET` | `/api/calendars/:id` | Get calendar details |
| `PUT` | `/api/calendars/:id` | Update calendar |
| `DELETE` | `/api/calendars/:id` | Delete calendar |
| `POST` | `/api/calendars/:id/generate` | Generate AI content for calendar |

### Posts

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/posts` | List all posts |
| `GET` | `/api/posts/scheduled` | List scheduled posts |
| `GET` | `/api/posts/:id` | Get post details |
| `PUT` | `/api/posts/:id` | Update a post |
| `POST` | `/api/posts/:id/schedule` | Schedule a post |
| `DELETE` | `/api/posts/:id/schedule` | Cancel scheduled post |
| `DELETE` | `/api/posts/:id` | Delete a post |

### AI Generation

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/generate` | Generate content directly |
| `POST` | `/api/generate/caption` | Generate platform caption |
| `POST` | `/api/generate/hashtags` | Generate hashtags |

### Platform-Specific Limits

| Platform | Character Limit | Emoji Level | Hashtag Limit |
|----------|-----------------|--------------|---------------|
| Twitter/X | 280 | Medium | 3-5 |
| LinkedIn | 3000 | Low | 2-5 |
| Instagram | 2200 | High | 5-10 |
| Facebook | 63206 | Medium | 2-5 |

## Project Structure

```
PostOrchestra/
├── src/
│   ├── server.js              # Express API server
│   ├── ai/
│   │   └── contentGenerator.js # AI content generation
│   └── scheduler/
│       └── postScheduler.js   # Post scheduling engine
├── package.json
├── .env.example
└── README.md
```

## Extending

### Add Database Adapter

```javascript
// In server.js, replace in-memory store with MongoDB/PostgreSQL
const mongoose = require('mongoose');

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI);

// Use Mongoose models instead of in-memory arrays
```

### Add Social Media API Integration

```javascript
// In postScheduler.js, add platform-specific publishing
const publishers = {
  twitter: async (post) => { /* Twitter API call */ },
  linkedin: async (post) => { /* LinkedIn API call */ },
  instagram: async (post) => { /* Instagram API call */ }
};
```

### Add Analytics Tracking

```javascript
// Track engagement metrics after publishing
async function trackMetrics(post, platform) {
  // Collect likes, shares, comments
  // Update post record with metrics
}
```

## Contributing

Contributions are welcome! Please follow these steps:

```bash
# Fork the repository
git clone https://github.com/<your-username>/PostOrchestra.git

# Create feature branch
git checkout -b feature/amazing-feature

# Make changes and commit
git commit -m "Add: amazing feature"

# Push and create PR
git push origin feature/amazing-feature
```

## License

MIT License — See [LICENSE](LICENSE)

Copyright © 2024 PostOrchestra Contributors

---

<p align="center">
  <sub>Orchestrate your content symphony with AI</sub>
</p>
