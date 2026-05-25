require('dotenv').config();
const express = require('express');
const path = require('path');
const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const MIMO_URL = process.env.MIMO_BASE_URL || 'https://token-plan-sgp.xiaomimimo.com/v1';
const MIMO_KEY = proces…KEY;
const MODEL = 'mimo-v2.5-pro';

const PROJECTS = [
  {
    id: 'cleanslate', name: 'Cleanslate', icon: '🧹',
    tagline: 'AI-powered subscription tracking that saves you hundreds every month',
    color: '#667eea', gradient: 'linear-gradient(135deg,#667eea,#764ba2)',
    repo: 'https://github.com/mpwridd/cleanslate',
    features: ['Auto-detect subscriptions from bank statements', 'Category intelligence & spend trends', 'Anomaly alerts (price hikes, unused subs)', 'One-click cancellation emails']
  },
  {
    id: 'nightowl', name: 'NightOwl', icon: '🦉',
    tagline: 'AI debugging companion for late-night coders',
    color: '#e94560', gradient: 'linear-gradient(135deg,#e94560,#0f3460)',
    repo: 'https://github.com/mpwridd/nightowl',
    features: ['Paste error → instant fix', '40+ language support', 'Session memory (correlates related errors)', 'Code explanation mode']
  },
  {
    id: 'pitchforge', name: 'PitchForge', icon: '⚡',
    tagline: 'Voice to investor-ready pitch deck in 60 seconds',
    color: '#00d2ff', gradient: 'linear-gradient(135deg,#00d2ff,#3a7bd5)',
    repo: 'https://github.com/mpwridd/pitchforge',
    features: ['12-slide investor deck generation', 'Data visualization auto-creation', 'VC perspective critique mode', 'Chat-based iteration']
  },
  {
    id: 'reporadar', name: 'RepoRadar', icon: '📡',
    tagline: 'Open source dependency intelligence — proactive risk monitoring',
    color: '#f39c12', gradient: 'linear-gradient(135deg,#f39c12,#e74c3c)',
    repo: 'https://github.com/mpwridd/reporadar',
    features: ['Deep dependency tree scanning', 'Health scoring per package', 'Vulnerability detection', 'Weekly changelog digest']
  },
  {
    id: 'invoiceflow', name: 'InvoiceFlow', icon: '💰',
    tagline: 'Smart invoice reconciliation for freelancers and agencies',
    color: '#2ecc71', gradient: 'linear-gradient(135deg,#2ecc71,#27ae60)',
    repo: 'https://github.com/mpwridd/invoiceflow',
    features: ['Fuzzy invoice-to-payment matching', 'Aged receivables tracking', 'Auto-drafted follow-up emails', 'Cash flow forecast']
  }
];

app.get('/api/projects', (req, res) => res.json(PROJECTS));

app.post('/api/chat', async (req, res) => {
  try {
    const { message, project } = req.body;
    const proj = PROJECTS.find(p => p.id === project);
    const system = `You are the assistant for ${proj ? proj.name : 'MiMo Apps'}. ${proj ? proj.tagline : ''}. Be helpful, concise, and friendly. If asked about the project, describe its features and how to use it.`;
    const r = await fetch(`${MIMO_URL}/chat/completions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${MIMO_KEY}` },
      body: JSON.stringify({ model: MODEL, messages: [{ role: 'system', content: system }, { role: 'user', content: message }], temperature: 0.7, max_tokens: 2000 })
    });
    const data = await r.json();
    res.json({ reply: data.choices[0].message.content });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.listen(process.env.PORT || 3000, () => console.log('Dashboard running on port ' + (process.env.PORT || 3000)));
