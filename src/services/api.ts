// A mock API service for frontend development

interface TestPlan {
  id: string;
  name: string;
  steps: string[];
}

export const generateTestPlan = async (files: File[], repoUrl: string): Promise<TestPlan> => {
  console.log('Generating test plan for:', { files, repoUrl });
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

export const implementTestPlan = async (testPlan: TestPlan): Promise<string[]> => {
  console.log('Implementing test plan:', testPlan);
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 3000));
  return [
    'Implementation step 1 completed',
    'Implementation step 2 completed',
    'Implementation step 3 completed',
  ];
};
