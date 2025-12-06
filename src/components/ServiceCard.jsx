import React from 'react';
import { ArrowRight } from 'lucide-react';

const ServiceCard = ({ service, setPage }) => {
    return (
        <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-xl transition border border-slate-100 group">
            <div className="mb-4 bg-blue-50 w-16 h-16 rounded-lg flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                {React.cloneElement(service.icon, { className: "w-8 h-8 group-hover:text-white text-blue-600 transition-colors" })}
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
            <p className="text-slate-600 mb-4 text-sm leading-relaxed">{service.desc}</p>
            <button
                onClick={() => setPage('services')}
                className="text-blue-600 text-sm font-bold flex items-center group-hover:underline"
            >
                Learn More <ArrowRight size={14} className="ml-1" />
            </button>
        </div>
    );
};

export default ServiceCard;