import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';

dotenv.config();

const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY } = process.env;
if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
  console.error('Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in backend/.env');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);
const app = express();
app.use(cors({ origin: true }));
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'ResumeSpark API' });
});

app.get('/api/resumes', async (_req, res) => {
  const { data, error } = await supabase
    .from('resumes').select('*').order('updated_at', { ascending: false });
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

app.get('/api/resumes/:id', async (req, res) => {
  const { data, error } = await supabase
    .from('resumes').select('*').eq('id', req.params.id).single();
  if (error) return res.status(404).json({ error: error.message });
  res.json(data);
});

app.post('/api/resumes', async (req, res) => {
  const { title, resume_data } = req.body || {};
  if (!resume_data || typeof resume_data !== 'object') {
    return res.status(400).json({ error: 'resume_data is required' });
  }
  const { data, error } = await supabase
    .from('resumes')
    .insert({ title: title || resume_data.name || 'Untitled resume', resume_data })
    .select().single();
  if (error) return res.status(500).json({ error: error.message });
  res.status(201).json(data);
});

app.put('/api/resumes/:id', async (req, res) => {
  const { title, resume_data } = req.body || {};
  const update = { updated_at: new Date().toISOString() };
  if (title !== undefined) update.title = title;
  if (resume_data !== undefined) update.resume_data = resume_data;
  const { data, error } = await supabase
    .from('resumes').update(update).eq('id', req.params.id).select().single();
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

app.delete('/api/resumes/:id', async (req, res) => {
  const { error } = await supabase.from('resumes').delete().eq('id', req.params.id);
  if (error) return res.status(500).json({ error: error.message });
  res.json({ ok: true });
});

const port = Number(process.env.PORT || 3000);
app.listen(port, () => console.log(`ResumeSpark API running at http://localhost:${port}`));