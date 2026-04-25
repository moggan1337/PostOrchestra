# PostOrchestra

AI-powered social media content calendar and auto-post generator.

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **AI**: OpenAI API (GPT-3.5-turbo)
- **Scheduling**: node-cron
- **Storage**: In-memory (production: add MongoDB/PostgreSQL)

## Key Files

- `src/server.js` - Main Express API server
- `src/ai/contentGenerator.js` - AI content generation module
- `src/scheduler/postScheduler.js` - Cron-based post scheduler

## Development

```bash
npm install
npm run dev
```

## Environment Variables

- `OPENAI_API_KEY` - OpenAI API key for content generation
- `PORT` - Server port (default: 3000)

## Content Types Supported

- educational_tip
- behind_the_scenes
- user_testimonial
- product_highlight
- industry_news
- question_poll
- how_to_guide
- motivationMonday
- throwback
- team_spotlight

## Platform Configurations

Each platform has specific settings in `contentGenerator.js`:
- Character limits
- Style guidelines
- Emoji usage levels

## Extending

- Add database adapter in `server.js`
- Implement actual social media API calls in scheduler
- Add analytics tracking
- Implement approval workflows
