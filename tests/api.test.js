import test, { before, after, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Readable } from 'node:stream';

const testDir = mkdtempSync(join(tmpdir(), 'darueberhinaus-test-'));
process.env.DATA_PATH = join(testDir, 'runtime.json');
let handleRequest, readStore;

before(async () => { ({ handleRequest, readStore } = await import('../server.js')); });
after(() => rmSync(testDir, { recursive: true, force: true }));
beforeEach(() => { if (existsSync(process.env.DATA_PATH)) rmSync(process.env.DATA_PATH); readStore(); });

async function request(path, user, method = 'GET', body) {
  const req = Readable.from(body ? [JSON.stringify(body)] : []);
  Object.assign(req, { method, url: path, headers: { 'x-demo-user': user, host: 'test.local' } });
  const res = {
    writeHead(status, headers) { this.status = status; this.headers = headers; return this; },
    end(content = '') { this.body = content; this.finished = true; }
  };
  await handleRequest(req, res);
  return { status: res.status, data: res.body ? JSON.parse(res.body) : null };
}

test('role feed only includes published updates relevant to the profile', async () => {
  const retail = await request('/api/state', 'lena');
  assert.equal(retail.status, 200);
  assert.deepEqual(retail.data.posts.filter(post => post.status === 'published').map(post => post.id).sort(), ['change-101', 'change-102']);
  const design = await request('/api/state', 'ada');
  assert.equal(design.data.posts.some(post => post.id === 'change-101'), false);
  assert.equal(design.data.posts.some(post => post.id === 'change-103'), true);
});

test('employee submission moves through the responsible reviewer to the role feed', async () => {
  const submission = await request('/api/posts', 'ada', 'POST', {
    titleDe: 'Abstimmung zum Prototyp', titleEn: 'Prototype alignment', category: 'Produkt', urgency: 'soon',
    participation: 'co-create', audience: 'departments', departments: ['Design & Produkt', 'Retail'],
    source: 'Fiktives Produktmeeting', previousDe: 'Entwürfe werden bisher spät mit dem Einkauf abgeglichen.', reasonDe: 'Die Abteilung erfährt Änderungen spät.', rationaleDe: 'Ein früher Abgleich reduziert unnötige Schleifen.',
    impactDe: 'Design und Retail prüfen Entwürfe gemeinsam.', summaryDe: 'Früherer Austausch zwischen Design und Retail.'
  });
  assert.equal(submission.status, 201);
  const postId = submission.data.post.id;
  assert.equal(submission.data.post.status, 'pending');
  assert.equal(submission.data.post.previous.de, 'Entwürfe werden bisher spät mit dem Einkauf abgeglichen.');
  const wrongReviewer = await request('/api/posts/' + postId + '/approve', 'nora', 'POST', { decision: 'approve' });
  assert.equal(wrongReviewer.status, 403);
  const reviewerState = await request('/api/state', 'jules');
  assert.equal(reviewerState.data.pending.some(post => post.id === postId), true);
  const approval = await request('/api/posts/' + postId + '/approve', 'jules', 'POST', { decision: 'approve' });
  assert.equal(approval.status, 200);
  assert.equal(approval.data.post.status, 'published');
  const visible = await request('/api/state', 'lena');
  assert.equal(visible.data.posts.some(post => post.id === postId), true);
  const excluded = await request('/api/state', 'ines');
  assert.equal(excluded.data.posts.some(post => post.id === postId), false);
});

test('published change supports comments, reactions, questions, meeting requests and preferences', async () => {
  const comment = await request('/api/posts/change-102/comments', 'ada', 'POST', { text: 'Ich möchte den Pilot mitgestalten.' });
  assert.equal(comment.status, 201);
  const reaction = await request('/api/posts/change-102/reactions', 'lena', 'POST', { emoji: '✨' });
  assert.equal(reaction.status, 200);
  assert.equal(reaction.data.reactions['✨'].includes('lena'), true);
  const question = await request('/api/posts/change-102/faq', 'ada', 'POST', { question: 'Welche Teams starten zuerst?' });
  assert.equal(question.status, 201);
  const meeting = await request('/api/posts/change-102/meetings', 'ada', 'POST', { note: 'Bitte erklärt die Pilotrollen.' });
  assert.equal(meeting.status, 201);
  const preferences = await request('/api/preferences', 'ada', 'POST', { language: 'en', digest: false });
  assert.equal(preferences.status, 200);
  assert.equal(preferences.data.user.language, 'en');
  assert.equal(preferences.data.user.digest, false);
});

test('invalid submissions and unauthorized actions return useful status codes', async () => {
  const missing = await request('/api/posts', 'lena', 'POST', { titleDe: 'Zu wenig Information' });
  assert.equal(missing.status, 400);
  const reaction = await request('/api/posts/change-102/reactions', 'lena', 'POST', { emoji: '🔥' });
  assert.equal(reaction.status, 400);
  const inaccessible = await request('/api/posts/change-101/comments', 'ada', 'POST', { text: 'Should not be visible.' });
  assert.equal(inaccessible.status, 404);
});
