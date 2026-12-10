import axios from 'axios';

export const sendMessage = async (prompt: string): Promise<string> => {
  try {
    const response = await axios.post('/api/chat', {
      prompt,
    });

    return response.data?.reply || '';
  } catch {
    return 'Feel free to ask Pong AI on /assistant for everything about Roth Samnang Visothipong!';
  }
};
