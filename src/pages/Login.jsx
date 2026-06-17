import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { studentsData } from '../data/students';

function Login() {
  const [nisn, setNisn] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    
    // 1. Validasi Input Dasar
    if (!nisn || !password) {
      setError('NISN dan Password wajib diisi!');
      return;
    }
    if (!/^\d+$/.test(nisn) || nisn.length !== 10) {
      setError('NISN harus berupa 10 digit angka!');
      return;
    }

    setLoading(true);

    // Simulasi loading jaringan selama 1.5 detik
    setTimeout(() => {
      // 2. Ambil daftar NISN yang sudah memilih dari localStorage global
      const votedList = JSON.parse(localStorage.getItem('globalVotedList')) || [];

      // 3. Cari kecocokan data siswa di database lokal
      const siswaFound = studentsData.find(
        (s) => s.nisn === nisn && s.password === password
      );

      if (!siswaFound) {
        setError('NISN atau Password salah!');
        setLoading(false);
        return;
      }

      // 4. VALIDASI ANTI-DOUBLE VOTE (Cek apakah NISN sudah ada di daftar globalVotedList)
      if (votedList.includes(siswaFound.nisn)) {
        setError('Mohon maaf, Anda sudah menggunakan hak suara sebelumnya! Hak suara hanya berlaku 1 kali.');
        setLoading(false);
        return;
      }

      // 5. Jika lolos semua pengecekan, buat token sesi login
      localStorage.setItem('userToken', `token-${siswaFound.nisn}`);
      localStorage.setItem('userData', JSON.stringify(siswaFound));
      
      setLoading(false);
      navigate('/dashboard');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-slate-800 p-8 rounded-2xl shadow-2xl border border-slate-700">
        <div className="text-center mb-6">
          <h2 className="text-3xl font-extrabold text-indigo-400">E-Voting OSIS</h2>
          <p className="text-slate-400 mt-2 text-sm">Silakan login untuk menggunakan hak suara Anda</p>
        </div>

        {/* Box Pesan Error */}
        {error && (
          <div className="mb-4 p-3 bg-rose-500/10 border border-rose-500/40 text-rose-400 rounded-lg text-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">NISN (10 Digit)</label>
            <input
              type="text"
              value={nisn}
              onChange={(e) => setNisn(e.target.value)}
              disabled={loading}
              className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl focus:outline-none focus:border-indigo-500 text-white transition disabled:opacity-50"
              placeholder="Masukkan NISN Anda"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
              className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl focus:outline-none focus:border-indigo-500 text-white transition disabled:opacity-50"
              placeholder="Masukkan Password Anda"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl shadow-lg shadow-indigo-600/30 transition disabled:opacity-50 flex items-center justify-center"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white mr-2" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Memproses...
              </>
            ) : 'Masuk ke Bilik Suara'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;