import React from 'react';
import { QrCode, Mail, Calendar, Users, BarChart3 } from 'lucide-react';

const About: React.FC = () => {
  const features = [
    {
      icon: Mail,
      title: "Undangan Website",
      description:
        "Buat undangan digital yang elegan dan mudah dibagikan. Customize dengan foto, detail acara, dan countdown timer.",
    },
    {
      icon: QrCode,
      title: "QR Check-In System",
      description:
        "Memudahkan tamu untuk check-in secara digital. Pantau kehadiran secara real-time dan kurangi antrian.",
    },
    {
      icon: Calendar,
      title: "Manajemen Acara",
      description: "Kelola jadwal, konfirmasi kehadiran, dan kirim pengingat otomatis kepada tamu.",
    }
  ];

  return (
    <section
      id="about"
      className="py-20 bg-gradient-to-br from-rangka-teal-900 to-rangka-green-800 text-white"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
        Semua yang Kamu Butuhkan untuk <br /> Wujudkan Momen Impian
      </h2>

          <p className="text-xl text-gray-100 max-w-3xl mx-auto">
            Platform undangan digital dan manajemen acara terintegrasi untuk membuat setiap acara menjadi spesial dan tak terlupakan.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="flex items-start space-x-6 mb-10"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="flex-shrink-0 w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center">
                  <feature.icon className="h-7 w-7 text-rangka-green-300" />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-200">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-6">
                <div className="bg-rangka-green-400 rounded-2xl p-6 text-center text-rangka-green-900 hover:shadow-lg transition-all duration-300 h-48 flex flex-col items-center justify-center">
                  <Mail className="h-12 w-12 mb-3 text-rangka-green-700" />
                  <div className="text-xl font-bold mb-2">Undangan Digital</div>
                  <div className="text-sm">Elegant & Modern</div>
                </div>
                <div className="bg-white rounded-2xl p-6 text-center text-gray-900 hover:shadow-lg transition-all duration-300 h-48 flex flex-col items-center justify-center">
                  <Users className="h-12 w-12 mb-3 text-gray-600" />
                  <div className="text-xl font-bold mb-2">Manajemen Tamu</div>
                  <div className="text-sm">Easy Tracking</div>
                </div>
              </div>
              <div className="space-y-6">
                <div className="bg-rangka-green-300 rounded-2xl p-6 text-center text-rangka-green-900 hover:shadow-lg transition-all duration-300 h-48 flex flex-col items-center justify-center">
                  <QrCode className="h-12 w-12 mb-3 text-rangka-green-700" />
                  <div className="text-xl font-bold mb-2">QR Check-In</div>
                  <div className="text-sm">Fast & Efficient</div>
                </div>
                <div className="bg-rangka-green-500 rounded-2xl p-6 text-center text-white hover:shadow-lg transition-all duration-300 h-48 flex flex-col items-center justify-center">
                  <BarChart3 className="h-12 w-12 mb-3" />
                  <div className="text-xl font-bold mb-2">Analitik</div>
                  <div className="text-sm">Real-time Data</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;