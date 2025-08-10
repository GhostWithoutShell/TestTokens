export const constructPrompt = (files: Express.Multer.File[], repoUrl: string): string => {
  let prompt = 'Generate a test plan for the following project:\n\n';

  if (repoUrl) {
    prompt += `Repository URL: ${repoUrl}\n\n`;
  }

  if (files && files.length > 0) {
    prompt += 'Files:\n';
    files.forEach(file => {
      prompt += `- ${file.originalname}\n`;
    });
  }

  return prompt;
};
