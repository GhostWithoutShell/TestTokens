import simpleGit, { SimpleGit } from 'simple-git';
import fs from 'fs';
import path from 'path';

const git: SimpleGit = simpleGit();

export const cloneRepository = async (repoUrl: string): Promise<string> => {
  const tempDir = path.join(__dirname, '..', '..', 'temp', 'repo');
  if (fs.existsSync(tempDir)) {
    fs.rmdirSync(tempDir, { recursive: true });
  }
  fs.mkdirSync(tempDir, { recursive: true });

  await git.clone(repoUrl, tempDir);
  return tempDir;
};
