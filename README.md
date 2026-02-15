# OpenAI to OpenRouter API Proxy

A simple Express.js proxy server that translates OpenAI API requests to OpenRouter API format, allowing you to use OpenRouter's model routing with OpenAI-compatible clients.

## Features

- 🔄 Translates OpenAI API format to OpenRouter API
- 🔑 Uses OpenRouter's API key authentication
- 📊 Supports streaming and non-streaming responses
- 🧠 Optional reasoning display for supported models
- 🗺️ Configurable model mapping
- ✅ OpenAI-compatible endpoints

## Setup

### 1. Install Dependencies

```bash
npm install express cors axios
```

### 2. Get OpenRouter API Key

1. Sign up at [OpenRouter.ai](https://openrouter.ai/)
2. Go to [API Keys](https://openrouter.ai/keys) and create a new key
3. Add credits to your account

### 3. Configure Environment Variables

Create a `.env` file:

```bash
OPENROUTER_API_KEY=sk-or-v1-your-key-here
APP_NAME=My-App-Name
APP_URL=http://localhost:3000
PORT=3000
```

Or export them directly:

```bash
export OPENROUTER_API_KEY=sk-or-v1-your-key-here
```

### 4. Run the Server

```bash
node server.js
```

The server will start on `http://localhost:3000`

## Usage

### Health Check

```bash
curl http://localhost:3000/health
```

### List Models

```bash
curl http://localhost:3000/v1/models \
  -H "Content-Type: application/json"
```

### Chat Completion

```bash
curl http://localhost:3000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gpt-4",
    "messages": [{"role": "user", "content": "Hello!"}]
  }'
```

### With Any OpenAI-Compatible Client

Point your client to `http://localhost:3000` instead of `https://api.openai.com`:

```python
from openai import OpenAI

client = OpenAI(
    base_url="http://localhost:3000/v1",
    api_key="dummy-key"  # Not used, but required by client
)

response = client.chat.completions.create(
    model="gpt-4",
    messages=[{"role": "user", "content": "Hello!"}]
)
```

## Model Mapping

The proxy includes default mappings from OpenAI model names to OpenRouter models:

- `gpt-3.5-turbo` → `openai/gpt-3.5-turbo`
- `gpt-4` → `openai/gpt-4`
- `claude-3-opus` → `anthropic/claude-3-opus`
- `gemini-pro` → `google/gemini-pro`
- And more...

You can also use OpenRouter model names directly:
- `anthropic/claude-3.5-sonnet`
- `meta-llama/llama-3.1-405b-instruct`
- `deepseek/deepseek-chat`

See [OpenRouter Models](https://openrouter.ai/models) for the full list.

## Configuration Options

### Reasoning Display

Set `SHOW_REASONING = true` in `server.js` to wrap reasoning content in `<think>` tags for models that support it (like DeepSeek, QwQ, etc.).

### Custom Model Mapping

Edit the `MODEL_MAPPING` object in `server.js` to add or modify model mappings:

```javascript
const MODEL_MAPPING = {
  'my-custom-name': 'openrouter/model-id',
  // ...
};
```

## OpenRouter Features

- **Model Routing**: Access 100+ models through one API
- **Fallbacks**: Automatic fallback if a model is down
- **Cost Tracking**: Monitor spending per model
- **Credits System**: Prepaid credits with no monthly fees

## Troubleshooting

### API Key Not Working

- Verify your key starts with `sk-or-v1-`
- Check you have credits in your OpenRouter account
- Ensure the key has the correct permissions

### Model Not Found

- Check [OpenRouter Models](https://openrouter.ai/models) for available models
- Use the exact model ID from OpenRouter
- Or add a mapping in `MODEL_MAPPING`

### Connection Issues

- Verify the server is running on the correct port
- Check firewall settings
- Ensure OpenRouter API is accessible from your network

## License

MIT
