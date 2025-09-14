import React, { useState } from 'react';

const App = () => {
  const [language, setLanguage] = useState('bm');
  
  const translations = {
    bm: {
      heroTitle: "SendukRasa - Resepi Warisan & Moden",
      heroSubtitle: "50 resepi terpilih dengan gambar, langkah mudah dan tip rahsia untuk rasa terbaik",
      buyButton: "Beli Ebook - RM15.00",
      featuresTitle: "Apa yang anda dapat?",
      features: [
        "50 resepi warisan & moden",
        "Gambar berkualiti tinggi setiap resipi",
        "Langkah-langkah mudah diikuti",
        "Tip rahsia untuk rasa terbaik",
        "Format PDF - boleh dicetak & dibaca secara offline",
        "Pembaruan percuma seumur hidup"
      ],
      testimonialsTitle: "Apa kata pelanggan?",
      testimonials: [
        "Resepi-resepi SendukRasa telah mengubah cara saya memasak! Saya kini membuat masakan Malaysia seperti ibu saya dahulu.", 
        "Ebook ini sangat lengkap dan mudah difahami. Saya sudah mencuba 10 resepi dan semuanya sempurna!",
        "Saya tidak pernah menyangka boleh membuat rendang yang sedap seperti ini. Terima kasih SendukRasa!"
      ],
      footerText: "© 2023 SendukRasa. Semua hak dilindungi."
    },
    en: {
      heroTitle: "SendukRasa - Heritage & Modern Recipes",
      heroSubtitle: "50 selected recipes with photos, easy steps and secret tips for the best flavors",
      buyButton: "Buy Ebook - RM15.00",
      featuresTitle: "What you get?",
      features: [
        "50 heritage & modern recipes",
        "High-quality photos for every recipe",
        "Easy-to-follow step-by-step instructions",
        "Secret tips for the best results",
        "PDF format - printable & offline readable",
        "Lifetime free updates"
      ],
      testimonialsTitle: "What our customers say?",
      testimonials: [
        "SendukRasa recipes have transformed my cooking! I now make Malaysian dishes like my mother used to.",
        "This ebook is incredibly comprehensive and easy to understand. I've tried 10 recipes and they're all perfect!",
        "I never thought I could make rendang this delicious. Thank you SendukRasa!"
      ],
      footerText: "© 2023 SendukRasa. All rights reserved."
    }
  };

  const t = translations[language];
  
  const gumroadLink = "https://gumroad.com/l/sendukrasa";

  const toggleLanguage = () => {
    setLanguage(language === 'bm' ? 'en' : 'bm');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
      {/* Header */}
      <header className="bg-white shadow-md py-4 px-6 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <svg className="w-8 h-8 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
          </svg>
          <h1 className="text-2xl font-bold text-gray-800">SendukRasa</h1>
        </div>
        <button
          onClick={toggleLanguage}
          className="px-4 py-2 bg-amber-600 text-white rounded-full text-sm font-medium hover:bg-amber-700 transition-colors duration-200"
        >
          {language === 'bm' ? 'EN' : 'BM'}
        </button>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">{t.heroTitle}</h2>
          <p className="text-xl text-gray-600 mb-10 leading-relaxed">{t.heroSubtitle}</p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <a
              href={gumroadLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-amber-600 hover:bg-amber-700 text-white font-bold text-lg px-8 py-4 rounded-full shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center justify-center"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
              </svg>
              {t.buyButton}
            </a>
            
            <div className="bg-white px-4 py-2 rounded-full shadow-md">
              <span className="text-gray-700 font-medium">RM15.00 | PDF Digital Download</span>
            </div>
          </div>
          
          <div className="flex justify-center space-x-4 mb-8">
            <span className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm font-medium">resepi</span>
            <span className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm font-medium">ebook</span>
            <span className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm font-medium">digital download</span>
            <span className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm font-medium">masakan</span>
            <span className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm font-medium">malaysia food</span>
            <span className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm font-medium">cookbook</span>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-center text-gray-800 mb-12">{t.featuresTitle}</h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {t.features.map((feature, index) => (
              <div 
                key={index} 
                className="bg-gradient-to-br from-amber-50 to-orange-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 border border-amber-100"
              >
                <div className="w-12 h-12 bg-amber-600 rounded-full flex items-center justify-center mb-6">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <h4 className="text-xl font-semibold text-gray-800 mb-3">{feature}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-3xl font-bold text-center text-gray-800 mb-12">{t.testimonialsTitle}</h3>
          
          <div className="space-y-8">
            {t.testimonials.map((testimonial, index) => (
              <div 
                key={index} 
                className="bg-white p-8 rounded-2xl shadow-lg border-l-4 border-amber-500 relative"
              >
                <div className="absolute -top-4 left-6 w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-amber-600" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M14.017 20v-20h-8v20h12zm4-12c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm-10 0c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2z"/>
                  </svg>
                </div>
                <p className="text-gray-700 text-lg italic mt-2">{testimonial}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6 text-center bg-gradient-to-r from-amber-600 to-orange-600">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">Siap untuk mulai memasak?</h3>
          <p className="text-amber-100 text-lg mb-8">Dapatkan ebook kami sekarang dan jadikan masakan Malaysia anda lebih sedap!</p>
          
          <a
            href={gumroadLink}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-amber-600 font-bold text-xl px-10 py-4 rounded-full shadow-lg transform hover:scale-105 transition-all duration-300 inline-block"
          >
            {t.buyButton}
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 bg-gray-800 text-white text-center">
        <p>{t.footerText}</p>
        <p className="mt-2 text-gray-300 text-sm">Digital Ebook • No Physical Product • Instant Download</p>
      </footer>
    </div>
  );
};

export default App;