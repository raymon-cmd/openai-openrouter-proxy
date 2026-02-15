# Deployment Guide

This guide covers deploying the OpenAI-OpenRouter proxy to various platforms.

## Prerequisites

- OpenRouter API key from [openrouter.ai](https://openrouter.ai/)
- Node.js 14+ installed (for local development)

## Local Development

```bash
# Clone the repository
git clone https://github.com/yourusername/openai-openrouter-proxy.git
cd openai-openrouter-proxy

# Install dependencies
npm install

# Set environment variables
export OPENROUTER_API_KEY=sk-or-v1-your-key-here

# Run the server
npm start
```

## Heroku

### One-Click Deploy

[![Deploy to Heroku](https://www.herokucdn.com/deploy/button.svg)](https://heroku.com/deploy)

### Manual Deploy

```bash
# Install Heroku CLI and login
heroku login

# Create a new app
heroku create your-app-name

# Set environment variables
heroku config:set OPENROUTER_API_KEY=sk-or-v1-your-key-here

# Deploy
git push heroku main

# Open the app
heroku open
```

## Railway

1. Go to [railway.app](https://railway.app/)
2. Click "New Project" → "Deploy from GitHub repo"
3. Select your forked repository
4. Add environment variable: `OPENROUTER_API_KEY`
5. Railway will auto-deploy

## Render

1. Go to [render.com](https://render.com/)
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Configure:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. Add environment variable: `OPENROUTER_API_KEY`
6. Click "Create Web Service"

## Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables
vercel env add OPENROUTER_API_KEY
```

## DigitalOcean App Platform

1. Go to [cloud.digitalocean.com](https://cloud.digitalocean.com/)
2. Create → Apps → GitHub
3. Select your repository
4. Configure:
   - **Build Command**: `npm install`
   - **Run Command**: `npm start`
5. Add environment variable: `OPENROUTER_API_KEY`
6. Launch app

## Docker

### Build and Run

```bash
# Build the image
docker build -t openai-openrouter-proxy .

# Run the container
docker run -p 3000:3000 \
  -e OPENROUTER_API_KEY=sk-or-v1-your-key-here \
  openai-openrouter-proxy
```

### Docker Compose

Create `docker-compose.yml`:

```yaml
version: '3.8'
services:
  proxy:
    build: .
    ports:
      - "3000:3000"
    environment:
      - OPENROUTER_API_KEY=${OPENROUTER_API_KEY}
    restart: unless-stopped
```

Run with:
```bash
docker-compose up -d
```

## VPS (Ubuntu/Debian)

```bash
# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Clone repository
git clone https://github.com/yourusername/openai-openrouter-proxy.git
cd openai-openrouter-proxy

# Install dependencies
npm install

# Install PM2 for process management
sudo npm install -g pm2

# Set environment variables
export OPENROUTER_API_KEY=sk-or-v1-your-key-here

# Start with PM2
pm2 start server.js --name openrouter-proxy

# Save PM2 configuration
pm2 save
pm2 startup
```

### Optional: Nginx Reverse Proxy

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## Environment Variables

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `OPENROUTER_API_KEY` | Yes | - | Your OpenRouter API key |
| `PORT` | No | 3000 | Server port |
| `APP_NAME` | No | OpenAI-OpenRouter-Proxy | App name for OpenRouter |
| `APP_URL` | No | http://localhost:3000 | App URL for OpenRouter |

## Security Notes

- Never commit your `.env` file or expose your API key
- Use HTTPS in production (most platforms provide this automatically)
- Consider rate limiting for public deployments
- Monitor your OpenRouter usage and costs

## Monitoring

### Health Check Endpoint

Most platforms support health checks. Configure them to hit:
```
GET http://your-domain.com/health
```

Expected response:
```json
{
  "status": "ok",
  "service": "OpenAI to OpenRouter Proxy",
  "api_configured": true
}
```

## Troubleshooting

### Port Issues
- Ensure the `PORT` environment variable is set correctly
- Some platforms (Heroku, Railway) assign ports dynamically

### API Key Errors
- Verify your OpenRouter API key is valid
- Check you have credits in your OpenRouter account
- Ensure the environment variable is properly set

### Connection Timeouts
- Check your OpenRouter account status
- Verify network connectivity
- Some models may take longer to respond

## Support

For issues:
1. Check the [GitHub Issues](https://github.com/yourusername/openai-openrouter-proxy/issues)
2. Review [OpenRouter Documentation](https://openrouter.ai/docs)
3. Open a new issue with details about your deployment
