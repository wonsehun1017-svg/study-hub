import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { getDb } from './db.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// API Routes
app.get('/api/subjects', async (req, res) => {
  try {
    const db = await getDb();
    const subjects = await db.all('SELECT * FROM subjects');
    res.json(subjects);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch subjects' });
  }
});

app.get('/api/grades', async (req, res) => {
  try {
    const db = await getDb();
    const grades = await db.all('SELECT * FROM grades');
    res.json(grades);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch grades' });
  }
});

app.get('/api/posts', async (req, res) => {
  const { subject_id, grade_id } = req.query;
  try {
    const db = await getDb();
    let query = 'SELECT * FROM posts WHERE 1=1';
    const params = [];

    if (subject_id) {
      query += ' AND subject_id = ?';
      params.push(subject_id);
    }
    if (grade_id) {
      query += ' AND grade_id = ?';
      params.push(grade_id);
    }

    const posts = await db.all(query, params);
    res.json(posts);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch posts' });
  }
});

app.get('/api/posts/:id', async (req, res) => {
  try {
    const db = await getDb();
    const post = await db.get('SELECT * FROM posts WHERE id = ?', req.params.id);
    if (post) {
      res.json(post);
    } else {
      res.status(404).json({ error: 'Post not found' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch post' });
  }
});

app.listen(PORT, async () => {
  console.log(`Server is running on port ${PORT}`);
  await getDb(); // DB 초기화
});
