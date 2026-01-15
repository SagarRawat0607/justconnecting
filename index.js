import express from 'express';
import cors from 'cors';


const app = express();
app.use(cors());
app.get('/', (req, res) => {
  res.send('Server is ready');
});

app.get('/jokes', (req, res) => {
  const jokes = [
    {
      id: 1,
      title: 'Programmer joke',
      content: 'Why do programmers prefer dark mode? Because light attracts bugs.'
    },
    {
      id: 2,
      title: 'Debugging joke',
      content: 'Debugging is like being the detective in a crime movie where you are also the murderer.'
    },
    {
      id: 3,
      title: 'JavaScript joke',
      content: 'Why did JavaScript break up with HTML? Because it found someone more dynamic.'
    },
    {
      id: 4,
      title: 'Coding life',
      content: 'I wrote code that works… I dont know why, but it works.'
    },
    {
      id: 5,
      title: 'Backend joke',
      content: 'My code doesn’t have bugs, it just develops random features.'
    }
  ];
  res.send(jokes);


});


const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Serve at http://localhost:${port}`);
});
