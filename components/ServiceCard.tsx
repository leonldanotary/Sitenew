import React from 'react';
import { ServiceItem } from '../types';
import { ArrowRight } from 'lucide-react';

interface Props {
  service: ServiceItem;
}

const ServiceCard: React.FC<Props> = ({ service }) => {
  return (
    <div className={`group relative bg-white h-full flex flex-col p-8 transition-all duration-500 hover:-translate-y-2 border-t-4 border-transparent hover:border-brand-gold hover:shadow-2xl ${service.isAdpPartner ? 'ring-1 ring-brand-gold/20' : ''}`}>
      
      {service.isAdpPartner && (
        <div className="absolute top-4 right-4 bg-gradient-to-r from-brand-gold to-brand-goldLight text-brand-burgundy text-[10px] font-bold tracking-wider uppercase px-3 py-1 rounded-sm shadow-sm z-10">
          Official Partner
        </div>
      )}
      
      <div className="mb-8 relative">
        <div className="w-24 h-24 transition-transform duration-500 group-hover:scale-105">
          {service.image ? (
            <img 
              src={service.image} 
              alt={service.title}
              className="w-full h-full object-contain filter drop-shadow-sm"
            />
          ) : (
            service.icon && (
              <div className="w-full h-full bg-brand-burgundy/5 flex items-center justify-center text-brand-burgundy">
                <service.icon className="w-10 h-10" />
              </div>
            )
          )}
        </div>
        {/* Decorative underline */}
        <div className="absolute -bottom-4 left-0 w-12 h-0.5 bg-brand-gold transition-all duration-500 group-hover:w-full"></div>
      </div>

      <h3 className="text-2xl font-serif font-bold text-brand-navy mb-4 group-hover:text-brand-burgundy transition-colors">
        {service.title}
      </h3>
      
      <p className="text-gray-600 mb-6 leading-relaxed text-sm flex-grow font-light">
        {service.description}
      </p>

      <ul className="space-y-3 mb-8">
        {service.features.slice(0, 3).map((feature, index) => (
          <li key={index} className="flex items-start text-sm text-gray-500">
            <span className="text-brand-gold mr-3 mt-0.5">▪</span>
            {feature}
          </li>
        ))}
      </ul>
      
      <div className="mt-auto pt-6 border-t border-gray-100 flex items-center justify-between group/btn cursor-pointer">
        <span className="text-brand-burgundy font-bold text-xs tracking-widest uppercase transition-colors group-hover:text-brand-gold">
          Learn More
        </span>
        <div className="w-8 h-8 rounded-full bg-brand-burgundy text-white flex items-center justify-center transition-all duration-300 group-hover:bg-brand-gold group-hover:rotate-[-45deg]">
          <ArrowRight className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;