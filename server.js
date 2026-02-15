// server.js - OpenAI to OpenRouter API Proxy
const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// OpenRouter API configuration
const OPENROUTER_API_BASE = 'https://openrouter.ai/api/v1';
const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;

// Optional: Your app's name and URL for OpenRouter credits
const APP_NAME = process.env.APP_NAME || 'OpenAI-OpenRouter-Proxy';
const APP_URL = process.env.APP_URL || 'http://localhost:3000';

// 🔥 REASONING DISPLAY TOGGLE - Shows/hides reasoning in output
const SHOW_REASONING = false; // Set to true to show reasoning with <think> tags

// Model mapping (OpenAI model names -> OpenRouter model names)
const MODEL_MAPPING = {
  'gpt-3.5-turbo': 'openai/gpt-3.5-turbo',
  'gpt-4': 'openai/gpt-4',
  'gpt-4-turbo': 'openai/gpt-4-turbo',
  'gpt-4o': 'openai/gpt-4o',
  'claude-3-opus': 'anthropic/claude-3-opus',
  'claude-3-sonnet': 'anthropic/claude-3-sonnet',
  'claude-3-haiku': 'anthropic/claude-3-haiku',
  'claude-3.5-sonnet': 'anthropic/claude-3.5-sonnet',
  'gemini-pro': 'google/gemini-pro',
  'llama-3.1-70b': 'meta-llama/llama-3.1-70b-instruct',
  'llama-3.1-405b': 'meta-llama/llama-3.1-405b-instruct',
  'deepseek-v3': 'deepseek/deepseek-chat',
  'qwen-2.5-72b': 'qwen/qwen-2.5-72b-instruct'
};

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    service: 'OpenAI to OpenRouter Proxy', 
    reasoning_display: SHOW_REASONING,
    api_configured: !!OPENROUTER_API_KEY
  });
});

// List models endpoint (OpenAI compatible)
app.get('/v1/models', async (req, res) => {
  try {
    // Optionally fetch available models from OpenRouter
    const response = await axios.get(`${OPENROUTER_API_BASE}/models`, {
      headers: {
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`
      }
    });
    
    // Return OpenRouter models in OpenAI format
    const models = response.data.data.map(model => ({
      id: model.id,
      object: 'model',
      created: Date.now(),
      owned_by: 'openrouter'
    }));
    
    res.json({
      object: 'list',
      data: models
    });
  } catch (error) {
    // Fallback to mapped models if API call fails
    const models = Object.keys(MODEL_MAPPING).map(model => ({
      id: model,
      object: 'model',
      created: Date.now(),
      owned_by: 'openrouter-proxy'
    }));
    
    res.json({
      object: 'list',
      data: models
    });
  }
});

// Chat completions endpoint (main proxy)
app.post('/v1/chat/completions', async (req, res) => {
  try {
    const { model, messages, temperature, max_tokens, stream, top_p, frequency_penalty, presence_penalty } = req.body;
    
    // Map OpenAI model to OpenRouter model
    let openrouterModel = MODEL_MAPPING[model] || model;
    
    // If model not in mapping, use it directly (OpenRouter supports many models)
    // You can also add fallback logic here if needed
    
    // Transform OpenAI request to OpenRouter format
    const openrouterRequest = {
      model: openrouterModel,
      messages: messages,
      temperature: temperature,
      max_tokens: max_tokens,
      top_p: top_p,
      frequency_penalty: frequency_penalty,
      presence_penalty: presence_penalty,
      stream: stream || false
    };
    
    // Make request to OpenRouter API
    const response = await axios.post(`${OPENROUTER_API_BASE}/chat/completions`, openrouterRequest, {
      headers: {
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': APP_URL, // Optional, for rankings
        'X-Title': APP_NAME // Optional, shows in rankings
      },
      responseType: stream ? 'stream' : 'json'
    });
    
    if (stream) {
      // Handle streaming response
      res.setHeader('Content-Type', 'text/event-stream');
      res.setHeader('Cache-Control', 'no-cache');
      res.setHeader('Connection', 'keep-alive');
      
      let buffer = '';
      let reasoningStarted = false;
      
      response.data.on('data', (chunk) => {
        buffer += chunk.toString();
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';
        
        lines.forEach(line => {
          if (line.startsWith('data: ')) {
            if (line.includes('[DONE]')) {
              res.write(line + '\n');
              return;
            }
            
            try {
              const data = JSON.parse(line.slice(6));
              
              // Handle reasoning content if present (some models support it)
              if (data.choices?.[0]?.delta) {
                const reasoning = data.choices[0].delta.reasoning_content;
                const content = data.choices[0].delta.content;
                
                if (SHOW_REASONING && reasoning) {
                  let combinedContent = '';
                  
                  if (!reasoningStarted) {
                    combinedContent = '<think>\n' + reasoning;
                    reasoningStarted = true;
                  } else {
                    combinedContent = reasoning;
                  }
                  
                  if (content) {
                    combinedContent += '</think>\n\n' + content;
                    reasoningStarted = false;
                  }
                  
                  if (combinedContent) {
                    data.choices[0].delta.content = combinedContent;
                    delete data.choices[0].delta.reasoning_content;
                  }
                } else {
                  // Normal mode: only show content
                  if (content) {
                    data.choices[0].delta.content = content;
                  }
                  if (reasoning) {
                    delete data.choices[0].delta.reasoning_content;
                  }
                }
              }
              
              res.write(`data: ${JSON.stringify(data)}\n\n`);
            } catch (e) {
              res.write(line + '\n');
            }
          }
        });
      });
      
      response.data.on('end', () => res.end());
      response.data.on('error', (err) => {
        console.error('Stream error:', err);
        res.end();
      });
    } else {
      // Non-streaming response
      const openaiResponse = {
        id: response.data.id || `chatcmpl-${Date.now()}`,
        object: 'chat.completion',
        created: response.data.created || Math.floor(Date.now() / 1000),
        model: model, // Return original requested model
        choices: response.data.choices.map(choice => {
          let fullContent = choice.message?.content || '';
          
          // Handle reasoning content if present
          if (SHOW_REASONING && choice.message?.reasoning_content) {
            fullContent = '<think>\n' + choice.message.reasoning_content + '\n</think>\n\n' + fullContent;
          }
          
          return {
            index: choice.index,
            message: {
              role: choice.message.role,
              content: fullContent
            },
            finish_reason: choice.finish_reason
          };
        }),
        usage: response.data.usage || {
          prompt_tokens: 0,
          completion_tokens: 0,
          total_tokens: 0
        }
      };
      
      res.json(openaiResponse);
    }
    
  } catch (error) {
    console.error('Proxy error:', error.response?.data || error.message);
    
    res.status(error.response?.status || 500).json({
      error: {
        message: error.response?.data?.error?.message || error.message || 'Internal server error',
        type: 'invalid_request_error',
        code: error.response?.status || 500
      }
    });
  }
});

// Catch-all for unsupported endpoints
app.all('*', (req, res) => {
  res.status(404).json({
    error: {
      message: `Endpoint ${req.path} not found`,
      type: 'invalid_request_error',
      code: 404
    }
  });
});

app.listen(PORT, () => {
  console.log(`OpenAI to OpenRouter Proxy running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/health`);
  console.log(`Reasoning display: ${SHOW_REASONING ? 'ENABLED' : 'DISABLED'}`);
  console.log(`API Key configured: ${OPENROUTER_API_KEY ? 'YES' : 'NO'}`);
  if (!OPENROUTER_API_KEY) {
    console.warn('⚠️  WARNING: OPENROUTER_API_KEY not set! Set it as an environment variable.');
  }
});
