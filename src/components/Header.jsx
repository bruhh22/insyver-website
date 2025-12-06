import React from 'react';
import { Menu, X } from 'lucide-react';

const Header = ({ setPage, currentPage, isMobileMenuOpen, setIsMobileMenuOpen }) => {
    const navLinks = [
        { name: 'Home', value: 'home' },
        { name: 'About', value: 'about' },
        { name: 'Services', value: 'services' },
        { name: 'Contact', value: 'contact' },
    ];

    return (
        <header className="sticky top-0 z-50 bg-white shadow-md">
            <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                {/* Logo */}
                <div
                    className="flex items-center space-x-2 cursor-pointer"
                    onClick={() => setPage('home')}
                >
                    {/* <div className="bg-blue-900 text-white p-2 rounded-lg font-bold text-xl">IT</div>
                    <div>
                        <h1 className="text-xl font-bold text-slate-800 leading-none">Insyver</h1>
                        <p className="text-xs text-slate-500 font-medium tracking-wide">TECHNOLOGIES</p>
                    </div> */}

                    <img
                        src="/transparent_main_logo_(2).png"
                        alt="Insyver Technologies"
                        className="h-12 md:h-16 w-auto object-contain"
                    />
                    <div>
                        <h1 className="text-xl font-bold text-slate-800 leading-none">Insyver</h1>
                        <p className="text-xs text-slate-500 font-medium tracking-wide">TECHNOLOGIES</p>
                    </div>
                </div>

                {/* Desktop Nav */}
                <nav className="hidden md:flex space-x-8">
                    {navLinks.map((link) => (
                        <button
                            key={link.value}
                            onClick={() => setPage(link.value)}
                            className={`font-medium transition-colors ${currentPage === link.value
                                ? 'text-blue-600 border-b-2 border-blue-600'
                                : 'text-slate-600 hover:text-blue-600'
                                }`}
                        >
                            {link.name}
                        </button>
                    ))}
                </nav>

                {/* CTA Button */}
                <button
                    onClick={() => setPage('contact')}
                    className="hidden md:block bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full font-medium transition shadow-lg hover:shadow-xl"
                >
                    Get Consultation
                </button>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden text-slate-800"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Nav */}
            {isMobileMenuOpen && (
                <div className="md:hidden bg-white border-t border-slate-100 absolute w-full shadow-lg">
                    <div className="flex flex-col p-4 space-y-4">
                        {navLinks.map((link) => (
                            <button
                                key={link.value}
                                onClick={() => {
                                    setPage(link.value);
                                    setIsMobileMenuOpen(false);
                                }}
                                className={`text-left font-medium p-2 rounded ${currentPage === link.value ? 'bg-blue-50 text-blue-600' : 'text-slate-600'
                                    }`}
                            >
                                {link.name}
                            </button>
                        ))}
                        <button
                            onClick={() => {
                                setPage('contact');
                                setIsMobileMenuOpen(false);
                            }}
                            className="bg-blue-600 text-white p-3 rounded-lg text-center font-bold"
                        >
                            Get Consultation
                        </button>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Header;