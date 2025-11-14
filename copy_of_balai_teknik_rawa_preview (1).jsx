import React, { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Volume2, VolumeX } from "lucide-react";

export default function BalaiTeknikRawa() {
  const { scrollY } = useScroll();
  const yText = useTransform(scrollY, [0, 400], [0, 150]);
  const opacityHero = useTransform(scrollY, [0, 400], [1, 0]);
  const [isPlaying, setIsPlaying] = useState(true);
  const [audio] = useState(() => new Audio("/04-BTR Selalu Siap Sedia.mp3"));

  useEffect(() => {
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
      link.addEventListener('click', e => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      });
    });

    // 🎵 Pemutaran Lagu Otomatis (dengan fallback interaksi pengguna)
    const playAudio = () => {
      audio.play().catch(() => {});
      window.removeEventListener("click", playAudio);
    };

    audio.loop = true;
    audio.play().catch(() => {
      window.addEventListener("click", playAudio);
    });

    return () => {
      audio.pause();
      audio.currentTime = 0;
    };
  }, [audio]);

  const toggleAudio = () => {
    if (isPlaying) {
      audio.pause();
    } else {
      audio.play().catch(() => {});
    }
    setIsPlaying(!isPlaying);
  };

  const sections = {
    Profil: [
      "Visi dan Misi",
      "Sejarah",
      "Tugas dan Fungsi",
      "Struktur Organisasi",
      "Informasi Pegawai",
      "Fasilitas Balai",
    ],
    Layanan: [
      "Advis Teknis",
      "Pengujian Laboratorium",
      "Permohonan Data",
      "E-Perpustakaan",
    ],
    Repository: ["Karya Ilmiah", "Rencana Strategi", "User Manual", "JDIH PU"],
    Informasi: [
      "e-PPID",
      "Whistleblowing System",
      "Pengaduan Masyarakat",
      "Gratifikasi",
      "Survei Kepuasan Pelanggan",
      "Hasil Survei Kepuasan Pelanggan",
    ],
    Publikasi: [
      "Berita Kementerian PU",
      "Berita SDA",
      "Berita Balai Teknik Rawa",
      "Galeri Foto",
      "Galeri Video",
    ],
  };

  return (
    <div className="font-sans overflow-x-hidden text-sans scroll-smooth relative">
      {/* Tombol Kontrol Musik */}
      <motion.button
        onClick={toggleAudio}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 1 }}
        className="fixed bottom-5 right-5 bg-yellow-400 hover:bg-yellow-500 text-blue-900 p-3 rounded-full shadow-xl z-[999]"
        title={isPlaying ? "Matikan Musik" : "Putar Musik"}
      >
        {isPlaying ? <Volume2 size={24} /> : <VolumeX size={24} />}
      </motion.button>

      {/* Navbar */}
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="fixed top-0 left-0 w-full bg-gradient-to-r from-blue-900 to-blue-700 text-white shadow-lg z-50"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/10/Logo_of_the_Ministry_of_Public_Works_of_the_Republic_of_Indonesia.svg/120px-Logo_of_the_Ministry_of_Public_Works_of_the_Republic_of_Indonesia.svg.png"
              alt="Kementerian PU"
              className="h-10 w-auto drop-shadow-lg"
            />
            <div className="flex flex-col leading-tight ml-2">
              <span className="font-bold text-white text-lg tracking-wide">Kementerian Pekerjaan Umum</span>
              <span className="font-semibold text-yellow-300 text-sm">Balai Teknik Rawa</span>
            </div>
          </div>

          <ul className="hidden md:flex space-x-8 text-white font-medium">
            <li>
              <a href="#home" className="hover:text-yellow-300 cursor-pointer select-none transition">Home</a>
            </li>
            {Object.keys(sections).map((menu) => (
              <li key={menu} className="group relative">
                <span className="hover:text-yellow-300 cursor-pointer select-none transition">{menu}</span>
                <ul className="absolute hidden group-hover:block bg-white top-full left-0 text-blue-800 shadow-xl  p-2 rounded-xl w-64">
                  {sections[menu].map((item) => (
                    <li key={item}>
                      <a
                        href={item === "JDIH PU" ? "https://jdih.pu.go.id/" : `#${item.toLowerCase().replace(/ /g, '-')}`} target={item === "JDIH PU" ? "_blank" : undefined} className="block px-4 py-2 hover:bg-blue-100 rounded-md transition"
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section
        id="home"
        className="relative h-[100vh] bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: `url('https://source.unsplash.com/1920x1080/?wetlands,river,drone')` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-blue-900/80" />

        <motion.div style={{ y: yText, opacity: opacityHero }} className="relative z-10 text-center px-6">
          <motion.h1
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1 }}
            className="text-5xl md:text-7xl font-extrabold text-yellow-300 drop-shadow-2xl leading-tight"
          >
            Balai Teknik Rawa
          </motion.h1>
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-gray-100 mt-6 text-lg md:text-2xl max-w-3xl mx-auto"
          >
            Pusat keunggulan teknologi dan inovasi pengelolaan rawa untuk mendukung pembangunan sumber daya air berkelanjutan.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mt-10"
          >
            <Button className="bg-yellow-400 hover:bg-yellow-500 text-blue-900 font-bold px-8 py-3 rounded-full text-lg shadow-lg">
              Jelajahi Layanan
            </Button>
          </motion.div>
        </motion.div>

        <div className="absolute bottom-10 flex justify-center w-full animate-bounce text-white text-sm tracking-wide">
          Gulir ke bawah ↓
        </div>
      </section>

      {/* Content Sections */}
      {Object.entries(sections).map(([category, items], i) => (
        <section key={category} className={`py-24 ${i % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}>
          <div className="max-w-7xl mx-auto px-6">
            <motion.h3
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-4xl font-extrabold text-blue-800 mb-16 text-center tracking-tight"
            >
              {category}
            </motion.h3>

            <div className="grid md:grid-cols-3 gap-8">
              {items.map((item, j) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: j * 0.1 }}
                  viewport={{ once: true }}
                  className="p-6 bg-white border border-blue-100 rounded-3xl shadow-lg hover:shadow-2xl transition-transform hover:-translate-y-2"
                >
                  <h4 className="text-2xl font-semibold text-blue-700 mb-3">{item}</h4>
                  <p className="text-gray-700 leading-relaxed text-sm">
                    Bagian <strong>{item}</strong> dari {category} Balai Teknik Rawa ini menampilkan informasi terkait layanan, kebijakan, dan inovasi pengelolaan sumber daya rawa secara berkelanjutan.
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Footer */}
      <footer className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-14">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10 px-8">
          <div>
            <h4 className="font-bold text-2xl mb-3 text-yellow-300">Balai Teknik Rawa</h4>
            <p className="text-sm leading-relaxed text-blue-100">
              Kementerian Pekerjaan Umum Republik Indonesia.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-3 text-yellow-300">Kontak Kami</h4>
            <p className="text-sm mb-2">📍 Jl. Gatot Subroto No. 6, Kebun Bunga, Banjarmasin Timur, Kalimantan Selatan</p>
            <p className="text-sm">📞 (0511) 3256623</p>
            <p className="text-sm">✉️ baltekrawa@pu.go.id</p>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-3 text-yellow-300">Peta Lokasi</h4>
            <iframe
              title="Google Maps Balai Teknik Rawa"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3984.4738567753627!2d114.60879957478782!3d-3.318441696674902!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2de423b4f1acb7d9%3A0xbef89d8e2f56f511!2sBalai%20Teknik%20Rawa!5e0!3m2!1sen!2sid!4v1698654100000!5m2!1sen!2sid"
              width="100%"
              height="200"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>

        <div className="border-t border-white/20 mt-10 pt-4 text-center text-sm text-blue-100">
          © 2025 Balai Teknik Rawa - Kementerian Pekerjaan Umum Republik Indonesia
        </div>
      </footer>
    </div>
  );
}
