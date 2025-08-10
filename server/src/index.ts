import express from 'express';
import cors from 'cors';

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello from the backend!');
});

import { upload } from './upload';
app.post('/api/generate-plan', upload.array('files'), (req, res) => {
  const { files, repoUrl } = req.body;
  console.log('Received data for test plan generation:', { files, repoUrl });
  res.json({
    id: '123',
    name: 'Mock Test Plan',
    steps: [
      'Step 1: Do something',
      'Step 2: Do something else',
      'Step 3: Do a third thing',
    ],
  });
});

app.post('/api/implement-plan', (req, res) => {
  const { testPlan } = req.body;
  console.log('Received test plan for implementation:', testPlan);
  res.json([
    'Implementation step 1 completed',
    'Implementation step 2 completed',
    'Implementation step 3 completed',
  ]);
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
