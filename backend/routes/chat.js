const express = require('express');
const { OpenAI } = require('openai');
const router = express.Router();

// Initialize OpenAI (fallback to mock if no API key)
const openai = process.env.OPENAI_API_KEY 
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

// AI Chat endpoint
router.post('/', async (req, res) => {
  try {
    const { message, userId } = req.body;

    if (!message) {
      return res.status(400).json({ message: 'Message is required' });
    }

    // If OpenAI is configured, use it
    if (openai) {
      try {
        const completion = await openai.chat.completions.create({
          model: 'gpt-3.5-turbo',
          messages: [
            {
              role: 'system',
              content: 'You are EcoLoop AI, a helpful assistant for sustainable shopping and eco-friendly practices. Help users understand refill stations, returns, packaging options, and environmental impact. Be friendly and encouraging.'
            },
            {
              role: 'user',
              content: message
            }
          ],
          max_tokens: 200,
          temperature: 0.7
        });

        const aiResponse = completion.choices[0].message.content;
        return res.json({ response: aiResponse });
      } catch (error) {
        console.error('OpenAI API error:', error);
        // Fall through to mock response
      }
    }

    // Mock AI responses (fallback)
    const mockResponses = {
      'refill': 'Refill stations help reduce plastic waste! You can find nearby stations using our Refill Station Finder. Each refill saves approximately 0.3kg of plastic and 0.5kg of CO₂.',
      'return': 'Scheduling returns is easy! Enter your packaging ID and select a pickup date. Sunday pickups earn bonus points!',
      'points': 'You earn LoopPoints for every return and eco-friendly action. 10 points per return, plus 5 bonus points for Sunday pickups!',
      'packaging': 'Eco-packaging options include minimal (saves 0.3kg plastic), reusable (saves 0.8kg plastic), and grouped packaging (saves 0.5kg plastic).',
      'default': 'I\'m here to help with EcoLoop! Ask me about refill stations, returns, LoopPoints, or eco-packaging options. How can I assist you today?'
    };

    const lowerMessage = message.toLowerCase();
    let response = mockResponses.default;

    if (lowerMessage.includes('refill')) {
      response = mockResponses.refill;
    } else if (lowerMessage.includes('return')) {
      response = mockResponses.return;
    } else if (lowerMessage.includes('point')) {
      response = mockResponses.points;
    } else if (lowerMessage.includes('packaging') || lowerMessage.includes('package')) {
      response = mockResponses.packaging;
    }

    res.json({ response });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;


