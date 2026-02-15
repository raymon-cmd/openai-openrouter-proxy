#!/usr/bin/env python3
"""
example.py - Example usage of the proxy with OpenAI Python SDK

First, make sure the proxy server is running (node server.js)
Then install the OpenAI SDK: pip install openai
Then run this script: python example.py
"""

from openai import OpenAI

# Point the OpenAI client to your local proxy
client = OpenAI(
    base_url="http://localhost:3000/v1",
    api_key="not-needed"  # The proxy doesn't check this, but the SDK requires it
)

def main():
    print("Testing OpenAI-OpenRouter Proxy...\n")

    # Example 1: Simple chat completion
    print("1. Simple Chat Completion:")
    try:
        completion = client.chat.completions.create(
            model="gpt-3.5-turbo",  # Will be routed to openai/gpt-3.5-turbo on OpenRouter
            messages=[
                {"role": "user", "content": "Say hello in 5 different languages!"}
            ],
            max_tokens=200
        )

        print("Response:", completion.choices[0].message.content)
        print("\nUsage:", completion.usage)
    except Exception as e:
        print(f"Error: {e}")

    print("\n" + "=" * 80 + "\n")

    # Example 2: Streaming response
    print("2. Streaming Response:")
    try:
        stream = client.chat.completions.create(
            model="claude-3-haiku",
            messages=[
                {"role": "user", "content": "Count from 1 to 5 slowly."}
            ],
            stream=True
        )

        print("Response: ", end="", flush=True)
        for chunk in stream:
            content = chunk.choices[0].delta.content or ""
            print(content, end="", flush=True)
        print("\n")
    except Exception as e:
        print(f"Error: {e}")

    print("\n" + "=" * 80 + "\n")

    # Example 3: Using different models
    print("3. Using Different Models:")
    models = ["gpt-4", "claude-3-sonnet", "gemini-pro"]
    
    for model in models:
        try:
            print(f"\nTesting {model}...")
            completion = client.chat.completions.create(
                model=model,
                messages=[
                    {"role": "user", "content": "What is 2+2? Answer in one word."}
                ],
                max_tokens=10
            )

            print(f"{model}: {completion.choices[0].message.content}")
        except Exception as e:
            print(f"{model}: Error - {e}")

if __name__ == "__main__":
    main()
