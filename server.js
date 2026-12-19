import http from 'node:http';
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';

const root = dirname(fileURLToPath(import.meta.url));
const publicRoot = join(root, 'public');
const dataPath = process.env.DATA_PATH || join(root, 'data', 'runtime.json');
const port = process.env.PORT ? Number(process.env.PORT) : 3000;

const seed = {
  users: [
    { id: 'mara', name: 'Mara Winter', title: 'People & Culture Lead', department: 'People & Culture', role: 'approver', language: 'de', digest: true },
    { id: 'lena', name: 'Lena Hoffmann', title: 'Store Managerin', department: 'Retail', role: 'employee', language: 'de', digest: true },
    { id: 'ada', name: 'Ada König', title: 'Produktdesignerin', department: 'Design & Produkt', role: 'employee', language: 'en', digest: true },
    { id: 'nora', name: 'Nora Kaya', title: 'Operations Lead', department: 'Operations & Finanzen', role: 'approver', language: 'de', digest: false },
    { id: 'ines', name: 'Ines Laurent', title: 'Team E-Commerce', department: 'E-Commerce & Marketing', role: 'employee', language: 'en', digest: true },
    { id: 'sana', name: 'Sana Berger', title: 'Geschäftsführung', department: 'Geschäftsführung', role: 'admin', language: 'de', digest: true },
    { id: 'jules', name: 'Jules Brandt', title: 'Design Lead', department: 'Design & Produkt', role: 'approver', language: 'de', digest: true },
    { id: 'talia', name: 'Talia Roth', title: 'Einkauf & Produktion Lead', department: 'Einkauf & Produktion', role: 'approver', language: 'de', digest: true },
    { id: 'noor', name: 'Noor Weber', title: 'E-Commerce Lead', department: 'E-Commerce & Marketing', role: 'approver', language: 'en', digest: true },
    { id: 'liv', name: 'Liv Seidel', title: 'Retail Lead', department: 'Retail', role: 'approver', language: 'de', digest: true }
  ],
  posts: [
    {
      id: 'change-101', authorId: 'nora', ownerDepartment: 'Operations & Finanzen', reviewerId: 'nora', status: 'published', category: 'Prozess', urgency: 'urgent', participation: 'feedback', audience: 'departments', departments: ['Retail', 'E-Commerce & Marketing'], source: 'Operations Weekly · 04.12.2026', createdAt: '2026-12-10T08:30:00.000Z', publishedAt: '2026-12-10T09:00:00.000Z',
      title: { de: 'Retouren bekommen einen gemeinsamen Ablauf', en: 'Returns get one shared process' },
      reason: { de: 'Retouren wurden je nach Team unterschiedlich bearbeitet. Das führte zu widersprüchlichen Antworten und zusätzlicher Arbeit.', en: 'Returns were handled differently by each team, creating inconsistent answers and extra work.' },
      rationale: { de: 'Ein gemeinsamer Ablauf soll Kundinnen verlässlich informieren und Übergaben zwischen Store und E-Commerce vereinfachen.', en: 'A shared process should give customers consistent information and make handoffs between stores and e-commerce easier.' },
      impact: { de: 'Ab dem 15. Dezember nutzen Stores und E-Commerce dieselbe Prüfliste. Die Bearbeitung dauert am Anfang voraussichtlich etwas länger. Feedback aus der ersten Woche ist ausdrücklich erwünscht.', en: 'From 15 December, stores and e-commerce will use the same checklist. Processing may take a little longer at first. Feedback from the first week is welcome.' },
      summary: { de: 'Stores und E-Commerce nutzen ab 15. Dezember eine gemeinsame Retouren-Prüfliste. Der Start kann zunächst mehr Zeit kosten; Feedback aus der ersten Woche ist erwünscht.', en: 'From 15 December, stores and e-commerce will use one returns checklist. The change may take more time at first; feedback in week one is welcome.' },
      comments: [{ id: 'c1', userId: 'lena', text: 'Gut, dass wir die Auswirkungen in der ersten Woche zurückmelden können.', createdAt: '2026-12-10T10:00:00.000Z' }], reactions: { '✨': ['lena', 'ada'], '👀': ['ines'] }, faq: [{ question: 'Wo finde ich die Prüfliste?', answer: 'Im gemeinsamen Team-Handbuch unter Retail → Retouren.', authorId: 'nora' }], meetingRequests: []
    },
    {
      id: 'change-102', authorId: 'mara', ownerDepartment: 'People & Culture', reviewerId: 'mara', status: 'published', category: 'Zusammenarbeit', urgency: 'normal', participation: 'co-create', audience: 'all', departments: [], source: 'People & Culture · 08.12.2026', createdAt: '2026-12-08T11:00:00.000Z', publishedAt: '2026-12-09T08:00:00.000Z',
      title: { de: 'Neue teamübergreifende Planungsrunde', en: 'A new cross-team planning session' },
      reason: { de: 'Abhängigkeiten zwischen Design, Einkauf und Marketing werden oft erst spät sichtbar.', en: 'Dependencies between design, sourcing and marketing often become visible too late.' },
      rationale: { de: 'Ein früher gemeinsamer Blick auf wichtige Termine soll Überraschungen und kurzfristige Änderungen reduzieren.', en: 'An early shared view of key dates should reduce surprises and last-minute changes.' },
      impact: { de: 'Ab Januar gibt es alle zwei Wochen eine 30-minütige offene Planungsrunde. Betroffene Teams können Themen und Format mitgestalten.', en: 'From January, there will be a 30-minute open planning session every two weeks. Affected teams can shape the topics and format.' },
      summary: { de: 'Ab Januar startet eine offene, zweiwöchentliche Planungsrunde für teamübergreifende Abhängigkeiten. Teams können Format und Themen mitgestalten.', en: 'A biweekly open planning session for cross-team dependencies starts in January. Teams can shape its format and topics.' },
      comments: [], reactions: { '✨': ['ada'], '🙋': ['lena'] }, faq: [], meetingRequests: []
    },
    {
      id: 'change-103', authorId: 'ada', ownerDepartment: 'Design & Produkt', status: 'pending', category: 'Produkt', urgency: 'normal', participation: 'co-create', audience: 'departments', departments: ['Design & Produkt', 'Einkauf & Produktion'], source: 'Design Review · 11.12.2026', createdAt: '2026-12-11T13:00:00.000Z',
      title: { de: 'Materialfreigabe früher mit Einkauf abstimmen', en: 'Review material approval earlier with sourcing' },
      reason: { de: 'Materialalternativen werden manchmal erst nach dem finalen Entwurf geprüft.', en: 'Alternative materials are sometimes reviewed only after the final design.' },
      rationale: { de: 'Frühere Abstimmung könnte Schleifen vermeiden und mehr Zeit für verantwortungsvolle Beschaffung schaffen.', en: 'Earlier alignment could prevent rework and leave more time for responsible sourcing.' },
      impact: { de: 'Design und Einkauf testen einen gemeinsamen 20-minütigen Check vor der finalen Freigabe. Die betroffenen Teams können den Ablauf mitgestalten.', en: 'Design and sourcing will test a shared 20-minute check before final approval. Affected teams can shape the process.' },
      summary: { de: 'Design und Einkauf schlagen einen frühen Material-Check vor, um Nacharbeit zu vermeiden. Die beiden Teams können den Testablauf mitgestalten.', en: 'Design and sourcing propose an earlier material check to avoid rework. Both teams can shape the pilot.' },
      comments: [], reactions: {}, faq: [], meetingRequests: []
    }
  ],
  audit: []
};

function readStore() {
  if (!existsSync(dataPath)) {
    mkdirSync(dirname(dataPath), { recursive: true });
    writeFileSync(dataPath, JSON.stringify(seed, null, 2));
  }
  return JSON.parse(readFileSync(dataPath, 'utf8'));
}
function saveStore(store) {
  mkdirSync(dirname(dataPath), { recursive: true });
  writeFileSync(dataPath, JSON.stringify(store, null, 2));
}
function send(res, status, data, headers = {}) {
  res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', ...headers });
  res.end(JSON.stringify(data));
}
function canSee(post, user) {
  if (post.status !== 'published') return post.authorId === user.id || user.role === 'admin' || (user.role === 'approver' && post.ownerDepartment === user.department);
  return post.audience === 'all' || post.departments?.includes(user.department) || post.authorId === user.id;
}
async function bodyJson(req) {
  let raw = '';
  for await (const chunk of req) raw += chunk;
  if (raw.length > 100_000) throw new Error('Request is too large.');
  return raw ? JSON.parse(raw) : {};
}
function text(value, max = 2000) {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}
function translateFallback(post, language) {
  const choice = language === 'en' ? 'en' : 'de';
  return post[choice] || post.de || post.en || {};
}

async function handleRequest(req, res) {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  if (req.method === 'GET' && url.pathname === '/health') return send(res, 200, { ok: true });
  if (url.pathname.startsWith('/api/')) {
    const store = readStore();
    const userId = req.headers['x-demo-user'] || 'lena';
    const user = store.users.find(item => item.id === userId);
    if (!user) return send(res, 401, { error: 'Choose a demo profile first.' });
    try {
      if (req.method === 'GET' && url.pathname === '/api/state') {
        const posts = store.posts.filter(post => canSee(post, user)).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        const pending = ['approver', 'admin'].includes(user.role) ? store.posts.filter(post => post.status === 'pending' && (user.role === 'admin' || post.ownerDepartment === user.department)) : [];
        return send(res, 200, { user, users: store.users, posts, pending });
      }
      if (req.method === 'GET' && url.pathname === '/api/users') return send(res, 200, { users: store.users });
      if (req.method === 'POST' && url.pathname === '/api/preferences') {
        const data = await bodyJson(req);
        if (data.language === 'de' || data.language === 'en') user.language = data.language;
        if (typeof data.digest === 'boolean') user.digest = data.digest;
        saveStore(store); return send(res, 200, { user });
      }
      const postMatch = url.pathname.match(/^\/api\/posts\/([^/]+)(?:\/(approve|comments|reactions|faq|meetings))?$/);
      if (req.method === 'POST' && url.pathname === '/api/posts') {
        const data = await bodyJson(req);
        const titleDe = text(data.titleDe, 140), titleEn = text(data.titleEn, 140);
        const required = [titleDe || titleEn, text(data.reasonDe) || text(data.reasonEn), text(data.rationaleDe) || text(data.rationaleEn), text(data.impactDe) || text(data.impactEn)];
        if (required.some(value => !value)) return send(res, 400, { error: 'Please add a title, reason, rationale and impact.' });
        const audience = data.audience === 'all' ? 'all' : 'departments';
        const departments = audience === 'all' ? [] : [...new Set((Array.isArray(data.departments) ? data.departments : []).filter(v => typeof v === 'string').slice(0, 10))];
        if (audience === 'departments' && !departments.length) return send(res, 400, { error: 'Choose at least one affected department.' });
        const post = {
          id: randomUUID(), authorId: user.id, ownerDepartment: user.department, status: 'pending', category: text(data.category, 40) || 'Zusammenarbeit',
          urgency: ['normal', 'soon', 'urgent'].includes(data.urgency) ? data.urgency : 'normal',
          participation: ['none', 'feedback', 'co-create'].includes(data.participation) ? data.participation : 'feedback',
          audience, departments, source: text(data.source, 180), createdAt: new Date().toISOString(),
          title: { de: titleDe, en: titleEn }, previous: { de: text(data.previousDe), en: text(data.previousEn) }, reason: { de: text(data.reasonDe), en: text(data.reasonEn) },
          rationale: { de: text(data.rationaleDe), en: text(data.rationaleEn) }, impact: { de: text(data.impactDe), en: text(data.impactEn) },
          summary: { de: text(data.summaryDe) || text(data.reasonDe, 180), en: text(data.summaryEn) || text(data.reasonEn, 180) },
          comments: [], reactions: {}, faq: [], meetingRequests: []
        };
        store.posts.push(post);
        store.audit.push({ id: randomUUID(), type: 'submitted', postId: post.id, userId: user.id, createdAt: post.createdAt });
        saveStore(store);
        return send(res, 201, { post });
      }
      if (!postMatch) return send(res, 404, { error: 'Not found.' });
      const [, postId, action] = postMatch;
      const post = store.posts.find(item => item.id === postId);
      if (!post) return send(res, 404, { error: 'Change not found.' });
      if (action === 'approve' && req.method === 'POST') {
        if (!['approver', 'admin'].includes(user.role) || (user.role === 'approver' && post.ownerDepartment !== user.department)) return send(res, 403, { error: 'Only the responsible department approver can review this change.' });
        const data = await bodyJson(req);
        if (post.status !== 'pending') return send(res, 409, { error: 'This change has already been reviewed.' });
        if (data.decision === 'approve') {
          post.status = 'published'; post.reviewerId = user.id; post.publishedAt = new Date().toISOString();
        } else if (data.decision === 'request-changes') {
          post.status = 'changes-requested'; post.reviewerId = user.id; post.reviewNote = text(data.note, 500);
        } else return send(res, 400, { error: 'Choose approve or request-changes.' });
        store.audit.push({ id: randomUUID(), type: post.status, postId: post.id, userId: user.id, createdAt: new Date().toISOString() });
        saveStore(store); return send(res, 200, { post });
      }
      if (!canSee(post, user)) return send(res, 404, { error: 'Change not found.' });
      if (action === 'comments' && req.method === 'POST') {
        const data = await bodyJson(req); const message = text(data.text, 1000);
        if (!message) return send(res, 400, { error: 'Write a comment first.' });
        const comment = { id: randomUUID(), userId: user.id, text: message, createdAt: new Date().toISOString() };
        post.comments.push(comment); saveStore(store); return send(res, 201, { comment });
      }
      if (action === 'reactions' && req.method === 'POST') {
        const data = await bodyJson(req); const emoji = ['✨', '👀', '🙋'].includes(data.emoji) ? data.emoji : null;
        if (!emoji) return send(res, 400, { error: 'Reaction not supported.' });
        post.reactions ||= {}; post.reactions[emoji] ||= [];
        post.reactions[emoji] = post.reactions[emoji].includes(user.id) ? post.reactions[emoji].filter(id => id !== user.id) : [...post.reactions[emoji], user.id];
        saveStore(store); return send(res, 200, { reactions: post.reactions });
      }
      if (action === 'faq' && req.method === 'POST') {
        const data = await bodyJson(req); const question = text(data.question, 500), answer = text(data.answer, 1000);
        if (!question) return send(res, 400, { error: 'Add a question.' });
        const entry = { id: randomUUID(), question, answer, authorId: user.id, createdAt: new Date().toISOString() };
        post.faq ||= []; post.faq.push(entry); saveStore(store); return send(res, 201, { entry });
      }
      if (action === 'meetings' && req.method === 'POST') {
        const data = await bodyJson(req); const note = text(data.note, 500);
        const entry = { id: randomUUID(), userId: user.id, note, status: 'requested', createdAt: new Date().toISOString() };
        post.meetingRequests ||= []; post.meetingRequests.push(entry); saveStore(store); return send(res, 201, { entry });
      }
      return send(res, 405, { error: 'Method not allowed.' });
    } catch (error) {
      if (error instanceof SyntaxError) return send(res, 400, { error: 'Invalid JSON body.' });
      console.error(error); return send(res, 500, { error: 'The request could not be completed.' });
    }
  }
  const safePath = normalize(decodeURIComponent(url.pathname)).replace(/^([/\\])+/, '');
  const requested = safePath === '' ? 'index.html' : safePath;
  const file = join(publicRoot, requested);
  if (!file.startsWith(publicRoot)) return send(res, 403, { error: 'Forbidden.' });
  try {
    const content = readFileSync(file);
    const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml' };
    res.writeHead(200, { 'content-type': types[extname(file)] || 'application/octet-stream', 'x-content-type-options': 'nosniff' }); res.end(content);
  } catch { res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' }); res.end('Not found'); }
}
const server = http.createServer(handleRequest);

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  server.listen(port, '0.0.0.0', () => console.log(`Village of Clarity listening on ${port}`));
}

export { server, readStore, saveStore, canSee, handleRequest };
