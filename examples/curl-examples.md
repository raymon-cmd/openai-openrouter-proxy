# cURL Examples for OpenAI-OpenRouter Proxy

Make sure the proxy server is running first: `node server.js`

## Health Check

```bash
curl http://localhost:3000/health
```

## List Available Models

```bash
curl http://localhost:3000/v1/models
```

## Simple Chat Completion

```bash
curl http://localhost:3000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gpt-3.5-turbo",
    "messages": [
      {
        "role": "user",
        "content": "What is the capital of France?"
      }
    ]
  }'
```

## Chat with Temperature Control

```bash
curl http://localhost:3000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "claude-3-haiku",
    "messages": [
      {
        "role": "user",
        "content": "Write a creative short story about a robot."
      }
    ],
    "temperature": 0.9,
    "max_tokens": 500
  }'
```

## Streaming Response

```bash
curl http://localhost:3000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gpt-4",
    "messages": [
      {
        "role": "user",
        "content": "Count from 1 to 10."
      }
    ],
    "stream": true
  }'
```

## Multi-turn Conversation

```bash
curl http://localhost:3000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "claude-3-sonnet",
    "messages": [
      {
        "role": "user",
        "content": "My name is Alice."
      },
      {
        "role": "assistant",
        "content": "Hello Alice! Nice to meet you."
      },
      {
        "role": "user",
        "content": "What is my name?"
      }
    ]
  }'
```

## Using OpenRouter Model Names Directly

```bash
curl http://localhost:3000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "meta-llama/llama-3.1-405b-instruct",
    "messages": [
      {
        "role": "user",
        "content": "Explain quantum computing in simple terms."
      }
    ],
    "max_tokens": 300
  }'
```

## With System Message

```bash
curl http://localhost:3000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gpt-4",
    "messages": [
      {
        "role": "system",
        "content": "You are a helpful assistant who speaks like a pirate."
      },
      {
        "role": "user",
        "content": "Tell me about the weather."
      }
    ]
  }'
```

## Using DeepSeek for Reasoning

```bash
curl http://localhost:3000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "deepseek/deepseek-chat",
    "messages": [
      {
        "role": "user",
        "content": "Solve this logic puzzle: If all roses are flowers and some flowers fade quickly, can we conclude that some roses fade quickly?"
      }
    ],
    "max_tokens": 1000
  }'
```

## Pretty Print JSON Response

Add `| jq` to the end of any command to format the JSON output:

```bash
curl http://localhost:3000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gpt-3.5-turbo",
    "messages": [{"role": "user", "content": "Hello!"}]
  }' | jq
```
