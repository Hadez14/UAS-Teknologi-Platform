-- Skema Database Mahasiswa (PostgreSQL / SQLite Compatible)
CREATE TABLE IF NOT EXISTS mahasiswa (
    id SERIAL PRIMARY KEY,
    nim VARCHAR(20) UNIQUE NOT NULL,
    nama VARCHAR(150) NOT NULL,
    program_studi VARCHAR(100) NOT NULL,
    angkatan INTEGER NOT NULL,
    ipk NUMERIC(3, 2) DEFAULT 0.00,
    status VARCHAR(20) DEFAULT 'Aktif', -- 'Aktif', 'Cuti', 'Lulus'
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
