import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, Users, Home, Building2, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';

const carouselImages = [
  "https://cdn.pixabay.com/photo/2026/03/07/03/55/03-55-05-158_1280.png",
  "https://cdn.pixabay.com/photo/2014/05/10/21/54/skyline-341495_1280.jpg",
  "https://cdn.pixabay.com/photo/2020/07/08/23/38/painted-ladies-5385437_1280.jpg",
  "https://cdn.pixabay.com/photo/2019/07/21/01/57/san-francisco-4351853_1280.jpg",
  "https://cdn.pixabay.com/photo/2014/02/22/14/52/painted-ladies-272093_1280.jpg",
];

export const About = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % carouselImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % carouselImages.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + carouselImages.length) % carouselImages.length);
  };
  return (
    <div className="pt-20 min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-24 lg:py-32 bg-slate-900 text-white overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-yellow/10 -skew-x-12 translate-x-1/4 -z-0" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <span className="inline-block px-4 py-1.5 bg-brand-yellow text-slate-900 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
              Our Story
            </span>
            <h1 className="text-5xl lg:text-7xl font-bold mb-8 leading-tight">
              Building Dreams Since <span className="text-brand-yellow">2006</span>.
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed">
              Valley Crest Realty has been a cornerstone of the California real estate market for nearly two decades, dedicated to making homeownership accessible for everyone.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Biography Section */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-8">A Legacy of Excellence in California</h2>
              <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
                <p>
                  Founded in 2006, Valley Crest Realty (Property Land California) started with a simple vision: to provide honest, transparent, and high-quality real estate services to the hardworking families of the Golden State.
                </p>
                <p>
                  Over the years, we have grown from a small local office in Sacramento to a statewide leader in low to mid-range property sales. Our deep roots in California allow us to understand the unique needs of our diverse communities.
                </p>
                <p>
                  With a track record of over <strong>1.000+ properties sold</strong>, we have helped thousands of individuals and families find their perfect place to call home. Our success is measured not just in numbers, but in the smiles of our satisfied clients.
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl relative group">
                <AnimatePresence mode="wait">
                  <motion.img 
                    key={currentIndex}
                    src={carouselImages[currentIndex]} 
                    alt={`California Real Estate ${currentIndex + 1}`}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0 w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </AnimatePresence>
                
                {/* Carousel Controls */}
                <div className="absolute inset-0 flex items-center justify-between p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button 
                    onClick={prevSlide}
                    className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/40 transition-all"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button 
                    onClick={nextSlide}
                    className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/40 transition-all"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </div>

                {/* Indicators */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
                  {carouselImages.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentIndex(idx)}
                      className={`w-2 h-2 rounded-full transition-all ${
                        idx === currentIndex ? 'w-6 bg-brand-yellow' : 'bg-white/50'
                      }`}
                    />
                  ))}
                </div>
              </div>
              <div className="absolute -bottom-8 -left-8 bg-brand-yellow p-10 rounded-3xl shadow-xl hidden md:block">
                <div className="flex items-center gap-4 mb-2">
                  <Award className="w-8 h-8 text-slate-900" />
                  <span className="text-4xl font-black text-slate-900">1.000+</span>
                </div>
                <p className="text-slate-800 font-bold uppercase tracking-wider text-sm">Properties Sold Since 2006</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Core Values</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">The principles that guide every transaction and interaction at Valley Crest Realty.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Users className="w-8 h-8" />,
                title: "Community First",
                description: "We are more than just agents; we are neighbors. We invest in the communities we serve."
              },
              {
                icon: <Building2 className="w-8 h-8" />,
                title: "Accessibility",
                description: "Specializing in low to mid-range properties to ensure homeownership is within reach for all."
              },
              {
                icon: <CheckCircle2 className="w-8 h-8" />,
                title: "Integrity",
                description: "Honest advice and transparent processes are the foundation of our 20+ year reputation."
              }
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-10 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all"
              >
                <div className="w-16 h-16 bg-brand-yellow/10 rounded-2xl flex items-center justify-center text-brand-yellow-dark mb-6">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{value.title}</h3>
                <p className="text-slate-500 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-brand-yellow rounded-[3rem] p-12 lg:p-20 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
              <div className="absolute top-10 left-10 w-64 h-64 border-8 border-white rounded-full" />
              <div className="absolute bottom-10 right-10 w-96 h-96 border-8 border-white rounded-full" />
            </div>
            
            <div className="relative z-10">
              <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-8">Ready to find your California home?</h2>
              <p className="text-xl text-slate-800 mb-12 max-w-2xl mx-auto">
                Join the 1.000+ families who have trusted Valley Crest Realty with their most important investment.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <button className="bg-slate-900 text-white px-10 py-4 rounded-2xl font-bold text-lg hover:bg-slate-800 transition-all shadow-xl">
                  Browse Listings
                </button>
                <button className="bg-white text-slate-900 px-10 py-4 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all shadow-xl">
                  Contact an Agent
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
