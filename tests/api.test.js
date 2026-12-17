// FindBack API testlari: node --test tests/
// Server vaqtinchalik papkada (alohida baza bilan) ishga tushiriladi.
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const PORT = 3900 + Math.floor(Math.random() * 90);
const URL = `http://localhost:${PORT}`;
const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'findback-test-'));
let server;

async function call(method, p, { token, body, form } = {}) {
  const headers = {};
  if (token) headers.Authorization = `Bearer ${token}`;
  let payload = form;
  if (body) { headers['Content-Type'] = 'application/json'; payload = JSON.stringify(body); }
  const res = await fetch(URL + p, { method, headers, body: payload });
  return { status: res.status, data: await res.json().catch(() => ({})) };
}

const today = new Date().toISOString().slice(0, 10);
const itemBody = (over = {}) => ({ type: 'lost', title: 'Qora hamyon', description: 'Charm hamyon',
  category: 'accessories', location: '3-bino koridori', event_date: today, ...over });

before(async () => {
  server = spawn(process.execPath, ['--disable-warning=ExperimentalWarning', 'server.js'], {
    cwd: path.join(__dirname, '..'),
    env: { ...process.env, PORT: String(PORT), DATA_DIR: dataDir, ADMIN_EMAIL: 'admin@test.uz' },
    stdio: 'ignore',
  });
  for (let i = 0; i < 50; i++) {
    try { if ((await fetch(URL + '/api/health')).ok) return; } catch { /* hali ishga tushmagan */ }
    await new Promise(r => setTimeout(r, 100));
  }
  throw new Error('server ishga tushmadi');
});

after(() => {
  server.kill();
  fs.rmSync(dataDir, { recursive: true, force: true });
});

const users = {};

test('T01 health va kategoriyalar', async () => {
  assert.equal((await call('GET', '/api/health')).status, 200);
  const { data } = await call('GET', '/api/categories');
  assert.equal(data.categories.length, 8);
});

test("T02 ro'yxatdan o'tish: to'g'ri ma'lumot", async () => {
  for (const [key, name, email] of [['ali', 'Ali Valiyev', 'ali@test.uz'], ['vali', 'Vali Aliyev', 'vali@test.uz'], ['admin', 'Admin', 'admin@test.uz']]) {
    const r = await call('POST', '/api/auth/register', { body: { full_name: name, email, password: 'secret1' } });
    assert.equal(r.status, 201);
    assert.ok(r.data.token);
    users[key] = { token: r.data.token, ...r.data.user };
  }
  assert.equal(users.admin.role, 'admin');
  assert.equal(users.ali.role, 'user');
});

test("T03 ro'yxatdan o'tish: noto'g'ri ma'lumot rad etiladi", async () => {
  const bad = [
    [{ full_name: 'A', email: 'x@test.uz', password: 'secret1' }, 'invalid_name'],
    [{ full_name: 'Ali', email: 'notemail', password: 'secret1' }, 'invalid_email'],
    [{ full_name: 'Ali', email: 'x@test.uz', password: '123' }, 'weak_password'],
    [{ full_name: 'Ali', email: 'ali@test.uz', password: 'secret1' }, 'email_taken'],
  ];
  for (const [body, error] of bad) assert.equal((await call('POST', '/api/auth/register', { body })).data.error, error);
});

test('T04 kirish: to\'g\'ri va noto\'g\'ri parol', async () => {
  assert.equal((await call('POST', '/api/auth/login', { body: { email: 'ali@test.uz', password: 'secret1' } })).status, 200);
  const r = await call('POST', '/api/auth/login', { body: { email: 'ali@test.uz', password: 'wrong!!' } });
  assert.equal(r.status, 401);
  assert.equal(r.data.error, 'invalid_credentials');
  assert.equal((await call('GET', '/api/auth/me', { token: 'buzilgan.token' })).status, 401);
});

let lostId, foundId;
test("T05 e'lon yaratish (tokensiz mumkin emas)", async () => {
  assert.equal((await call('POST', '/api/items', { body: itemBody() })).status, 401);
  const r = await call('POST', '/api/items', { token: users.ali.token, body: itemBody() });
  assert.equal(r.status, 201);
  lostId = r.data.item.id;
  const f = await call('POST', '/api/items', { token: users.vali.token,
    body: itemBody({ type: 'found', title: 'Hamyon topildi', location: '3-bino, 2-qavat' }) });
  foundId = f.data.item.id;
});

test("T06 e'lon formasi tekshiruvi", async () => {
  const cases = [[{ type: 'x' }, 'invalid_type'], [{ title: 'A' }, 'invalid_title'],
    [{ category: 'cars' }, 'invalid_category'], [{ location: '' }, 'invalid_location'], [{ event_date: '17.12' }, 'invalid_date']];
  for (const [over, error] of cases) {
    assert.equal((await call('POST', '/api/items', { token: users.ali.token, body: itemBody(over) })).data.error, error);
  }
});

test('T07 rasm yuklash: rasm qabul qilinadi, boshqa fayl rad etiladi', async () => {
  const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==', 'base64');
  const form = new FormData();
  for (const [k, v] of Object.entries(itemBody({ title: 'Rasmli e\'lon', description: 'Kalit', category: 'keys' }))) form.append(k, v);
  form.append('image', new Blob([png], { type: 'image/png' }), 'a.png');
  const r = await call('POST', '/api/items', { token: users.ali.token, form });
  assert.equal(r.status, 201);
  assert.ok(r.data.item.image);
  assert.equal((await fetch(`${URL}/uploads/${r.data.item.image}`)).status, 200);

  const bad = new FormData();
  for (const [k, v] of Object.entries(itemBody())) bad.append(k, v);
  bad.append('image', new Blob(['salom'], { type: 'text/plain' }), 'a.txt');
  assert.equal((await call('POST', '/api/items', { token: users.ali.token, form: bad })).status, 400);
});

test('T08 qidiruv va filtrlar', async () => {
  assert.equal((await call('GET', '/api/items?q=hamyon')).data.total, 2);
  assert.equal((await call('GET', '/api/items?type=found')).data.total, 1);
  assert.equal((await call('GET', '/api/items?category=keys')).data.total, 1);
  assert.equal((await call('GET', '/api/items?q=mavjud-emas')).data.total, 0);
});

test("T09 o'xshash e'lonlar", async () => {
  const { data } = await call('GET', `/api/items/${foundId}/similar`);
  assert.ok(data.items.some(i => i.id === lostId));
});

test("T10 faqat egasi tahrirlay va o'chira oladi", async () => {
  assert.equal((await call('PATCH', `/api/items/${lostId}/status`, { token: users.vali.token, body: { status: 'resolved' } })).status, 403);
  assert.equal((await call('DELETE', `/api/items/${lostId}`, { token: users.vali.token })).status, 403);
  assert.equal((await call('PATCH', `/api/items/${lostId}/status`, { token: users.ali.token, body: { status: 'resolved' } })).status, 200);
  assert.equal((await call('GET', '/api/items?status=resolved')).data.total, 1);
});

test('T11 xabarlar (chat)', async () => {
  const r = await call('POST', '/api/messages', { token: users.ali.token,
    body: { item_id: foundId, recipient_id: users.vali.id, body: 'Assalomu alaykum, bu mening hamyonim' } });
  assert.equal(r.status, 201);
  assert.equal((await call('GET', '/api/messages/unread', { token: users.vali.token })).data.unread, 1);
  const t = await call('GET', `/api/messages/thread?item=${foundId}&with=${users.ali.id}`, { token: users.vali.token });
  assert.equal(t.data.messages.length, 1);
  assert.equal((await call('GET', '/api/messages/unread', { token: users.vali.token })).data.unread, 0);
  assert.equal((await call('POST', '/api/messages', { token: users.ali.token,
    body: { item_id: foundId, recipient_id: users.vali.id, body: '   ' } })).status, 400);
});

test('T12 admin panel: faqat admin kira oladi', async () => {
  assert.equal((await call('GET', '/api/admin/stats', { token: users.ali.token })).status, 403);
  const r = await call('GET', '/api/admin/stats', { token: users.admin.token });
  assert.equal(r.status, 200);
  assert.equal(r.data.users, 3);
});

test("T13 XSS: HTML matn sifatida saqlanadi va qaytariladi", async () => {
  const title = '<img src=x onerror=alert(1)>';
  const r = await call('POST', '/api/items', { token: users.ali.token, body: itemBody({ title }) });
  assert.equal(r.data.item.title, title); // frontend escapeHtml() bilan matn qilib chiqaradi
});
