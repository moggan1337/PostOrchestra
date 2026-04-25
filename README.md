# PostOrchestra 🎵

AI-powered content calendar that auto-generates engaging social media posts.

## Features

- **AI Content Generation**: Automatically generate posts using OpenAI GPT models
- **Multi-Platform Support**: Twitter, LinkedIn, Instagram, Facebook
- **Smart Scheduling**: Automated post scheduling with cron-based execution
- **Content Variety**: Multiple content types (tips, polls, testimonials, etc.)
- **Calendar Management**: Organize posts by calendars and topics
- **Real-time Events**: Event-driven architecture for integrations

## Installation

```bash
npm install
```

## Configuration

Create a `.env` file in the root directory:

```env
OPENAI_API_KEY=your_openai_api_key_here
PORT=3000
```

## Usage

### Start the server

```bash
npm start
```

### Start with auto-scheduling

```bash
npm run scheduler:start
```

### Generate content

```bash
npm run ai:generate
```

## API Endpoints

### Calendars

- `POST /api/calendars` - Create a new calendar
- `GET /api/calendars` - List all calendars
- `GET /api/calendars/:id` - Get calendar details
- `POST /api/calendars/:id/generate` - Generate AI content

### Posts

- `GET /api/posts` - List all posts
- `GET /api/posts/scheduled` - List scheduled posts
- `POST /api/posts/:id/schedule` - Schedule a post
- `PUT /api/posts/:id` - Update a post
- `DELETE /api/posts/:id/schedule` - Cancel scheduled post

## Example Usage

```javascript
// Create a calendar
const calendar = await fetch('http://localhost:3000/api/calendars', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'Marketing 2024',
    platforms: ['twitter', 'linkedin'],
    topics: ['marketing', 'growth', 'automation']
  })
});

// Generate AI content
const { generatedPosts } = await fetch('http://localhost:3000/api/calendars/:id/generate', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ count: 7 })
});
```

## Architecture

```
src/
├── server.js           # Express API server
├── ai/
│   └── contentGenerator.js  # AI content generation
└── scheduler/
    └── postScheduler.js      # Post scheduling engine
```

## License

MIT
