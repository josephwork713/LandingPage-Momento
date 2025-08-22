import React from 'react';
import { ExternalLink, Eye } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

const Services: React.FC = () => {
  const templates = [
    {
      image: "/images/template1.png",
      title: "Template Elegant",
      description:
        "Desain elegan dengan sentuhan klasik yang cocok untuk pernikahan mewah.",
      previewLink: "https://wedding-template1-topaz.vercel.app/intro?to=nathanandtia1879_G5341",
      useLink: "https://wa.me/?text=Saya%20ingin%20menggunakan%20template%20elegant",
    },
    {
      image: "/images/template2.png",
      title: "Template Modern",
      description:
        "Desain minimalis dan modern dengan fitur interaktif yang menarik.",
      previewLink: "https://dimas-pasangan.vercel.app/home?to=Lius%20vigo",
      useLink: "https://wa.me/?text=Saya%20ingin%20menggunakan%20template%20modern",
    },
    {
      image: "/images/template3.png",
      title: "Template Romantic",
      description:
        "Desain romantis dengan warna-warna pastel yang cocok untuk pernikahan impian.",
      previewLink: "https://wedding-temp-theta.vercel.app/home?to=nathanandtia1879_G5621",
      useLink: "https://wa.me/?text=Saya%20ingin%20menggunakan%20template%20romantic",
    },
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Teman Undangan Digital yang Bisa di Custom
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Pilih dari koleksi template menakjubkan yang dapat diedit sesuka hati. 
            Dengan desain undangan digital ini, tamu undangan tidak akan ragu untuk menghadiri acara Kamu!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {templates.map((template, index) => (
            <Card
              key={template.title}
              className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg overflow-hidden flex flex-col"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
            <div className="h-80 overflow-hidden flex items-center justify-center bg-[#efeeec] p-6">

            <img 
              src={template.image} 
              alt={template.title}
              className="max-h-72 max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
            />
          </div>

              
              <CardHeader className="text-center pb-4 flex-grow">
                <CardTitle className="text-xl font-bold text-gray-900">
                  {template.title}
                </CardTitle>
                <CardDescription className="text-gray-600">
                  {template.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="pt-0">
                <div className="flex flex-col sm:flex-row gap-3 mt-4">
                  <a 
                    href={template.previewLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium py-2 px-4 rounded-lg transition-colors text-sm"
                  >
                    <Eye className="h-4 w-4" />
                    Preview
                  </a>
                  <a 
                    href={template.useLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 bg-rangka-green-500 hover:bg-rangka-green-600 text-white font-medium py-2 px-4 rounded-lg transition-colors text-sm"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Gunakan
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;