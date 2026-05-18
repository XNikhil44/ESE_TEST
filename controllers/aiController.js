import axios from 'axios';

export const getRecommendation = async (req, res) => {
  try {
    const { employee } = req.body;

    const prompt = `
    Give recommendation for:
    Name: ${employee.name}
    Score: ${employee.performanceScore}
    Skills: ${employee.skills.join(',')}
    Experience: ${employee.experience}
    `;

    const response = await axios.post(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        model: 'openai/gpt-3.5-turbo',
        messages: [{ role: 'user', content: prompt }]
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );

    res.json(response.data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};