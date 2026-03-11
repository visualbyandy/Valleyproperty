import React from 'react';
import { Home, Instagram, Facebook, Twitter, Phone, Mail, MapPin, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer id="contact" className="bg-slate-900 text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-10 h-10 bg-brand-yellow rounded-lg flex items-center justify-center">
                <Home className="text-slate-900 w-6 h-6" />
              </div>
              <div>
                <span className="text-xl font-bold tracking-tight text-white block leading-none">Valley Crest</span>
                <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-brand-yellow">Realty California</span>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-8">
              Your premier destination for affordable and quality housing in California. We make property ownership a reality.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-yellow hover:text-slate-900 transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-yellow hover:text-slate-900 transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-yellow hover:text-slate-900 transition-all">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="text-slate-400 hover:text-brand-yellow transition-colors">Home</Link></li>
              <li><Link to="/listings" className="text-slate-400 hover:text-brand-yellow transition-colors">Listings</Link></li>
              <li><Link to="/about" className="text-slate-400 hover:text-brand-yellow transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="text-slate-400 hover:text-brand-yellow transition-colors">Contact Us</Link></li>
              <li><a href="#" className="text-slate-400 hover:text-brand-yellow transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8">Contact Us</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <Phone className="w-5 h-5 text-brand-yellow shrink-0" />
                <div>
                  <p className="text-sm font-bold">Phone</p>
                  <p className="text-slate-400 text-sm">+1 (555) 123-4567</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <Mail className="w-5 h-5 text-brand-yellow shrink-0" />
                <div>
                  <p className="text-sm font-bold">Email</p>
                  <p className="text-slate-400 text-sm">hello@valleycrest.com</p>
                </div>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8">California Office</h4>
            <div className="flex items-start gap-4">
              <MapPin className="w-5 h-5 text-brand-yellow shrink-0" />
              <div>
                <p className="text-sm font-bold">Headquarters</p>
                <p className="text-slate-400 text-sm leading-relaxed">
                  1200 Sunshine Blvd, Suite 400<br />
                  Sacramento, CA 95814<br />
                  United States
                </p>
              </div>
            </div>
            <div className="mt-8">
              <button className="flex items-center gap-2 text-brand-yellow font-bold text-sm group">
                Get Directions <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-500 text-xs">
            © 2026 Valley Crest Realty & Property Land California. All rights reserved.
          </p>
          <div className="flex gap-8">
            <span className="text-slate-500 text-xs font-medium">DRE License #01234567</span>
            <span className="text-slate-500 text-xs font-medium">Equal Housing Opportunity</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
