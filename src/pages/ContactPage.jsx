import React, { useState } from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyInfo';
import { SERVICES_DATA } from '../data/services';
import { SERVICE_ID, TEMPLATE_ID, PUBLIC_KEY, GOOGLE_SCRIPT_URL } from '../data/emailConfig';
import emailjs from '@emailjs/browser'; // 👈 IMPORT THIS

const ContactPage = () => {
    const [formData, setFormData] = useState({
        user_name: '',
        user_email: '',
        user_phone: '',
        service_type: 'ICT Infrastructure',
        message: ''
    });
    const [status, setStatus] = useState(null);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // const handleSubmit = (e) => {
    //     e.preventDefault();
    //     setStatus('sending');

    //     // EmailJS Integration Logic
    //     if (window.emailjs) {
    //         window.emailjs.send(SERVICE_ID, TEMPLATE_ID, {
    //             from_name: formData.user_name,
    //             from_email: formData.user_email,
    //             phone: formData.user_phone,
    //             service: formData.service_type,
    //             message: formData.message,
    //             to_name: "Insyver Team"
    //         })
    //             .then(() => {
    //                 setStatus('success');
    //                 setFormData({ user_name: '', user_email: '', user_phone: '', service_type: 'ICT Infrastructure', message: '' });
    //             })
    //             .catch((err) => {
    //                 console.error('EmailJS Error:', err);
    //                 setStatus('error');
    //             });
    //     } else {
    //         // Fallback for demo preview
    //         setTimeout(() => {
    //             console.log("Form Data Submitted (Mock):", formData);
    //             setStatus('success');
    //             setFormData({ user_name: '', user_email: '', user_phone: '', service_type: 'ICT Infrastructure', message: '' });
    //         }, 1500);
    //     }
    // };

    // new handleSubmit with emailjs imported
    // const handleSubmit = (e) => {
    //     e.preventDefault();
    //     setStatus('sending');

    //     // Prepare the data to match your EmailJS Template variables
    //     const templateParams = {
    //         from_name: formData.user_name,
    //         from_email: formData.user_email,
    //         phone: formData.user_phone,
    //         service: formData.service_type,
    //         message: formData.message,
    //         to_name: "Insyver Team"
    //     };

    //     // Send the email
    //     emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY)
    //         .then((response) => {
    //             console.log('SUCCESS!', response.status, response.text);
    //             setStatus('success');
    //             setFormData({
    //                 user_name: '',
    //                 user_email: '',
    //                 user_phone: '',
    //                 service_type: 'ICT Infrastructure',
    //                 message: ''
    //             });
    //         }, (err) => {
    //             console.error('FAILED...', err);
    //             setStatus('error');
    //         });
    // };

    // new handlesubmit with both emailjs and google sheet update
    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('sending');

        // 1. Prepare Google Sheet Data
        const sheetData = new FormData();
        sheetData.append('user_name', formData.user_name);
        sheetData.append('user_email', formData.user_email);
        sheetData.append('user_phone', formData.user_phone);
        sheetData.append('service_type', formData.service_type);
        sheetData.append('message', formData.message);

        // 2. Prepare Email Data
        const emailParams = {
            from_name: formData.user_name,
            from_email: formData.user_email,
            phone: formData.user_phone,
            service: formData.service_type,
            message: formData.message,
            to_name: "Insyver Team"
        };

        try {
            // 3. Send Both Simultaneously
            await Promise.all([
                fetch(GOOGLE_SCRIPT_URL, {
                    method: 'POST',
                    body: sheetData,
                    mode: 'no-cors'
                }),
                emailjs.send(SERVICE_ID, TEMPLATE_ID, emailParams, PUBLIC_KEY)
            ]);

            // 4. Success
            setStatus('success');
            setFormData({
                user_name: '',
                user_email: '',
                user_phone: '',
                service_type: 'ICT Infrastructure',
                message: ''
            });

        } catch (error) {
            console.error("Error:", error);
            setStatus('error');
        }
    };
    return (
        <div className="animate-fade-in">
            {/* Load EmailJS Script dynamically */}
            {/* <div dangerouslySetInnerHTML={{
                __html: `
        <script type="text/javascript" src="https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js"></script>
        <script type="text/javascript">
           (function(){
              if(window.emailjs) emailjs.init("${PUBLIC_KEY}");
           })();
        </script>
       `}} /> */}

            <div className="bg-slate-900 text-white py-20">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl font-bold mb-4">Get in Touch</h1>
                    <p className="max-w-2xl mx-auto text-blue-200">We’d love to hear from you! Reach out for consultations, support, or general inquiries.</p>
                </div>
            </div>

            <div className="container mx-auto px-4 py-20">
                <div className="grid md:grid-cols-2 gap-12">
                    {/* Contact Info */}
                    <div>
                        <h2 className="text-2xl font-bold text-slate-900 mb-6">Contact Information</h2>
                        <div className="space-y-6 mb-12">
                            <div className="flex items-start">
                                <div className="bg-blue-100 p-3 rounded-lg mr-4 text-blue-600"><MapPin /></div>
                                <div>
                                    <h4 className="font-bold text-slate-800">Our Office</h4>
                                    <p className="text-slate-600 text-sm">{COMPANY_INFO.address}</p>
                                </div>
                            </div>
                            <div className="flex items-start">
                                <div className="bg-blue-100 p-3 rounded-lg mr-4 text-blue-600"><Phone /></div>
                                <div>
                                    <h4 className="font-bold text-slate-800">Phone</h4>
                                    <p className="text-slate-600 text-sm">{COMPANY_INFO.phone}</p>
                                </div>
                            </div>
                            <div className="flex items-start">
                                <div className="bg-blue-100 p-3 rounded-lg mr-4 text-blue-600"><Mail /></div>
                                <div>
                                    <h4 className="font-bold text-slate-800">Email</h4>
                                    <p className="text-slate-600 text-sm">{COMPANY_INFO.email}</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                            <h4 className="font-bold text-slate-800 mb-2">Business Hours</h4>
                            <div className="flex justify-between text-sm text-slate-600 mb-1"><span>Mon - Fri:</span> <span>9:00 AM - 6:00 PM</span></div>
                            <div className="flex justify-between text-sm text-slate-600 mb-1"><span>Saturday:</span> <span>10:00 AM - 4:00 PM</span></div>
                            <div className="flex justify-between text-sm text-slate-600"><span>Sunday:</span> <span>Emergency Support Only</span></div>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="bg-white shadow-xl rounded-2xl p-8 border border-slate-100">
                        <h2 className="text-2xl font-bold text-slate-900 mb-6">Send us a Message</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                                <input
                                    required
                                    name="user_name"
                                    value={formData.user_name}
                                    onChange={handleChange}
                                    type="text"
                                    className="w-full border border-slate-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                    placeholder="John Doe"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                                <input
                                    required
                                    name="user_email"
                                    value={formData.user_email}
                                    onChange={handleChange}
                                    type="email"
                                    className="w-full border border-slate-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                    placeholder="john@company.com"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
                                <input
                                    required
                                    name="user_phone"
                                    value={formData.user_phone}
                                    onChange={handleChange}
                                    type="tel"
                                    className="w-full border border-slate-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                    placeholder="+91 98765 43210"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Service Interest</label>
                                <select
                                    name="service_type"
                                    value={formData.service_type}
                                    onChange={handleChange}
                                    className="w-full border border-slate-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                >
                                    {SERVICES_DATA.map(s => <option key={s.id} value={s.title}>{s.title}</option>)}
                                    <option value="Other">Other / General Inquiry</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Message</label>
                                <textarea
                                    required
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows="4"
                                    className="w-full border border-slate-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                    placeholder="Tell us about your project..."
                                ></textarea>
                            </div>

                            <button
                                disabled={status === 'sending'}
                                type="submit"
                                className={`w-full text-white font-bold py-3 rounded-lg transition shadow-lg ${status === 'sending' ? 'bg-slate-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}`}
                            >
                                {status === 'sending' ? 'Sending...' : 'Request Consultation'}
                            </button>

                            {status === 'success' && (
                                <div className="bg-green-100 text-green-700 p-3 rounded-lg text-center text-sm">
                                    Message sent successfully! We will contact you within 24 hours.
                                </div>
                            )}
                            {status === 'error' && (
                                <div className="bg-red-100 text-red-700 p-3 rounded-lg text-center text-sm">
                                    Something went wrong. Please try emailing us directly.
                                </div>
                            )}
                        </form>
                    </div>
                </div>

                {/* Map Embed */}
                <div className="mt-20 rounded-2xl overflow-hidden shadow-lg h-96 bg-slate-200">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3506.877607730996!2d77.0134!3d28.4601!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDI3JzM2LjQiTiA3N8KwMDAnNDguMiJF!5e0!3m2!1sen!2sin!4v1630000000000!5m2!1sen!2sin"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        title="Insyver Location"
                    ></iframe>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;