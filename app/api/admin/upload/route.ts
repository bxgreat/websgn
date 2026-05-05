import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { ApiError, apiHandler } from '@/lib/auth-server';

export const runtime = 'nodejs';

const ALLOWED = new Map<string, string>([
  ['image/jpeg', '.jpg'],
  ['image/png', '.png'],
  ['image/webp', '.webp'],
  ['image/gif', '.gif'],
]);

const MAX_SIZE = 4 * 1024 * 1024; // 4 MB

// Whitelist of upload destinations. Anything outside this map is rejected
// to prevent path-traversal abuse via the form field.
const FOLDERS: Record<string, string> = {
  cover: 'covers',
  blog: 'blog',
};

async function ensureDir(dir: string) {
  await fs.mkdir(dir, { recursive: true });
}

export const POST = apiHandler(async (req: Request) => {
  const formData = await req.formData().catch(() => null);
  if (!formData) throw new ApiError(400, 'Body harus berupa multipart/form-data.');
  const file = formData.get('file');
  if (!(file instanceof Blob)) throw new ApiError(400, 'File tidak ditemukan.');
  if (file.size > MAX_SIZE) throw new ApiError(413, 'Ukuran file maksimum 4 MB.');
  const type = file.type;
  const ext = ALLOWED.get(type);
  if (!ext) throw new ApiError(415, 'Tipe file tidak didukung. Gunakan JPG, PNG, WEBP, atau GIF.');

  const kindRaw = String(formData.get('kind') ?? 'cover');
  const folderName = FOLDERS[kindRaw];
  if (!folderName) throw new ApiError(400, 'Tipe upload tidak dikenal.');

  const targetDir = path.join(process.cwd(), 'public', 'uploads', folderName);
  await ensureDir(targetDir);

  const buffer = Buffer.from(await file.arrayBuffer());
  const name = `${Date.now().toString(36)}-${crypto.randomBytes(6).toString('hex')}${ext}`;
  await fs.writeFile(path.join(targetDir, name), buffer);
  const url = `/uploads/${folderName}/${name}`;
  return NextResponse.json({ url });
});
