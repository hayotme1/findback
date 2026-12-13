// Asosiy sozlamalar
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

// Saqlanadigan ma'lumotlar (baza, rasmlar, maxfiy kalit) uchun papka.
// Hostingda doimiy disk (volume) shu papkaga ulanadi. Railway volume ulanganda
// RAILWAY_VOLUME_MOUNT_PATH ni o'zi beradi; boshqa hostinglarda DATA_DIR ni bering.
const DATA_DIR = process.env.DATA_DIR || process.env.RAILWAY_VOLUME_MOUNT_PATH || path.join(__dirname, 'data');
const UPLOAD_DIR = process.env.DATA_DIR || process.env.RAILWAY_VOLUME_MOUNT_PATH
  ? path.join(DATA_DIR, 'uploads')
  : path.join(__dirname, 'uploads');
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

// Tokenlarni imzolash uchun maxfiy kalit. JWT_SECRET berilmagan bo'lsa,
// birinchi ishga tushishda tasodifiy kalit yaratilib DATA_DIR/jwt-secret fayliga
// saqlanadi (bu fayl gitga kirmaydi), shuning uchun kodni ko'rgan odam uni bilmaydi.
function loadSecret() {
  if (process.env.JWT_SECRET) return process.env.JWT_SECRET;
  const file = path.join(DATA_DIR, 'jwt-secret');
  try {
    return fs.readFileSync(file, 'utf8').trim();
  } catch {
    const secret = crypto.randomBytes(48).toString('hex');
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, secret, { mode: 0o600 });
    return secret;
  }
}
const JWT_SECRET = loadSecret();

module.exports = {
  DATA_DIR,
  UPLOAD_DIR,
  PORT: Number(process.env.PORT) || 3000,
  JWT_SECRET,
  JWT_EXPIRES_IN: '7d',
  CATEGORIES: ['electronics', 'documents', 'keys', 'bags', 'clothing', 'accessories', 'books', 'other'],
  MAX_IMAGE_SIZE: 5 * 1024 * 1024, // 5 MB
  // Shu email bilan ro'yxatdan o'tgan foydalanuvchi avtomatik admin bo'ladi
  ADMIN_EMAIL: (process.env.ADMIN_EMAIL || '').trim().toLowerCase(),
};
