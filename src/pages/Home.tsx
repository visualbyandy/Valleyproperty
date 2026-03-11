import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search } from 'lucide-react';
import { PROPERTIES } from '../constants';
import { PropertyCard } from '../components/PropertyCard';

export const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const featuredProperties = PROPERTIES.slice(0, 3);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative pt-12 pb-20 lg:pt-28 lg:pb-32 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-yellow/5 -skew-x-12 translate-x-1/4 -z-10" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-1.5 bg-brand-yellow-light text-brand-yellow-dark rounded-full text-xs font-bold uppercase tracking-widest mb-6">
                Property Land California
              </span>
              <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 leading-[1.1] mb-8">
                Find Your <span className="text-brand-yellow-dark italic font-serif">Perfect</span> Home in the Golden State.
              </h1>
              <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-2xl">
                Valley Crest Realty specializes in high-quality, accessible housing across California. From the Central Valley to the coast, we find the best low to mid-range properties for you.
              </p>
            </motion.div>

            {/* Search Bar */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="relative max-w-xl"
            >
              <div className="flex items-center bg-white rounded-2xl p-2 shadow-2xl border border-slate-100">
                <div className="flex-1 flex items-center px-4">
                  <Search className="w-5 h-5 text-slate-400 mr-3" />
                  <input 
                    type="text" 
                    placeholder="Search by city or property name..."
                    className="w-full py-3 text-slate-900 placeholder:text-slate-400 focus:outline-none"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <button className="bg-brand-yellow hover:bg-brand-yellow-dark text-slate-900 px-8 py-3 rounded-xl font-bold transition-all">
                  Search
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Listings Section */}
      <section id="listings" className="py-24 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Featured Listings</h2>
              <p className="text-slate-500 max-w-md">Explore our hand-picked selection of affordable California homes.</p>
            </div>
            <div className="flex gap-4">
              <button className="px-6 py-2.5 rounded-full bg-brand-yellow text-slate-900 text-sm font-bold shadow-sm">Low-Mid Range</button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1773249317639-c558e6beb1a6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwcm9maWxlLXBhZ2V8MXx8fGVufDB8fHx8fA%3D%3D" 
                  alt="Our California Office"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 bg-brand-yellow p-8 rounded-3xl shadow-xl max-w-xs hidden md:block">
                <p className="text-slate-900 font-bold text-xl mb-2">20+ Years</p>
                <p className="text-slate-800 text-sm font-medium">Serving the California community with integrity and passion.</p>
              </div>
            </div>
            
            <div>
              <h2 className="text-4xl font-bold text-slate-900 mb-8">Valley Crest Realty: Your Trusted California Partner</h2>
              <div className="space-y-6 text-slate-600 leading-relaxed">
                <p>
                  At Valley Crest Realty, we believe that everyone deserves a place to call home. Our mission is to bridge the gap in the California housing market by focusing on high-quality properties in the low to mid-price range.
                </p>
                <p>
                  Whether you're a first-time homebuyer or looking to invest, our team of local experts provides personalized guidance through every step of the process. We know California because we live here.
                </p>
                <div className="grid grid-cols-2 gap-8 pt-8">
                  <div>
                    <p className="text-3xl font-bold text-slate-900 mb-1">1.000+</p>
                    <p className="text-sm font-semibold text-slate-400 uppercase tracking-wider">Homes Sold</p>
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-slate-900 mb-1">98%</p>
                    <p className="text-sm font-semibold text-slate-400 uppercase tracking-wider">Happy Clients</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
