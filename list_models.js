import axios from 'axios';
import 'dotenv/config';

async function listModels() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error('Error: GEMINI_API_KEY not found in .env file');
    return;
  }

  const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;

  try {
    const response = await axios.get(url);
    const models = response.data.models;

    console.log('\nAvailable Gemini Models:');
    console.log('-'.repeat(50));
    
    models.forEach(model => {
      // Check if it supports generating content
      if (model.supportedGenerationMethods && model.supportedGenerationMethods.includes('generateContent')) {
        console.log(`Display Name: ${model.displayName}`);
        console.log(`Model Name:   ${model.name}`);
        console.log(`Description:  ${model.description}`);
        console.log('-'.repeat(50));
      }
    });

  } catch (error) {
    const errorMsg = error.response ? JSON.stringify(error.response.data) : error.message;
    console.error('An error occurred:', errorMsg);
  }
}

listModels();
