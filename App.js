import { useState } from "react";

// Komponen 2: Card (pakai Props)
function Card({ judul, deskripsi }) {
  return (
    <div style={{ border: "1px solid #ccc", borderRadius: "8px", padding: "16px", marginBottom: "12px" }}>
      <h3 style={{ margin: "0 0 8px" }}>{judul}</h3>
      <p style={{ margin: 0, color: "#555" }}>{deskripsi}</p>
    </div>
  );
}

// Komponen 3: Counter (pakai useState)
function Counter({ onCount }) {
  const [count, setCount] = useState(0);

  function tambah() {
    setCount(count + 1);
    onCount(count + 1);
  }

  function kurang() {
    setCount(count - 1);
    onCount(count - 1);
  }

  return (
    <div style={{ marginBottom: "20px" }}>
      <p>Hitungan: <strong>{count}</strong></p>
      <button onClick={kurang} style={{ marginRight: "8px" }}>-1</button>
      <button onClick={tambah}>+1</button>
    </div>
  );
}

// Komponen 1: ToggleButton
function ToggleButton() {
  const [aktif, setAktif] = useState(false);
  return (
    <button onClick={() => setAktif(!aktif)} style={{ marginBottom: "20px", padding: "8px 16px" }}>
      {aktif ? "Sudah Diklik!" : "Klik Saya"}
    </button>
  );
}

// Root App — semua komponen saling berinteraksi
export default function App() {
  const [pesan, setPesan] = useState("Belum ada aksi.");

  return (
    <div style={{ maxWidth: "400px", margin: "40px auto", fontFamily: "sans-serif" }}>
      <h2>React Demo</h2>

      {/* 1. Button yang berubah teks */}
      <ToggleButton />

      {/* 2. Card dengan Props */}
      <Card judul="Belajar React" deskripsi="Props dipakai untuk kirim data ke komponen." />

      {/* 3. Counter dengan useState + kirim data ke parent */}
      <Counter onCount={(n) => setPesan(`Counter sekarang: ${n}`)} />

      {/* Status dari interaksi */}
      <p style={{ color: "#888" }}>{pesan}</p>
    </div>
  );
}