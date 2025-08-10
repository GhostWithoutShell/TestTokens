import express from 'express';
import cors from 'cors';

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello from the backend!');
});

app.post('/api/generate-plan', (req, res) => {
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

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
