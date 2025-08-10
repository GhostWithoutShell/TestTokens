export const callAiApi = async (prompt: string): Promise<any> => {
  console.log('Calling AI API with prompt:', prompt);
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 2000));
  return {
    id: '123',
    name: 'Mock Test Plan',
    steps: [
      'Step 1: Do something',
      'Step 2: Do something else',
      'Step 3: Do a third thing',
    ],
  };
};
