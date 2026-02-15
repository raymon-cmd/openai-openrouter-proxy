// example.js - Example usage of the proxy with OpenAI SDK

// First, make sure the proxy server is running (node server.js)
// Then run this script: node example.js

const OpenAI = require('openai');

// Point the OpenAI client to your local proxy
const client = new OpenAI({
  baseURL: 'http://localhost:3000/v1',
  apiKey: 'not-needed', // The proxy doesn't check this, but the SDK requires it
});

async function main() {
  console.log('Testing OpenAI-OpenRouter Proxy...\n');

  // Example 1: Simple chat completion
  console.log('1. Simple Chat Completion:');
  try {
    const completion = await client.chat.completions.create({
      model: 'gpt-3.5-turbo', // Will be routed to openai/gpt-3.5-turbo on OpenRouter
      messages: [
        { role: 'user', content: 'Say hello in 5 different languages!' }
      ],
      max_tokens: 200,
    });

    console.log('Response:', completion.choices[0].message.content);
    console.log('\nUsage:', completion.usage);
  } catch (error) {
    console.error('Error:', error.message);
  }

  console.log('\n' + '='.repeat(80) + '\n');

  // Example 2: Streaming response
  console.log('2. Streaming Response:');
  try {
    const stream = await client.chat.completions.create({
      model: 'claude-3-haiku',
      messages: [
        { role: 'user', content: 'Count from 1 to 5 slowly.' }
      ],
      stream: true,
    });

    process.stdout.write('Response: ');
    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content || '';
      process.stdout.write(content);
    }
    console.log('\n');
  } catch (error) {
    console.error('Error:', error.message);
  }

  console.log('\n' + '='.repeat(80) + '\n');

  // Example 3: Using different models
  console.log('3. Using Different Models:');
  const models = ['gpt-4', 'claude-3-sonnet', 'gemini-pro'];
  
  for (const model of models) {
    try {
      console.log(`\nTesting ${model}...`);
      const completion = await client.chat.completions.create({
        model: model,
        messages: [
          { role: 'user', content: 'What is 2+2? Answer in one word.' }
        ],
        max_tokens: 10,
      });

      console.log(`${model}: ${completion.choices[0].message.content}`);
    } catch (error) {
      console.error(`${model}: Error - ${error.message}`);
    }
  }
}

main().catch(console.error);
