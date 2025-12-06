import React from 'react';
import { CheckCircle } from 'lucide-react';
import { SERVICES_DATA } from '../data/services';

const ServicesPage = ({ setPage }) => (
    <div className="animate-fade-in">
        <div className="bg-slate-900 text-white py-20">
            <div className="container mx-auto px-4 text-center">
                <h1 className="text-4xl font-bold mb-4">Our Services</h1>
                <p className="max-w-2xl mx-auto text-blue-200">Empowering organizations with secure, scalable, and intelligent technology ecosystems.</p>
            </div>
        </div>

        <div className="container mx-auto px-4 py-20">
            <div className="grid gap-12">
                {SERVICES_DATA.map((service, index) => (
                    <div key={service.id} className={`flex flex-col md:flex-row gap-8 items-start ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
                        <div className="md:w-1/3 bg-slate-100 rounded-2xl p-8 flex items-center justify-center min-h-[200px]">
                            {React.cloneElement(service.icon, { size: 80, className: "text-blue-600" })}
                        </div>
                        <div className="md:w-2/3">
                            <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center">
                                <span className="bg-blue-600 text-white text-sm py-1 px-3 rounded-full mr-3">0{index + 1}</span>
                                {service.title}
                            </h2>
                            <p className="text-lg text-slate-700 mb-4">{service.desc}</p>
                            <p className="text-slate-500 mb-6">{service.details}</p>
                            <div className="bg-slate-50 p-6 rounded-lg border border-slate-100">
                                <h4 className="font-bold text-sm mb-3 text-slate-800 uppercase tracking-wide">Key Benefits</h4>
                                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-600">
                                    <li className="flex items-center"><CheckCircle size={14} className="text-green-500 mr-2" /> Optimized Performance</li>
                                    <li className="flex items-center"><CheckCircle size={14} className="text-green-500 mr-2" /> Cost Efficiency</li>
                                    <li className="flex items-center"><CheckCircle size={14} className="text-green-500 mr-2" /> Scalability</li>
                                    <li className="flex items-center"><CheckCircle size={14} className="text-green-500 mr-2" /> 24/7 Reliability</li>
                                </ul>
                            </div>
                            <div className="mt-6">
                                <button onClick={() => setPage('contact')} className="text-blue-600 font-bold hover:underline">Get a Quote →</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
);

export default ServicesPage;