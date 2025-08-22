import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Contact: React.FC = () => {
  const [selectedTemplate, setSelectedTemplate] = useState('');
  const [isCustom, setIsCustom] = useState(false);

  const handleWhatsAppClick = () => {
    const message = `Halo, saya tertarik dengan layanan undangan digital.\n\nNama: \nPilihan Template: ${selectedTemplate || (isCustom ? 'Custom Design' : 'Belum dipilih')}\n\nBisa beri informasi lebih detail?`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/6285891828747?text=${encodedMessage}`, '_blank');
  };

  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Hubungi Kami untuk Custom Undangan Digital Website!
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Hubungi via WhatsApp
          </p>
        </div>

        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <MapPin className="w-6 h-6 text-green-600 mt-1" />
              <div>
                <h4 className="font-semibold text-gray-900">Alamat</h4>
                <p className="text-gray-600">
                Momento<br />
                Jl. Pademangan III Raya No.14<br />
                Pademangan Barat, Pademangan<br />
                Jakarta Utara 14420
              </p>

              </div>
            </div>
            <div className="flex items-start space-x-4">
              <Phone className="w-6 h-6 text-green-600 mt-1" />
              <div>
                <h4 className="font-semibold text-gray-900">Telepon</h4>
                <p className="text-gray-600">085891828747</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <Mail className="w-6 h-6 text-green-600 mt-1" />
              <div>
                <h4 className="font-semibold text-gray-900">Email</h4>
                <p className="text-gray-600">josephsetiawan71@gmail.com</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <Clock className="w-6 h-6 text-green-600 mt-1" />
              <div>
                <h4 className="font-semibold text-gray-900">Jam Operasional</h4>
                <p className="text-gray-600">
                  Senin - Minggu: 09.00 - 19.00
                </p>
              </div>
            </div>
          </div>

          {/* WhatsApp Selection */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Pilih Template</h3>
            
            <div className="space-y-4 mb-6">
              <div className="flex items-center space-x-3">
                <input
                  type="radio"
                  id="template1"
                  name="template"
                  value="Template 1 - Elegant"
                  onChange={(e) => {
                    setSelectedTemplate(e.target.value);
                    setIsCustom(false);
                  }}
                  className="text-green-600 focus:ring-green-500"
                />
                <label htmlFor="template1" className="text-gray-700">Template 1 - Elegant</label>
              </div>
              
              <div className="flex items-center space-x-3">
                <input
                  type="radio"
                  id="template2"
                  name="template"
                  value="Template 2 - Modern"
                  onChange={(e) => {
                    setSelectedTemplate(e.target.value);
                    setIsCustom(false);
                  }}
                  className="text-green-600 focus:ring-green-500"
                />
                <label htmlFor="template2" className="text-gray-700">Template 2 - Modern</label>
              </div>
              
              <div className="flex items-center space-x-3">
                <input
                  type="radio"
                  id="template3"
                  name="template"
                  value="Template 3 - Romantic"
                  onChange={(e) => {
                    setSelectedTemplate(e.target.value);
                    setIsCustom(false);
                  }}
                  className="text-green-600 focus:ring-green-500"
                />
                <label htmlFor="template3" className="text-gray-700">Template 3 - Romantic</label>
              </div>
              
              <div className="flex items-center space-x-3">
                <input
                  type="radio"
                  id="custom"
                  name="template"
                  onChange={() => {
                    setSelectedTemplate('');
                    setIsCustom(true);
                  }}
                  className="text-green-600 focus:ring-green-500"
                />
                <label htmlFor="custom" className="text-gray-700">Custom Design</label>
              </div>
            </div>

            <Button
              onClick={handleWhatsAppClick}
              className="w-full bg-green-600 hover:bg-green-700 text-white py-3"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Hubungi via WhatsApp
            </Button>

            <p className="text-sm text-gray-500 mt-4 text-center">
              Kami akan membalas pesan Anda dalam 1x24 jam
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;