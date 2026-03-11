import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  MapPin, Bed, Bath, Square, ChevronLeft, 
  MessageCircle, Share2, Heart, Info, CheckCircle2
} from 'lucide-react';
import { PROPERTIES } from '../constants';

export const PropertyDetails = () => {
  const { id } = useParams<{ id: string }>();
  const property = PROPERTIES.find(p => p.id === id);

  if (!property) {
    return (
      <div className="pt-32 pb-24 text-center">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Property not found</h2>
        <Link to="/listings" className="text-brand-yellow-dark font-bold hover:underline">
          Back to listings
        </Link>
      </div>
    );
  }

  const whatsappNumber = "15551234567"; // Office number from Contact page
  const whatsappMessage = encodeURIComponent(`Halo, saya tertarik dengan properti "${property.title}" di ${property.address}, ${property.city}. Bisa minta info lebih lanjut?`);
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <div className="pt-20 min-h-screen bg-white">
      {/* Navigation */}
      <div className="bg-slate-50 border-b border-slate-100 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/listings" className="inline-flex items-center text-slate-500 hover:text-slate-900 font-medium transition-colors">
            <ChevronLeft className="w-4 h-4 mr-1" />
            Back to Catalog
          </Link>
        </div>
      </div>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Image Gallery */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-slate-100">
                <img 
                  src={property.imageUrl} 
                  alt={property.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>

            {/* Property Info */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex flex-col"
            >
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <span className="bg-brand-yellow/20 text-brand-yellow-dark px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                    {property.type}
                  </span>
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    Available
                  </span>
                </div>
                <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">{property.title}</h1>
                <div className="flex items-center text-slate-500 text-lg mb-6">
                  <MapPin className="w-5 h-5 mr-2 text-brand-yellow-dark" />
                  {property.address}, {property.city}
                </div>
                <div className="text-4xl font-bold text-slate-900">
                  ${property.price.toLocaleString()}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6 py-8 border-y border-slate-100 mb-8">
                <div className="flex flex-col items-center text-center">
                  <Bed className="w-6 h-6 text-slate-400 mb-2" />
                  <span className="text-sm font-bold text-slate-900">{property.beds}</span>
                  <span className="text-xs text-slate-500 uppercase font-bold tracking-wider">Bedrooms</span>
                </div>
                <div className="flex flex-col items-center text-center border-x border-slate-100">
                  <Bath className="w-6 h-6 text-slate-400 mb-2" />
                  <span className="text-sm font-bold text-slate-900">{property.baths}</span>
                  <span className="text-xs text-slate-500 uppercase font-bold tracking-wider">Bathrooms</span>
                </div>
                <div className="flex flex-col items-center text-center">
                  <Square className="w-6 h-6 text-slate-400 mb-2" />
                  <span className="text-sm font-bold text-slate-900">{property.sqft.toLocaleString()}</span>
                  <span className="text-xs text-slate-500 uppercase font-bold tracking-wider">Sq Ft</span>
                </div>
              </div>

              <div className="space-y-6 mb-10">
                <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <Info className="w-5 h-5 text-brand-yellow-dark" />
                  Description
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  This beautiful {property.type.toLowerCase()} in {property.city} offers a perfect blend of comfort and style. 
                  Featuring {property.beds} spacious bedrooms and {property.baths} modern bathrooms, this home is ideal for 
                  families or individuals looking for a quality living space in a great neighborhood. 
                  The property spans {property.sqft.toLocaleString()} square feet of well-designed interior space.
                </p>
              </div>

              <div className="mt-auto space-y-4">
                <a 
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-green-500 hover:bg-green-600 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-3 shadow-lg shadow-green-200 transition-all transform hover:-translate-y-1 active:scale-95"
                >
                  <MessageCircle className="w-6 h-6" />
                  Contact via WhatsApp
                </a>
                <div className="grid grid-cols-2 gap-4">
                  <button className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-slate-200 text-slate-600 font-bold hover:bg-slate-50 transition-all">
                    <Share2 className="w-4 h-4" />
                    Share
                  </button>
                  <button className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-slate-200 text-slate-600 font-bold hover:bg-slate-50 transition-all">
                    <Heart className="w-4 h-4" />
                    Save
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Similar Properties or Features could go here */}
    </div>
  );
};
