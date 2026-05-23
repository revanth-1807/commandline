const express = require('express');
const path = require('path');
const lessonsData = require('./lessonsData');

const app = express();
const PORT = 3000;

// Set EJS as the templating engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files from public directory
app.use(express.static(path.join(__dirname, 'public')));

// Route for lessons
app.get('/', (req, res) => {
  res.redirect('/lesson/1');
});

app.get('/lesson/:id', (req, res) => {
  const lessonId = parseInt(req.params.id);
  const lesson = lessonsData.find(l => l.id === lessonId);

  if (!lesson) {
    return res.status(404).send('Lesson not found');
  }

  const nextLessonId = lessonId < lessonsData.length ? lessonId + 1 : null;
  const isLastLesson = lessonId === lessonsData.length;

  res.render('lesson', {
    lesson,
    nextLessonId,
    isLastLesson
  });
});

app.listen(PORT, () => {
  console.log(`Command Line Learning App is running on http://localhost:${PORT}`);
});
