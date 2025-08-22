import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [fade, setFade] = useState(true);

  const textVariations = [
    'Pernikahan',
    'Ulang Tahun',
    'Natal',
    'Perusahaan',
    'Launching',
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setCurrentTextIndex((prevIndex) =>
          prevIndex === textVariations.length - 1 ? 0 : prevIndex + 1
        );
        setFade(true);
      }, 500);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-emerald-50 to-teal-50">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-20 left-20 w-72 h-72 bg-emerald-400 rounded-full mix-blend-multiply filter blur-xl animate-float"></div>
        <div
          className="absolute top-40 right-20 w-72 h-72 bg-teal-400 rounded-full mix-blend-multiply filter blur-xl animate-float"
          style={{ animationDelay: '2s' }}
        ></div>
        <div
          className="absolute bottom-20 left-1/2 w-72 h-72 bg-emerald-300 rounded-full mix-blend-multiply filter blur-xl animate-float"
          style={{ animationDelay: '4s' }}
        ></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
          {/* Text Content */}
          <div className="lg:w-1/2 text-left animate-fade-in pt-16 lg:pt-0">
            <h1 className="font-bold tracking-tight mb-3 leading-tight">
              <span className="block text-5xl sm:hidden text-gray-900">
                Buat Undangan
              </span>
              <span className="block text-5xl sm:hidden text-gray-900">
                Online Digital
              </span>
              <span className="block text-5xl sm:hidden text-gray-900">
                Website untuk
              </span>

              <span className="hidden sm:block text-4xl md:text-6xl text-gray-900">
                Buat Undangan Digital
              </span>
              <span className="hidden sm:block text-4xl md:text-6xl text-gray-900">
                Online website untuk
              </span>

              {/* Variasi teks */}
              <span
                className={`block mt-3 text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-teal-600 transition-all duration-700 ${
                  fade ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                } text-5xl sm:text-6xl md:text-7xl font-extrabold leading-[1.2] min-h-[1.4em]`}
              >
                {textVariations[currentTextIndex]}
              </span>
            </h1>

            <p className="text-base sm:text-lg text-gray-600 mb-6 max-w-lg mt-6">
              Dengan <span className="font-semibold text-teal-600">Momento</span>, siapa pun bisa bikin undangan digital sendiri hanya lewat smartphone. Pilih tema, isi detail acara, tambahkan foto — undanganmu langsung jadi dalam hitungan menit!
            </p>

            {/* Tombol dengan efek pointer */}
            <div className="relative inline-block">
              <button className="relative px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-lg font-semibold rounded-lg shadow-lg mt-6 transform transition-all duration-300 hover:scale-105 hover:shadow-xl active:scale-95 active:shadow-inner group overflow-hidden">
                <span className="relative z-10 flex items-center gap-2">
                  Buat Undangan Sekarang
                  <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                </span>

                {/* Highlight bulat kecil */}
                <span className="absolute right-6 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-70 animate-ping"></span>

                {/* Efek highlight hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-teal-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Border gradient */}
                <div className="absolute inset-0 rounded-lg p-[1px] bg-gradient-to-r from-emerald-400 to-teal-500 opacity-80 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
              </button>

              <span className="absolute right-0 top-15 -translate-y-1/2 -bottom-12  text-4xl animate-handClick">
  👆
</span>



            </div>
          </div>

          {/* Single Image */}
          <div className="lg:w-1/2 mt-10 lg:mt-0 w-full flex justify-center items-center">
            <div className="relative w-full max-w-lg transform transition-all duration-500 hover:scale-105">
              <img
                src="/images/about2.png"
                alt="Contoh Undangan Digital"
                className="w-full h-auto object-cover drop-shadow-2xl"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        .animate-float { animation: float 6s ease-in-out infinite; }

        @keyframes button-press {
          0% { transform: scale(1); }
          50% { transform: scale(0.95); }
          100% { transform: scale(1); }
        }
        button:active {
          animation: button-press 0.2s ease-out;
        }

        @keyframes ping-slow {
          0% { transform: scale(0.8); opacity: 0.6; }
          50% { transform: scale(1.2); opacity: 0.3; }
          100% { transform: scale(1); opacity: 0; }
        }
        .animate-ping-slow { animation: ping-slow 1s ease-out forwards; }

        /* Animasi tangan tunjuk */
        @keyframes handClick {
          0%, 100% { transform: translateY(-50%) scale(1) rotate(0deg); }
          30% { transform: translateY(-45%) scale(1.1) rotate(-10deg); }
          60% { transform: translateY(-50%) scale(0.95) rotate(5deg); }
        }
        .animate-handClick {
          animation: handClick 1.2s infinite ease-in-out;
        }
      `}</style>
    </section>
  );
};

export default Hero;
