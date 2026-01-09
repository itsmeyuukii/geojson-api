import express from 'express';
import cors from 'cors';
import projectsRoutes from './routes/projects.routes.js';

const app = express();
app.use(cors());

app.get('/', (req, res) => {
  res.send('GeoJSON API is running');
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// 🔌 mount routes
app.use('/api/projects', projectsRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT);
