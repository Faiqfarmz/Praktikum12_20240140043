import { useState } from "react";

export default function App() {
  const [isLogin, setIsLogin] = useState(false);
  const [page, setPage] = useState("home");
  const [selectedBrand, setSelectedBrand] = useState("all");

  // State Modal
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [selectedMotor, setSelectedMotor] = useState(null); // Untuk modal keterangan
  const [showAddModal, setShowAddModal] = useState(false); // Untuk modal tambah motor

  // State untuk form tambah motor
  const [newMotor, setNewMotor] = useState({
    name: "",
    brand: "Honda",
    year: "",
    price: "",
    image: "",
    desc: ""
  });

  // State Data Motor
  const [motors, setMotors] = useState([
    {
      id: 1,
      name: "Honda CBR150R",
      brand: "Honda",
      year: 2022,
      price: "Rp 29.000.000",
      image: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?q=80&w=1200&auto=format&fit=crop",
      desc: "Motor masih mulus banget, mesin sehat dan terawat. Surat-surat lengkap sampai faktur, pajak panjang. Siap diajak nongkrong atau riding santai di akhir pekan.",
    },
    {
      id: 2,
      name: "Yamaha R15",
      brand: "Yamaha",
      year: 2021,
      price: "Rp 31.500.000",
      image: "https://images.unsplash.com/photo-1517846693594-1567da72af75?q=80&w=1200&auto=format&fit=crop",
      desc: "Kondisi sangat prima, body full original tanpa cacat. Servis selalu rutin di bengkel resmi. Posisi riding nyaman untuk harian.",
    },
    {
      id: 3,
      name: "Kawasaki Ninja 250",
      brand: "Kawasaki",
      year: 2020,
      price: "Rp 42.000.000",
      image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop",
      desc: "Siap jadi pusat perhatian! Suara knalpot gahar, tarikan masih sangat responsif. KM rendah dan motor jarang dipakai jauh, simpanan garasi.",
    },
    {
      id: 4,
      name: "Ducati Monster",
      brand: "Ducati",
      year: 2019,
      price: "Rp 185.000.000",
      image: "https://images.unsplash.com/photo-1529429617124-aee711a5ac1c?q=80&w=1200&auto=format&fit=crop",
      desc: "Kasta tertinggi buat pecinta motor premium. Performa buas, desain naked bike legendaris, kelistrikan normal, dan siap gas. Barang langka!",
    },
  ]);

  const filteredMotors = selectedBrand === "all" ? motors : motors.filter(m => m.brand === selectedBrand);

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setIsLogin(true);
    setShowLoginModal(false);
  };

  const navigateToCatalog = () => {
    if (!isLogin) {
      setShowLoginModal(true);
      return;
    }
    setPage("catalog");
  };

  const handleAddMotorSubmit = (e) => {
    e.preventDefault();
    const newId = motors.length > 0 ? Math.max(...motors.map(m => m.id)) + 1 : 1;

    // Format harga agar selalu diawali dengan "Rp"
    const formattedPrice = newMotor.price.toLowerCase().startsWith("rp")
      ? newMotor.price
      : `Rp ${newMotor.price}`;

    setMotors([
      ...motors,
      {
        id: newId,
        name: newMotor.name,
        brand: newMotor.brand,
        year: newMotor.year,
        price: formattedPrice,
        image: newMotor.image,
        desc: newMotor.desc,
      }
    ]);
    setShowAddModal(false);
    setNewMotor({ name: "", brand: "Honda", year: "", price: "", image: "", desc: "" });
    alert("Motor berhasil ditambahkan ke katalog!");
  };

  const handleDelete = (id) => {
    if (confirm("Apakah Anda yakin ingin menghapus data motor ini?")) {
      setMotors(motors.filter(m => m.id !== id));
    }
  };

  const handleUpdate = () => {
    alert("Fitur update sedang dalam pengembangan (Simulasi Admin).");
  };

  return (
    <div className="min-h-screen bg-slate-900 font-sans text-slate-100 selection:bg-rose-500 selection:text-white overflow-x-hidden">

      {/* --- MODAL LOGIN --- */}
      {showLoginModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="bg-slate-800 p-8 rounded-2xl shadow-2xl w-full max-w-md border border-slate-700/50">
            <h2 className="text-3xl font-bold mb-2 text-white">Masuk Akun</h2>
            <p className="text-slate-400 mb-6 font-light">Silakan login untuk melihat koleksi motor kami.</p>
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Username / Email</label>
                <input type="text" required className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none text-white transition" placeholder="Masukkan username" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Password</label>
                <input type="password" required className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none text-white transition" placeholder="••••••••" />
              </div>
              <button type="submit" className="w-full bg-rose-600 hover:bg-rose-500 text-white font-semibold py-3 rounded-xl transition duration-300 shadow-lg shadow-rose-600/30 mt-4">
                Masuk Sekarang
              </button>
              <button type="button" onClick={() => setShowLoginModal(false)} className="w-full text-slate-400 hover:text-white py-2 mt-2 transition">
                Batal
              </button>
            </form>
          </div>
        </div>
      )}

      {/* --- MODAL TAMBAH MOTOR --- */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-slate-800 p-8 rounded-2xl shadow-2xl w-full max-w-lg border border-slate-700/50 my-8 max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold mb-2 text-white flex items-center gap-2">
              <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
              Tambah Motor Baru
            </h2>
            <p className="text-slate-400 mb-6 font-light">Masukkan data motor bekas yang akan dijual (Khusus Admin).</p>

            <form onSubmit={handleAddMotorSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Nama Motor</label>
                <input type="text" required value={newMotor.name} onChange={(e) => setNewMotor({ ...newMotor, name: e.target.value })} className="w-full px-4 py-2.5 bg-slate-900 border border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none text-white transition" placeholder="Contoh: Honda Vario 150" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Merek</label>
                  <select value={newMotor.brand} onChange={(e) => setNewMotor({ ...newMotor, brand: e.target.value })} className="w-full px-4 py-2.5 bg-slate-900 border border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none text-white transition cursor-pointer">
                    <option value="Honda">Honda</option>
                    <option value="Yamaha">Yamaha</option>
                    <option value="Kawasaki">Kawasaki</option>
                    <option value="Ducati">Ducati</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Tahun</label>
                  <input type="number" required value={newMotor.year} onChange={(e) => setNewMotor({ ...newMotor, year: e.target.value })} className="w-full px-4 py-2.5 bg-slate-900 border border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none text-white transition" placeholder="Contoh: 2021" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Harga</label>
                <input type="text" required value={newMotor.price} onChange={(e) => setNewMotor({ ...newMotor, price: e.target.value })} className="w-full px-4 py-2.5 bg-slate-900 border border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none text-white transition" placeholder="Contoh: 20.000.000" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Link Gambar (URL)</label>
                <input type="url" required value={newMotor.image} onChange={(e) => setNewMotor({ ...newMotor, image: e.target.value })} className="w-full px-4 py-2.5 bg-slate-900 border border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none text-white transition" placeholder="https://contoh-gambar.com/motor.jpg" />
                <p className="text-xs text-slate-500 mt-1">*Pastikan link gambar valid berakhiran .jpg, .png, dll</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Keterangan / Deskripsi</label>
                <textarea required rows="3" value={newMotor.desc} onChange={(e) => setNewMotor({ ...newMotor, desc: e.target.value })} className="w-full px-4 py-2.5 bg-slate-900 border border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none text-white transition resize-none" placeholder="Deskripsi kondisi motor..."></textarea>
              </div>

              <div className="flex gap-3 pt-2">
                <button type="submit" className="flex-[1.5] bg-blue-600 hover:bg-blue-500 text-white font-semibold py-3 rounded-xl transition duration-300 shadow-lg shadow-blue-600/30">
                  Simpan Motor
                </button>
                <button type="button" onClick={() => setShowAddModal(false)} className="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-semibold py-3 rounded-xl transition">
                  Batal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --- MODAL KETERANGAN (DETAIL MOTOR) --- */}
      {selectedMotor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="bg-slate-800 rounded-2xl shadow-2xl w-full max-w-lg border border-slate-700/50 overflow-hidden flex flex-col max-h-[90vh]">
            <img src={selectedMotor.image} alt={selectedMotor.name} className="w-full h-56 object-cover" />
            <div className="p-6 overflow-y-auto">
              <div className="flex justify-between items-start mb-2">
                <h2 className="text-2xl font-bold text-white">{selectedMotor.name}</h2>
                <span className="bg-rose-500/20 text-rose-400 px-3 py-1 rounded-full text-sm font-medium border border-rose-500/20">{selectedMotor.year}</span>
              </div>
              <p className="text-xl font-bold text-rose-500 mb-5">{selectedMotor.price}</p>

              <h3 className="text-sm font-semibold text-slate-300 mb-2 uppercase tracking-wider">Keterangan:</h3>
              <p className="text-slate-300 leading-relaxed mb-8 font-light">{selectedMotor.desc}</p>

              <div className="flex gap-3 mt-auto">
                <a href={`https://wa.me/6282217173533?text=Halo admin, apakah motor ${selectedMotor.name} masih ada? Saya tertarik melihatnya.`} target="_blank" rel="noreferrer" className="flex-1 bg-green-600 hover:bg-green-500 text-white text-center font-semibold py-3 rounded-xl transition shadow-lg shadow-green-600/30">
                  Kirim Pesan WA
                </a>
                <button onClick={() => setSelectedMotor(null)} className="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-semibold py-3 rounded-xl transition">
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- HALAMAN UTAMA (HOME) --- */}
      {page === "home" ? (
        <div className="flex flex-col min-h-screen">
          <section className="flex-grow flex flex-col items-center justify-center relative px-6 text-center pt-20 pb-20">
            {/* Ornamen Background */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-rose-600/20 rounded-full blur-3xl -z-10 mix-blend-screen"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl -z-10 mix-blend-screen"></div>

            <span className="text-rose-500 font-semibold tracking-wider uppercase mb-4 text-sm md:text-base drop-shadow-md">Koleksi Kendaraan Pilihan</span>
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-slate-400 tracking-tight leading-tight">
              Selamat Datang di <br className="hidden md:block" /> Jual Beli Motor
            </h1>

            <p className="max-w-2xl text-lg md:text-xl text-slate-300 leading-relaxed mb-10 font-light">
              Temukan berbagai pilihan motor bekas berkualitas dengan kondisi prima. Kami hadir memberikan solusi pencarian kendaraan impian Anda dengan harga yang masuk akal dan pelayanan yang jujur.
            </p>

            <div className="flex flex-wrap justify-center gap-5">
              {!isLogin ? (
                <button onClick={() => setShowLoginModal(true)} className="bg-rose-600 hover:bg-rose-500 px-8 py-4 rounded-full font-semibold transition duration-300 shadow-lg shadow-rose-600/30 text-white flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"></path></svg>
                  Login Member
                </button>
              ) : (
                <div className="px-8 py-4 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-semibold flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  Anda sudah Login
                </div>
              )}

              <button onClick={navigateToCatalog} className="bg-white text-slate-900 hover:bg-slate-200 px-8 py-4 rounded-full font-bold transition duration-300 shadow-xl flex items-center gap-2">
                Lihat & Cari Motor
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
              </button>
            </div>
          </section>

          <footer className="bg-slate-950/80 backdrop-blur-md border-t border-slate-800 py-12 px-6 relative z-10">
            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
              <div>
                <h2 className="text-2xl font-bold mb-4 text-white flex items-center gap-2">
                  <span className="w-8 h-1 bg-rose-500 rounded-full"></span>
                  Tentang Kami
                </h2>
                <p className="text-slate-400 leading-relaxed font-light">
                  Komitmen kami adalah membantu Anda menemukan motor bekas idaman yang siap melibas jalanan. Setiap unit telah melewati proses inspeksi cermat demi menjamin kenyamanan dan keamanan Anda saat berkendara.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4 text-white flex items-center gap-2">
                  <span className="w-8 h-1 bg-rose-500 rounded-full"></span>
                  Hubungi Kami
                </h2>
                <div className="space-y-4 text-slate-400 font-light">
                  <a href="https://www.instagram.com/faiqfarmz_/" target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-white transition group w-fit">
                    <div className="bg-slate-800 p-2 rounded-lg group-hover:bg-rose-500/20 group-hover:text-rose-400 transition">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.7-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /></svg>
                    </div>
                    <span>@faiqfarmz_</span>
                  </a>

                  <div className="flex items-center gap-3">
                    <div className="bg-slate-800 p-2 rounded-lg">
                      <svg className="w-5 h-5 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                    </div>
                    <span>Contact Person: <span className="text-white font-medium">082217173533</span></span>
                  </div>
                </div>
              </div>
            </div>
          </footer>
        </div>
      ) : (
        /* --- HALAMAN KEDUA (KATALOG) --- */
        <div className="min-h-screen bg-slate-900 px-6 py-12 relative">
          <div className="max-w-7xl mx-auto relative z-10">
            {/* Header Area Halaman 2 */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6 bg-slate-800/50 p-6 rounded-2xl border border-slate-700/50 backdrop-blur-sm">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
                  Daftar Motor Bekas
                </h1>
                <p className="text-slate-400 font-light">Pilih motor impianmu dari koleksi terbaik kami.</p>
              </div>

              <div className="flex flex-wrap items-center gap-4 w-full md:w-auto">
                {/* Tombol Tambah Motor (Admin) */}
                <button onClick={() => setShowAddModal(true)} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl transition font-medium shadow-lg shadow-blue-600/20">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
                  Tambah Motor
                </button>

                {/* Tombol Home */}
                <button onClick={() => setPage("home")} className="flex items-center gap-2 bg-slate-700 hover:bg-slate-600 text-white px-5 py-2.5 rounded-xl transition font-medium border border-slate-600">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                  Home
                </button>

                {/* Filter Merek */}
                <div className="relative flex-grow md:flex-grow-0">
                  <select value={selectedBrand} onChange={(e) => setSelectedBrand(e.target.value)} className="w-full md:w-auto appearance-none bg-slate-900 border border-slate-600 text-white px-5 py-2.5 pr-10 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none cursor-pointer">
                    <option value="all">Semua Merek</option>
                    <option value="Honda">Honda</option>
                    <option value="Yamaha">Yamaha</option>
                    <option value="Kawasaki">Kawasaki</option>
                    <option value="Ducati">Ducati</option>
                  </select>
                  <svg className="w-5 h-5 absolute right-3 top-3 text-slate-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </div>
              </div>
            </div>

            {/* List Motor */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredMotors.length > 0 ? (
                filteredMotors.map((motor) => (
                  <div key={motor.id} className="bg-slate-800 rounded-2xl overflow-hidden shadow-xl border border-slate-700 hover:border-slate-500 hover:-translate-y-1 transition duration-300 group flex flex-col">
                    <div className="relative h-56 overflow-hidden">
                      <img src={motor.image} alt={motor.name} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                      <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold text-white border border-white/10">
                        {motor.brand}
                      </div>
                      <div className="absolute top-3 right-3 bg-rose-500/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-white shadow-lg">
                        {motor.year}
                      </div>
                    </div>

                    <div className="p-5 flex-grow flex flex-col">
                      <h2 className="text-xl font-bold text-white mb-1">{motor.name}</h2>
                      <p className="text-rose-400 text-xl font-extrabold mb-5">{motor.price}</p>

                      <div className="mt-auto space-y-3">
                        {/* Tombol Keterangan & Pesan */}
                        <div className="flex gap-2">
                          <button onClick={() => setSelectedMotor(motor)} className="flex-[0.8] bg-slate-700 hover:bg-slate-600 text-white text-sm font-semibold py-2.5 rounded-xl transition border border-slate-600">
                            Keterangan
                          </button>

                          <a href={`https://wa.me/6282217173533?text=Halo admin, apakah motor ${motor.name} masih ada? Saya tertarik 😄`} target="_blank" rel="noreferrer" className="flex-[1.2] bg-green-600 hover:bg-green-500 text-white text-sm font-semibold py-2.5 rounded-xl transition text-center shadow-lg shadow-green-600/20 flex items-center justify-center gap-1.5">
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                            Pesan
                          </a>
                        </div>

                        <div className="w-full h-px bg-slate-700/50 my-3"></div>

                        {/* Tombol Admin (Update & Hapus) */}
                        <div className="flex gap-2">
                          <button onClick={handleUpdate} className="flex-1 bg-slate-800/80 hover:bg-slate-700 text-blue-400 text-xs font-semibold py-2 rounded-lg transition border border-blue-900/30">
                            Update (Admin)
                          </button>
                          <button onClick={() => handleDelete(motor.id)} className="flex-1 bg-slate-800/80 hover:bg-slate-700 text-rose-400 text-xs font-semibold py-2 rounded-lg transition border border-rose-900/30">
                            Hapus (Admin)
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-full py-16 text-center bg-slate-800/30 rounded-2xl border border-slate-700 border-dashed">
                  <svg className="w-16 h-16 text-slate-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
                  <h3 className="text-xl font-medium text-slate-300">Motor tidak ditemukan</h3>
                  <p className="text-slate-500 mt-2">Coba pilih merek lain untuk melihat koleksi kami.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}