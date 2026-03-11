import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { MapPin, Bed, Bath, Square } from 'lucide-react';
import { Property } from '../constants';

export const PropertyCard: React.FC<{ property: Property }> = ({ property }) => {
  return (
    <Link to={`/property/${property.id}`} className="block">
      <motion.div 
        layout
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="group bg-white rounded-2xl overflow-hidden border border-slate-100 property-card-shadow transition-all hover:border-brand-yellow/50"
      >
        <div className="relative aspect-[4/3] overflow-hidden">
          <img 
            src={property.imageUrl} 
            alt={property.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            referrerPolicy="no-referrer"
            onError={(e) => {
              (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${property.id}/800/600`;
            }}
          />
          <div className="absolute top-4 left-4">
            <span className="bg-white/90 backdrop-blur-sm text-slate-900 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm">
              {property.type}
            </span>
          </div>
          <div className="absolute bottom-4 right-4">
            <div className="bg-brand-yellow text-slate-900 px-4 py-2 rounded-lg font-bold shadow-lg">
              ${property.price.toLocaleString()}
            </div>
          </div>
        </div>
        
        <div className="p-6">
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-lg font-bold text-slate-900 group-hover:text-brand-yellow-dark transition-colors leading-tight">
              {property.title}
            </h3>
          </div>
          
          <div className="flex items-center text-slate-500 text-sm mb-6">
            <MapPin className="w-4 h-4 mr-1 text-brand-yellow-dark" />
            {property.address}, {property.city}
          </div>

          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-50">
            <div className="flex flex-col items-center">
              <Bed className="w-5 h-5 text-slate-400 mb-1" />
              <span className="text-xs font-semibold text-slate-600">{property.beds} Beds</span>
            </div>
            <div className="flex flex-col items-center border-x border-slate-50">
              <Bath className="w-5 h-5 text-slate-400 mb-1" />
              <span className="text-xs font-semibold text-slate-600">{property.baths} Baths</span>
            </div>
            <div className="flex flex-col items-center">
              <Square className="w-5 h-5 text-slate-400 mb-1" />
              <span className="text-xs font-semibold text-slate-600">{property.sqft} sqft</span>
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
};
