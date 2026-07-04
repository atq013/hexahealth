const express = require('express');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5025;

const notes = [];
let nextId = 1;

app.use(express.json());

app.use('/notes', (_req, res, next) => {
  res.set('Cache-Control', 'no-store');
  next();
});

function findNoteIndex(id) {
  return notes.findIndex((note) => note.id === id);
}

// Create a new note
app.post('/notes', (req, res) => {
  const { title, content } = req.body;
  const trimmedTitle = typeof title === 'string' ? title.trim() : '';
  const trimmedContent = typeof content === 'string' ? content.trim() : '';

  if (!trimmedTitle || !trimmedContent) {
    return res.status(400).json({ message: 'Title and content are required.' });
  }

  const note = {
    id: nextId++,
    title: trimmedTitle,
    content: trimmedContent,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  notes.push(note);
  return res.status(201).json(note);
});

// Get all notes
app.get('/notes', (_req, res) => {
  res.json([...notes].reverse());
});

// Get a single note
app.get('/notes/:id', (req, res) => {
  const id = Number(req.params.id);
  const note = notes.find((item) => item.id === id);

  if (!note) {
    return res.status(404).json({ message: 'Note not found.' });
  }

  return res.json(note);
});

// Update a note
app.put('/notes/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = findNoteIndex(id);

  if (index === -1) {
    return res.status(404).json({ message: 'Note not found.' });
  }

  const { title, content } = req.body;
  const trimmedTitle = typeof title === 'string' ? title.trim() : '';
  const trimmedContent = typeof content === 'string' ? content.trim() : '';

  if (!trimmedTitle || !trimmedContent) {
    return res.status(400).json({ message: 'Title and content are required.' });
  }

  const updatedNote = {
    ...notes[index],
    title: trimmedTitle,
    content: trimmedContent,
    updatedAt: new Date().toISOString(),
  };

  notes[index] = updatedNote;
  return res.json(updatedNote);
});

// Delete a note
app.delete('/notes/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = findNoteIndex(id);

  if (index === -1) {
    return res.status(404).json({ message: 'Note not found.' });
  }

  notes.splice(index, 1);
  return res.status(204).send();
});

if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, 'build')));

  app.get('*', (_req, res) => {
    res.sendFile(path.join(__dirname, 'build', 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
