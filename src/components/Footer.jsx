import React from 'react';
import { Linkedin, Facebook, Instagram, MapPin, Phone, Mail } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyInfo';

const Footer = ({ setPage }) => {
    return (
        <footer className="bg-slate-900 text-slate-300 py-12">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Company Info */}
                    <div>
                        <h3 className="text-white text-xl font-bold mb-4">Insyver Technologies</h3>
                        <p className="mb-4 text-sm leading-relaxed">
                            Delivering integrated, intelligent, and secure digital solutions for modern enterprises.
                        </p>
                        <div className="flex space-x-4">
                            <button className="hover:text-white transition"><Linkedin size={20} /></button>
                            <button className="hover:text-white transition"><Facebook size={20} /></button>
                            <button className="hover:text-white transition"><Instagram size={20} /></button>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-bold mb-4">Quick Links</h4>
                        <ul className="space-y-2 text-sm">
                            <li><button onClick={() => setPage('about')} className="hover:text-blue-400 transition">About Us</button></li>
                            <li><button onClick={() => setPage('services')} className="hover:text-blue-400 transition">Our Services</button></li>
                            <li><button onClick={() => setPage('contact')} className="hover:text-blue-400 transition">Contact Support</button></li>
                            <li><button onClick={() => setPage('contact')} className="hover:text-blue-400 transition">Request Proposal</button></li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h4 className="text-white font-bold mb-4">Legal</h4>
                        <ul className="space-y-2 text-sm">
                            <li><button onClick={() => setPage('privacy')} className="hover:text-blue-400 transition">Privacy Policy</button></li>
                            <li><button onClick={() => setPage('terms')} className="hover:text-blue-400 transition">Terms of Service</button></li>
                            <li><button onClick={() => setPage('cookies')} className="hover:text-blue-400 transition">Cookie Policy</button></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-white font-bold mb-4">Contact Us</h4>
                        <ul className="space-y-3 text-sm">
                            <li className="flex items-start">
                                <MapPin size={16} className="mr-2 mt-1 flex-shrink-0 text-blue-400" />
                                <span>{COMPANY_INFO.address}</span>
                            </li>
                            <li className="flex items-center">
                                <Phone size={16} className="mr-2 text-blue-400" />
                                <span>{COMPANY_INFO.phone}</span>
                            </li>
                            <li className="flex items-center">
                                <Mail size={16} className="mr-2 text-blue-400" />
                                <span>{COMPANY_INFO.email}</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-slate-800 mt-12 pt-8 text-center text-xs">
                    <p>© {new Date().getFullYear()} Insyver Technologies (OPC) Pvt. Ltd. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;