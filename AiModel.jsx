// To run this code you need to install the following dependencies:
// npm install @google/genai mime

import { GoogleGenAI } from '@google/genai';

// Replace this with your actual API key or use dotenv to load it
const ai = new GoogleGenAI({
  apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY,
});

const tools = [
  {
    googleSearch: {}
  },
];

const config = {
  tools,
  responseMimeType: 'text/plain',
};

const model = 'gemini-2.5-flash';

// Function to generate scripts
export async function generateScripts(topic) {
  const prompt = `Write two different scripts for a video on the topic: ${topic}.
Each script must be at least 25 seconds long (preferably 30 seconds or more).
Do not add Scene Description 
Do not Add Anything in Braces, Just return the plain story in text 
• Give me response in JSON format and follow the schema
{
  "scripts": [
    {
      "content": ""
    },
    {
      "content": ""
    }
  ]
}`;


  const contents = [
    {
      role: 'user',
      parts: [
        {
          text: prompt
        }
      ]
    }
  ];

  const response = await ai.models.generateContentStream({
    model,
    config,
    contents
  });

  let fullResponse = '';
  for await (const chunk of response) {
    fullResponse += chunk.text;
  }

  console.log("Generated script response:", fullResponse);
  return fullResponse;
}


export async function GenerateImageScript(prompt) {
  const contents = [
    {
      role: 'user',
      parts: [{ text: prompt }]
    }
  ];

  const response = await ai.models.generateContentStream({
    model,
    config,
    contents
  });

  let fullResponse = '';
  for await (const chunk of response) {
    fullResponse += chunk.text;
  }

  return fullResponse;
}

 

// Original main function for testing
async function main() {
  const response = await generateScripts("kids story");
  console.log("Test response:", response);
}

// Only run main if this file is executed directly
if (typeof window === 'undefined') {
  main();
}
