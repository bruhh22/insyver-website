import React from 'react';

const AboutPage = ({ setPage }) => (
    <div className="animate-fade-in">
        {/* Header */}
        <div className="bg-slate-900 text-white py-20">
            <div className="container mx-auto px-4 text-center">
                <h1 className="text-4xl font-bold mb-4">Innovating the Future of Digital Infrastructure</h1>
                <p className="max-w-2xl mx-auto text-blue-200">We’re more than a technology company — we’re your strategic partner in digital evolution.</p>
            </div>
        </div>

        {/* Story & Who We Are */}
        <div className="py-20 bg-white">
            <div className="container mx-auto px-4 grid md:grid-cols-2 gap-16">
                <div>
                    <h2 className="text-3xl font-bold text-slate-900 mb-6">Our Story</h2>
                    <p className="text-slate-600 mb-4 leading-relaxed">
                        Founded in Gurgaon, India, Insyver Technologies (OPC) Pvt. Ltd. was established with a singular goal — to redefine the standards of ICT, cloud, and cybersecurity solutions for modern enterprises.
                    </p>
                    <p className="text-slate-600 leading-relaxed">
                        From our humble beginnings as a specialized IT consultancy, we’ve grown into a multidisciplinary ICT powerhouse, delivering network design, cloud migration, web development, and managed services to clients across India and around the world.
                    </p>
                </div>
                <div>
                    <h2 className="text-3xl font-bold text-slate-900 mb-6">Who We Are</h2>
                    <p className="text-slate-600 mb-6 leading-relaxed">
                        At Insyver Technologies, we are a team of engineers, cybersecurity specialists, software architects, and digital innovators driven by a shared purpose — to make technology simpler, smarter, and more secure.
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {["ICT Infrastructure", "Cloud & Hosting", "Cybersecurity", "Software Dev", "ERP/CRM", "Managed IT"].map(item => (
                            <li key={item} className="flex items-center text-slate-700 text-sm font-medium">
                                <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div> {item}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>

        {/* Mission & Vision */}
        <div className="bg-slate-50 py-20">
            <div className="container mx-auto px-4 grid md:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-xl shadow-md border-t-4 border-blue-600">
                    <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                    <p className="text-slate-600">To empower businesses with intelligent, secure, and scalable digital systems that drive growth, innovation, and resilience in an ever-evolving technological landscape.</p>
                </div>
                <div className="bg-white p-8 rounded-xl shadow-md border-t-4 border-purple-600">
                    <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                    <p className="text-slate-600">To be a global leader in integrated ICT and enterprise digital solutions, known for innovation, reliability, and integrity. We envision a connected future.</p>
                </div>
            </div>
        </div>

        {/* Values */}
        <div className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center mb-12">Our Core Values</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-5 gap-6">
                    {[
                        { title: "Integrity", icon: "🔒" },
                        { title: "Innovation", icon: "🚀" },
                        { title: "Partnership", icon: "🤝" },
                        { title: "Excellence", icon: "💡" },
                        { title: "Sustainability", icon: "🌍" }
                    ].map((val, idx) => (
                        <div key={idx} className="text-center p-6 bg-slate-50 rounded-lg hover:bg-blue-50 transition">
                            <div className="text-4xl mb-3">{val.icon}</div>
                            <h4 className="font-bold text-slate-800">{val.title}</h4>
                        </div>
                    ))}
                </div>
            </div>
        </div>

        {/* CTA */}
        <div className="bg-blue-900 text-white py-16 text-center">
            <div className="container mx-auto px-4">
                <h2 className="text-2xl font-bold mb-4">Join Our Journey</h2>
                <p className="mb-8 max-w-2xl mx-auto">We’re constantly evolving. Whether you’re a startup or an enterprise, Insyver is here to help you succeed.</p>
                <button onClick={() => setPage('contact')} className="bg-white text-blue-900 px-8 py-3 rounded-lg font-bold hover:bg-slate-100">Work With Us</button>
            </div>
        </div>
    </div>
);

export default AboutPage;