import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { kandidatData } from '../data/students';

function Dashboard() {
  const navigate = useNavigate();
  
  // Ambil data user yang sedang login
  const user = JSON.parse(localStorage.getItem('userData')) || { nama: 'Siswa', kelas: '-' };
  
  // State untuk alur pemilihan
  const [pilihan, setPilihan] = useState(null);
  const [voted, setVoted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  
  // Ambil hasil voting global langsung dari localStorage (Lazy Initial State - Bebas Error Render)
  const [results, setResults] = useState(() => {
    return JSON.parse(localStorage.getItem('globalVotes')) || { 1: 0, 2: 0 };
  });

  const handleVote = () => {
    if (!pilihan) return;
    setSubmitting(true);

    // Simulasi pengiriman suara aman (loading 2 detik)
    setTimeout(() => {
      // 1. Ambil data voting terbaru, tambahkan angka suara, lalu simpan kembali
      const currentVotes = JSON.parse(localStorage.getItem('globalVotes')) || { 1: 0, 2: 0 };
      currentVotes[pilihan] += 1;
      localStorage.setItem('globalVotes', JSON.stringify(currentVotes));
      setResults(currentVotes);

      // 2. Kunci NISN user ke dalam daftar blacklist "Sudah Memilih" global
      const votedList = JSON.parse(localStorage.getItem('globalVotedList')) || [];
      votedList.push(user.nisn);
      localStorage.setItem('globalVotedList', JSON.stringify(votedList));

      setSubmitting(false);
      setVoted(true);
    }, 2000);
  };

  const handleLogout = () => {
    // Hapus sesi login user (token & data user), tapi biarkan data voting global tetap tersimpan
    localStorage.removeItem('userToken');
    localStorage.removeItem('userData');
    navigate('/login');
  };

  // Kalkulasi Hasil Suara & Pemenang
  const totalSuara = results[1] + results[2];
  
  let pemenang = "Seri / Belum Ada Suara";
  if (results[1] > results[2]) {
    pemenang = kandidatData[0].nama;
  } else if (results[2] > results[1]) {
    pemenang = kandidatData[1].nama;
  }

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans">
      {/* Navbar Atas */}
      <nav className="bg-slate-800 border-b border-slate-700 px-6 py-4 flex justify-between items-center shadow-md">
        <div>
          <h1 className="text-xl font-bold text-indigo-400 tracking-wide">E-VOTING LUXURY</h1>
          <p className="text-xs text-slate-400">
            {user.nama} — <span className="text-indigo-300 font-medium">{user.kelas}</span>
          </p>
        </div>
        <button 
          onClick={handleLogout} 
          className="px-4 py-2 bg-slate-700/50 text-rose-400 border border-rose-500/30 rounded-xl text-sm font-medium hover:bg-rose-600 hover:text-white transition duration-200"
        >
          Keluar
        </button>
      </nav>

      {/* Konten Utama */}
      <main className="max-w-5xl mx-auto px-4 py-12">
        {voted ? (
          /* TAMPILAN 1: Halaman Hasil Setelah Mencoblos */
          <div className="max-w-2xl mx-auto bg-slate-800 p-8 rounded-[2.5rem] border border-indigo-500/30 text-center shadow-2xl space-y-8">
            <div>
              <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl font-bold">✓</div>
              <h2 className="text-3xl font-black text-white">SUARA BERHASIL DIKUNCI!</h2>
              <p className="text-slate-400 text-sm mt-2">Terima kasih telah berpartisipasi dalam e-voting OSIS tahun ini.</p>
            </div>

            <hr className="border-slate-700" />

            {/* Bar Persentase Hasil Real-time */}
            <div className="space-y-6 text-left">
              <h3 className="text-xs font-bold text-slate-400 tracking-widest uppercase text-center">Hasil Perolehan Suara Terkini</h3>
              {kandidatData.map((k) => {
                const persentase = totalSuara > 0 ? Math.round((results[k.id] / totalSuara) * 100) : 0;
                return (
                  <div key={k.id} className="bg-slate-900/50 p-4 rounded-2xl border border-slate-700/50">
                    <div className="flex justify-between items-center mb-2 font-bold text-sm">
                      <span className="text-slate-200">PASLON 0{k.id} — {k.nama}</span>
                      <span className={k.id === 1 ? 'text-indigo-400' : 'text-emerald-400'}>{results[k.id]} Suara ({persentase}%)</span>
                    </div>
                    <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-1000 rounded-full ${k.id === 1 ? 'bg-indigo-500' : 'bg-emerald-500'}`} 
                        style={{ width: `${persentase}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Pengumuman Pemenang Sementara */}
            <div className="p-6 bg-indigo-600/10 border border-indigo-500/20 rounded-2xl">
              <p className="text-slate-400 uppercase tracking-widest text-xs font-bold">Unggul Sementara</p>
              <h4 className="text-2xl font-black text-indigo-400 mt-1">🏆 {pemenang}</h4>
            </div>
            
            <button 
              onClick={handleLogout} 
              className="w-full py-3.5 bg-slate-700 hover:bg-slate-600 font-semibold rounded-xl transition duration-200"
            >
              Selesai & Keluar Sesi
            </button>
          </div>
        ) : (
          /* TAMPILAN 2: Bilik Suara (Kartu Pemilihan Paslon) */
          <div>
            <div className="text-center mb-12">
              <span className="text-xs font-bold px-4 py-1.5 bg-indigo-500/10 text-indigo-400 rounded-full border border-indigo-500/20 uppercase tracking-widest">Bilik Suara Digital</span>
              <h2 className="text-4xl font-black mt-3 tracking-tight">PRESIDENTIAL ELECTION</h2>
              <p className="text-slate-400 mt-1 text-sm">Gunakan hak suara Anda secara bijak demi kemajuan sekolah</p>
            </div>

            {/* Grid Paslon */}
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {kandidatData.map((kandidat) => (
                <div 
                  key={kandidat.id}
                  onClick={() => !submitting && setPilihan(kandidat.id)}
                  className={`relative p-1 rounded-[2.5rem] cursor-pointer transition-all duration-300 transform ${
                    pilihan === kandidat.id 
                      ? 'scale-[1.02] bg-gradient-to-br from-indigo-500 to-purple-600 shadow-2xl shadow-indigo-500/20' 
                      : 'bg-slate-800 hover:scale-[1.01]'
                  }`}
                >
                  <div className="bg-slate-800 rounded-[2.4rem] overflow-hidden p-6 h-full border border-slate-700/60 flex flex-col justify-between">
                    <div>
                      {/* Foto Paslon */}
                      <img 
                        src={kandidat.foto} 
                        className="w-full h-64 object-cover rounded-3xl mb-5 border border-slate-700/50 shadow-inner" 
                        alt={kandidat.nama}
                      />
                      <span className="inline-block px-3.5 py-1 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold rounded-full mb-3">PASLON 0{kandidat.id}</span>
                      <h3 className="text-2xl font-extrabold text-white mb-2">{kandidat.nama}</h3>
                      <p className="text-slate-400 text-xs leading-relaxed">
                        <span className="font-semibold text-slate-300">Visi: </span>{kandidat.visi}
                      </p>
                    </div>
                    
                    {/* Checkbox Indikator Buatan */}
                    <div className="flex justify-end mt-6">
                      <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all ${
                        pilihan === kandidat.id ? 'bg-indigo-500 border-indigo-400 text-white' : 'border-slate-600 bg-slate-900'
                      }`}>
                        {pilihan === kandidat.id && <span className="font-bold text-sm">✓</span>}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Tombol Submit Vote */}
            <div className="text-center">
              <button
                onClick={handleVote}
                disabled={!pilihan || submitting}
                className="px-12 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-base rounded-2xl shadow-[0_10px_30px_rgba(79,70,229,0.3)] transition-all disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center mx-auto"
              >
                {submitting ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white mr-3" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    MENYINKRONKAN SUARA...
                  </>
                ) : 'KUNCI & KIRIM PILIHAN SAYA'}
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default Dashboard;