import React from 'react';
import { Facebook, Instagram, Mail, Phone } from 'lucide-react';

const Footer: React.FC = () => {
  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Instagram, href: "#", label: "Instagram" },
  ];

  const footerLinks = {
    "Layanan": ["Undangan Digital", "RSVP Online", "Website Pernikahan", "QR Check-In"],
    "Template": ["Elegant Classic", "Modern Minimalist", "Romantic Vintage", "Custom Design"],
    "Bantuan": ["Cara Pesan", "Panduan Custom", "Pembayaran", "FAQ"]
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center">
              <img 
                src="/logo/momento.png" 
                alt="Momento Logo" 
                className="h-8 w-auto mb-4"
              />
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Membuat momen spesial pernikahan Anda semakin berkesan dengan undangan digital custom yang elegan dan profesional.
            </p>

            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-rangka-green-600 transition-colors duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links Sections */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-semibold text-white mb-4">{category}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a 
                      href="#" 
                      className="text-gray-400 hover:text-rangka-green-400 transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-white mb-4">Kontak Kami</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-rangka-green-400" />
                <span className="text-gray-400">0858-9182-8747</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-rangka-green-400" />
                <span className="text-gray-400">momento@email.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2024 Momento Wedding Invitations. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;