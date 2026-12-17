import http, { IncomingMessage, ServerResponse } from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_FILE = path.join(__dirname, 'data.json');
const PORT = Number(process.env.MAHASISWA_PORT) || 3000;

export interface Mahasiswa {
  id: number;
  nim: string;
  nama: string;
  program_studi: string;
  angkatan: number;
  ipk: number;
  status: 'Aktif' | 'Cuti' | 'Lulus';
  created_at: string;
}

const DEFAULT_DATA: Mahasiswa[] = [
  {
    id: 1,
    nim: '202401001',
    nama: 'Ahmad Fauzan',
    program_studi: 'Teknik Informatika',
    angkatan: 2024,
    ipk: 3.78,
    status: 'Aktif',
    created_at: new Date().toISOString(),
  },
  {
    id: 2,
    nim: '202401002',
    nama: 'Siti Rahmawati',
    program_studi: 'Sistem Informasi',
    angkatan: 2024,
    ipk: 3.85,
    status: 'Aktif',
    created_at: new Date().toISOString(),
  },
  {
    id: 3,
    nim: '202302015',
    nama: 'Budi Santoso',
    program_studi: 'Teknik Komputer',
    angkatan: 2023,
    ipk: 3.42,
    status: 'Cuti',
    created_at: new Date().toISOString(),
  },
  {
    id: 4,
    nim: '202101044',
    nama: 'Dewi Lestari',
    program_studi: 'Teknik Informatika',
    angkatan: 2021,
    ipk: 3.91,
    status: 'Lulus',
    created_at: new Date().toISOString(),
  },
];

function loadData(): Mahasiswa[] {
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(DEFAULT_DATA, null, 2), 'utf8');
    return [...DEFAULT_DATA];
  }
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
}

function saveData(data: Mahasiswa[]) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
}

function sendJson(res: ServerResponse, status: number, payload: unknown) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(payload));
}

function parseBody(req: IncomingMessage): Promise<Record<string, any>> {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => (raw += chunk));
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  const urlObj = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  const pathname = urlObj.pathname;
  const method = req.method || 'GET';

  // Serve UI
  if (method === 'GET' && (pathname === '/' || pathname === '/index.html')) {
    const html = fs.readFileSync(path.join(__dirname, 'public', 'index.html'), 'utf8');
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(html);
    return;
  }

  // GET /api/mahasiswa
  if (method === 'GET' && pathname === '/api/mahasiswa') {
    const list = loadData();
    const q = (urlObj.searchParams.get('q') || '').toLowerCase();
    const status = urlObj.searchParams.get('status') || '';

    const filtered = list.filter((m) => {
      const matchQ =
        !q ||
        m.nim.toLowerCase().includes(q) ||
        m.nama.toLowerCase().includes(q) ||
        m.program_studi.toLowerCase().includes(q);
      const matchStatus = !status || m.status === status;
      return matchQ && matchStatus;
    });

    sendJson(res, 200, { data: filtered });
    return;
  }

  // POST /api/mahasiswa
  if (method === 'POST' && pathname === '/api/mahasiswa') {
    try {
      const body = await parseBody(req);
      const list = loadData();

      if (!body.nim || !body.nama || !body.program_studi) {
        sendJson(res, 400, { error: 'NIM, Nama, dan Program Studi wajib diisi.' });
        return;
      }

      if (list.some((m) => m.nim === String(body.nim).trim())) {
        sendJson(res, 400, { error: 'NIM sudah terdaftar.' });
        return;
      }

      const nextId = list.length > 0 ? Math.max(...list.map((m) => m.id)) + 1 : 1;
      const newMhs: Mahasiswa = {
        id: nextId,
        nim: String(body.nim).trim(),
        nama: String(body.nama).trim(),
        program_studi: String(body.program_studi).trim(),
        angkatan: Number(body.angkatan) || new Date().getFullYear(),
        ipk: Number(body.ipk) || 0,
        status: body.status || 'Aktif',
        created_at: new Date().toISOString(),
      };

      list.unshift(newMhs);
      saveData(list);
      sendJson(res, 201, { message: 'Mahasiswa berhasil ditambahkan', data: newMhs });
    } catch {
      sendJson(res, 400, { error: 'Format data tidak valid' });
    }
    return;
  }

  // PUT /api/mahasiswa/:id
  const putMatch = pathname.match(/^\/api\/mahasiswa\/(\d+)$/);
  if (method === 'PUT' && putMatch) {
    try {
      const id = Number(putMatch[1]);
      const body = await parseBody(req);
      const list = loadData();
      const idx = list.findIndex((m) => m.id === id);

      if (idx === -1) {
        sendJson(res, 404, { error: 'Mahasiswa tidak ditemukan' });
        return;
      }

      list[idx] = {
        ...list[idx],
        nim: body.nim ? String(body.nim).trim() : list[idx].nim,
        nama: body.nama ? String(body.nama).trim() : list[idx].nama,
        program_studi: body.program_studi ? String(body.program_studi).trim() : list[idx].program_studi,
        angkatan: body.angkatan ? Number(body.angkatan) : list[idx].angkatan,
        ipk: body.ipk !== undefined ? Number(body.ipk) : list[idx].ipk,
        status: body.status || list[idx].status,
      };

      saveData(list);
      sendJson(res, 200, { message: 'Data mahasiswa diperbarui', data: list[idx] });
    } catch {
      sendJson(res, 400, { error: 'Format data tidak valid' });
    }
    return;
  }

  // DELETE /api/mahasiswa/:id
  const delMatch = pathname.match(/^\/api\/mahasiswa\/(\d+)$/);
  if (method === 'DELETE' && delMatch) {
    const id = Number(delMatch[1]);
    const list = loadData();
    const filtered = list.filter((m) => m.id !== id);

    if (filtered.length === list.length) {
      sendJson(res, 404, { error: 'Mahasiswa tidak ditemukan' });
      return;
    }

    saveData(filtered);
    sendJson(res, 200, { message: 'Mahasiswa berhasil dihapus' });
    return;
  }

  sendJson(res, 404, { error: 'Endpoint tidak ditemukan' });
});

function getLocalIPs(): string[] {
  const nets = os.networkInterfaces();
  const ips: string[] = [];
  for (const name of Object.keys(nets)) {
    for (const net of nets[name] || []) {
      if (net.family === 'IPv4' && !net.internal) {
        ips.push(net.address);
      }
    }
  }
  return ips;
}

server.listen(PORT, '0.0.0.0', () => {
  console.log(`🎓 Web Database Mahasiswa berjalan!`);
  console.log(`   ➜ Lokal (Laptop ini) : http://localhost:${PORT}`);
  for (const ip of getLocalIPs()) {
    console.log(`   ➜ Jaringan (Wi-Fi/LAN): http://${ip}:${PORT}`);
  }
});
