const API_URL = `${process.env.REACT_APP_API_URL}/pipelines/parse`;

export const parsePipeline = async (nodes, edges) => {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ nodes, edges }),
  });

  if (!response.ok) {
    throw new Error('Failed to parse pipeline');
  }

  return response.json();
};