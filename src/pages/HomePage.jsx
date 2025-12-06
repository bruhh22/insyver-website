import React from 'react';
import { Server, ArrowRight, CheckCircle } from 'lucide-react';
import ServiceCard from '../components/ServiceCard';
import FAQItem from '../components/FAQItem';
import { SERVICES_DATA } from '../data/services';

const HomePage = ({ setPage }) => (
    <div className="animate-fade-in">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white py-20 lg:py-32 overflow-hidden">
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/circuit-board.png')]"></div>
            <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-3xl mx-auto text-center">
                    <span className="inline-block py-1 px-3 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-200 text-sm font-semibold mb-6">
                        Intelligent Systems. Ever Evolving.
                    </span>
                    <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                        Transforming businesses through <span className="text-blue-400">intelligent technology</span> solutions.
                    </h1>
                    <p className="text-lg md:text-xl text-slate-300 mb-8 leading-relaxed">
                        Your trusted partner for digital excellence, infrastructure modernization, and enterprise innovation — in Gurgaon, Delhi NCR, and beyond.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <button
                            onClick={() => setPage('contact')}
                            className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-lg font-bold text-lg transition shadow-lg hover:shadow-blue-500/50"
                        >
                            Get Free Consultation
                        </button>
                        <button
                            onClick={() => setPage('services')}
                            className="bg-transparent border border-white/30 hover:bg-white/10 text-white px-8 py-4 rounded-lg font-bold text-lg transition"
                        >
                            Explore Services
                        </button>
                    </div>
                </div>
            </div>
        </section>

        {/* About Preview */}
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row items-center gap-12">
                    <div className="md:w-1/2">
                        <div className="bg-slate-100 rounded-2xl p-8 h-80 flex items-center justify-center relative overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-tr from-blue-100 to-slate-50 opacity-50"></div>
                            <Server size={120} className="text-blue-200" />
                            <div className="absolute bottom-4 left-4 bg-white p-4 rounded-xl shadow-lg max-w-xs">
                                <p className="font-bold text-slate-800">ISO-Compliant</p>
                                <p className="text-xs text-slate-500">Security Protocols</p>
                            </div>
                        </div>
                    </div>
                    <div className="md:w-1/2">
                        <h2 className="text-3xl font-bold text-slate-900 mb-6">About Insyver Technologies</h2>
                        <p className="text-slate-600 mb-4 leading-relaxed">
                            Founded in Gurgaon, Insyver Technologies (OPC) Pvt. Ltd. is redefining how businesses evolve through intelligent, secure, and scalable digital systems.
                        </p>
                        <p className="text-slate-600 mb-6 leading-relaxed">
                            We specialize in ICT infrastructure, cybersecurity, cloud solutions, and enterprise-grade software, delivering customized technologies that fuel sustainable growth.
                        </p>
                        <button
                            onClick={() => setPage('about')}
                            className="text-blue-600 font-bold flex items-center hover:text-blue-800 transition"
                        >
                            Learn More About Us <ArrowRight size={18} className="ml-2" />
                        </button>
                    </div>
                </div>
            </div>
        </section>

        {/* Services Overview */}
        <section className="py-20 bg-slate-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-slate-900 mb-4">Comprehensive Digital Solutions</h2>
                    <p className="text-slate-600 max-w-2xl mx-auto">
                        From infrastructure to innovation — we provide end-to-end ICT and digital transformation services built for scalability, performance, and security.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {SERVICES_DATA.map((service) => (
                        <ServiceCard key={service.id} service={service} setPage={setPage} />
                    ))}
                </div>
            </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20 bg-blue-900 text-white">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-3xl font-bold mb-6">Why Choose Insyver Technologies</h2>
                        <div className="space-y-4">
                            {[
                                "Certified experts in ICT, Cloud, and Cybersecurity",
                                "End-to-end digital transformation partner",
                                "Scalable and secure technology frameworks",
                                "24/7 support and proactive management",
                                "Proven track record across industries"
                            ].map((item, idx) => (
                                <div key={idx} className="flex items-center">
                                    <CheckCircle className="text-green-400 mr-3 flex-shrink-0" />
                                    <span>{item}</span>
                                </div>
                            ))}
                        </div>
                        <p className="mt-8 italic text-blue-200">"We don’t just implement technology — we engineer progress."</p>
                    </div>
                    <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-sm border border-white/10">
                        <h3 className="text-xl font-bold mb-4">Ready to transform?</h3>
                        <p className="mb-6 text-blue-100">Get a detailed project proposal within 24 hours from our certified professionals.</p>
                        <button
                            onClick={() => setPage('contact')}
                            className="w-full bg-white text-blue-900 font-bold py-3 rounded-lg hover:bg-blue-50 transition"
                        >
                            Start Your Digital Transformation
                        </button>
                    </div>
                </div>
            </div>
        </section>

        {/* FAQ Snippet */}
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4 max-w-4xl">
                <h2 className="text-3xl font-bold text-slate-900 mb-10 text-center">Frequently Asked Questions</h2>
                <div className="space-y-6">
                    <FAQItem
                        question="Q: What industries do you serve?"
                        answer="We serve clients across IT, finance, manufacturing, healthcare, education, logistics, and government sectors, providing tailor-made digital infrastructure."
                    />
                    <FAQItem
                        question="Q: Do you provide 24/7 technical support?"
                        answer="Yes. Our round-the-clock managed IT support ensures uninterrupted business operations and rapid issue resolution."
                    />
                    <div className="pb-4">
                        {/* Reusing structure for last item manually or via mapping */}
                        <h4 className="font-bold text-lg mb-2 text-slate-800">Q: How do you ensure data security?</h4>
                        <p className="text-slate-600">We follow ISO-compliant, multi-layered cybersecurity protocols — including encryption, access control, and threat detection systems.</p>
                    </div>
                </div>
            </div>
        </section>
    </div>
);

export default HomePage;