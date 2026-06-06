const express = require('express');
const bp      = require('body-parser');
const path    = require('path');
const corsM   = require('cors');

const app = express();
app.use(corsM());
app.use(bp.json());
app.use(express.static(path.join(__dirname, 'public')));

// ─────────────────────────────────────────────
//  PORTFOLIO DATA
// ─────────────────────────────────────────────
const portfolio = {
  name : 'Suprava Maharjan',
  title: 'BSc IT Student & Aspiring Developer',
  about: 'A motivated and results-driven individual with a strong commitment to personal and professional growth. Skilled at applying technical knowledge and practical experience to solve problems and support organizational goals. Demonstrates strong communication, teamwork, and adaptability in dynamic environments.',
  contact: { phone: '9848706001', email: 'supravamaharjan9@gmail.com', location: 'Kathmandu, Nepal' },
  education: [
    { year:'2078 B.S.',        degree:'Secondary Education Examination (SEE)',                   school:'Model School, Thankot',                                              icon:'🏫' },
    { year:'2079 – 2081 B.S.', degree:'+2 Science (Grade 11 & 12)',                             school:'Kathmandu BernHardt Secondary School and College, Balkhu, Kathmandu', icon:'📚' },
    { year:'2082 – Present',   degree:'Bachelor of Science in Information Technology (BSc IT)', school:'Techspire College, Naya Baneshwor, Kathmandu',                        icon:'🎓' }
  ],
  projects: [
    { title:'Restaurant Management System', type:'Python Project',  emoji:'🍽️', color:'#f59e0b',
      description:'Developed a role-based system supporting Admin, Manager, Chef, and Customer functionalities with order processing, menu management, and modular architecture.',
      tags:['Python','OOP','File I/O','Role-Based System'],
      highlights:['Role-based access control','Order & menu management','Modular architecture','Text-based reporting'] },
    { title:'Network Topology Design',      type:'Academic Project', emoji:'🌐', color:'#22d3ee',
      description:'Designed and configured a network with VLAN segmentation and inter-VLAN routing. Implemented basic network security measures.',
      tags:['Networking','VLAN','Security','Routing'],
      highlights:['VLAN segmentation','Inter-VLAN routing','Network security','Topology design'] },
    { title:'Web Design & Development',     type:'Course Project',   emoji:'💻', color:'#8b5cf6',
      description:'Designed and developed a responsive multi-page website (8+ pages) using HTML, CSS, and JavaScript with reusable UI components.',
      tags:['HTML','CSS','JavaScript','Responsive Design'],
      highlights:['8+ page responsive site','Reusable components','Interactive UI','Cross-browser compat'] }
  ],
  keySkills:['Communication & Interpersonal Skills','Time Management','Problem-Solving Attitude','Critical Thinking','Adaptability & Flexibility','MS Word, Excel, PowerPoint'],
  technicalSkills:[
    { name:'HTML & CSS',          level:75, icon:'🎨' },
    { name:'JavaScript',          level:55, icon:'⚡' },
    { name:'Python Programming',  level:60, icon:'🐍' },
    { name:'Computer Networking', level:65, icon:'🌐' },
    { name:'IP Addressing',       level:60, icon:'🔌' }
  ]
};

app.get('/api/portfolio', (_req, res) => res.json(portfolio));

// ─────────────────────────────────────────────
//  CONTACT FORM
// ─────────────────────────────────────────────
const msgs = [];
app.post('/api/message', (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message)
    return res.status(400).json({ error: 'All fields are required.' });
  msgs.push({ id: Date.now(), name, email, message, ts: new Date().toISOString() });
  console.log('Contact:', name, email);
  res.json({ success: true, message: "Message received! Suprava will get back to you soon." });
});

// ─────────────────────────────────────────────
//  BUILT-IN CHATBOT  — SSE streaming, no Python needed
// ─────────────────────────────────────────────
const QNA = [
  {
    id: 'intro',
    question: "Who are you?",
    aliases: ['who is suprava','tell me about suprava','introduce suprava','about suprava','who are you','what are you','hello','hi','hey'],
    answer: "I'm Suprava's portfolio assistant! 👋\n\nSuprava Maharjan is a motivated BSc IT student at Techspire College, Kathmandu. She's passionate about software development, networking, and continuous learning.\n\nAsk me about her **skills**, **projects**, **education**, or how to **contact** her!"
  },
  {
    id: 'skills',
    question: "What are Suprava's skills?",
    aliases: ['skills','tech skills','what can she do','expertise','technologies','skill'],
    answer: "🛠️ **Technical Skills:**\n• HTML & CSS — 75%\n• JavaScript — 55%\n• Python Programming — 60%\n• Computer Networking — 65%\n• IP Addressing — 60%\n\n💡 **Soft Skills:**\n• Communication & Teamwork\n• Critical Thinking & Problem Solving\n• Time Management\n• Adaptability & Flexibility"
  },
  {
    id: 'projects',
    question: "What projects has Suprava built?",
    aliases: ['projects','show projects','her work','what has she built','portfolio','project'],
    answer: "💼 Suprava has built **3 projects:**\n\n🍽️ **Restaurant Management System** (Python)\n→ Role-based system with Admin, Manager, Chef & Customer roles\n\n🌐 **Network Topology Design** (Academic)\n→ VLAN segmentation, inter-VLAN routing & network security\n\n💻 **Web Design & Development** (Course)\n→ Responsive 8+ page website using HTML, CSS & JavaScript"
  },
  {
    id: 'education',
    question: "What is Suprava's education?",
    aliases: ['education','study','college','school','degree','academic','bsc','qualif'],
    answer: "🎓 **Education Journey:**\n\n🏫 **SEE** (2078 B.S.) — Model School, Thankot\n\n� **+2 Science**, Grade 11 & 12 (2079–2081) — Kathmandu BernHardt Secondary School, Balkhu\n\n🎓 **BSc IT** (2082–Present) — Techspire College, Naya Baneshwor, Kathmandu"
  },
  {
    id: 'contact',
    question: "How can I contact Suprava?",
    aliases: ['contact','email','phone','hire','reach','get in touch','connect'],
    answer: "📬 **Contact Suprava:**\n\n✉️ Email: supravamaharjan9@gmail.com\n📱 Phone: 9848706001\n📍 Location: Kathmandu, Nepal\n\nYou can also use the **Contact form** on this portfolio to send a direct message!"
  },
  {
    id: 'python',
    question: "Tell me about Suprava's Python skills",
    aliases: ['python','python skills','python project'],
    answer: "🐍 **Python Skills:**\n\nSuprava built a **Restaurant Management System** featuring:\n• Object-Oriented Programming (OOP)\n• Role-based access (Admin, Manager, Chef, Customer)\n• File I/O for data persistence\n• Modular, clean architecture\n\nProficiency: **60%** and growing! �"
  },
  {
    id: 'networking',
    question: "What networking skills does Suprava have?",
    aliases: ['networking','network','vlan','lan','wan','ip','routing'],
    answer: "🌐 **Networking Skills:**\n• LAN & WAN fundamentals\n• IP Addressing & Subnetting\n• VLAN configuration & segmentation\n• Inter-VLAN routing\n• Basic network security\n\nApplied in her **Network Topology Design** academic project!"
  }
];

function normalize(str) {
  return str.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
}

function getBotReply(message) {
  const norm = normalize(message);
  for (const q of QNA) {
    const candidates = [q.id, q.question, ...q.aliases].map(normalize);
    if (candidates.includes(norm)) return q.answer;
  }
  for (const q of QNA) {
    const candidates = [q.id, ...q.aliases].map(normalize);
    if (candidates.some(c => norm.includes(c) || c.includes(norm))) return q.answer;
  }
  return "🤔 Try asking about Suprava's **skills**, **projects**, **education**, or **contact** info. I'm here to help!";
}

app.get('/api/chat/suggestions', (_req, res) => {
  res.json(QNA.slice(0, 5).map(q => ({ id: q.id, question: q.question, answer: q.answer })));
});

app.post('/api/chat/stream', (req, res) => {
  const message = (req.body.message || '').trim();
  if (!message) return res.status(400).json({ error: 'Message required.' });

  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('X-Accel-Buffering', 'no');
  res.flushHeaders();

  const send = (event, data) => res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
  const words = getBotReply(message).split(' ');

  send('meta', { source: 'built_in' });

  let i = 0;
  const iv = setInterval(() => {
    if (i < words.length) {
      send('delta', { text: words[i] + (i < words.length - 1 ? ' ' : '') });
      i++;
    } else {
      send('done', { source: 'built_in' });
      clearInterval(iv);
      res.end();
    }
  }, 40);

  req.on('close', () => clearInterval(iv));
});

// ─────────────────────────────────────────────
//  START
// ─────────────────────────────────────────────
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Portfolio running on http://localhost:${PORT}`));
