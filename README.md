# OmniView AI — YouTube + AI Workspace

A full-stack Next.js application that combines YouTube video discovery with an AI chat workspace.

## Features
- Dark responsive dashboard and collapsible navigation
- Live YouTube video search using YouTube Data API v3
- Embedded YouTube playback and external watch links
- AI chat with conversation context, starter prompts, loading state and error handling
- Server-side API routes; secret API keys are not sent to the browser
- Mobile-friendly layout

## Requirements
- Node.js 18.17+ (Node 20 LTS recommended)
- A Google Cloud project with **YouTube Data API v3** enabled and an API key
- An OpenAI API key with API billing/credits available

## Run locally
1. Install Node.js (20 LTS recommended).
2. Open a terminal in this folder.
3. Install packages:
   ```bash
   npm install
   ```
4. Copy `.env.example` to `.env.local` and add your keys:
   ```env
   YOUTUBE_API_KEY=your_google_youtube_api_key
   OPENAI_API_KEY=your_openai_api_key
   OPENAI_MODEL=gpt-4o-mini
   ```
5. Start the app:
   ```bash
   npm run dev
   ```
6. Visit http://localhost:3000

## Get API keys
### YouTube
- Open https://console.cloud.google.com/
- Create/select a project, enable **YouTube Data API v3**, create an API key.
- Restrict the key to YouTube Data API v3. For production, also apply suitable API restrictions and quota monitoring.

### OpenAI
- Open https://platform.openai.com/api-keys
- Create an API key and add billing/credits if required by your account.
- Keep it only in `.env.local` on the server. Never commit it or put it in a `NEXT_PUBLIC_` variable.

## Production deployment
Deploy to Vercel or another Node.js hosting provider. Add `YOUTUBE_API_KEY`, `OPENAI_API_KEY`, and optionally `OPENAI_MODEL` as server environment variables in the hosting dashboard, then deploy. Do not upload `.env.local` to source control.

## Important scope notes
- This is an independent YouTube-powered discovery interface, not a replacement or copy of YouTube's complete product. It uses Google's official search API and embeds videos hosted by YouTube.
- YouTube search results and playback depend on Google's API quota, video availability, embedding permissions, and network access.
- AI chat depends on the configured OpenAI API account, model availability, usage limits and billing. It is not free merely because the website is free to run.
- Chat history currently lives in page memory and resets when the page is refreshed. Authentication, cloud-saved history, file uploads, streaming responses, moderation, rate limiting and multi-user billing are not included in this first deployable version.
- Add authentication, rate limiting, abuse controls and a privacy policy before opening the service publicly. A public deployment without those controls can allow others to consume your API quota.
