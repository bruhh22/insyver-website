// import React from 'react';

// const LegalPage = ({ type }) => {
//     const content = {
//         privacy: {
//             title: "Privacy Policy",
//             text: "At Insyver Technologies, we value your privacy. We collect basic personal info (name, email) for service delivery. We protect this data with SSL encryption and do not sell it to third parties. Last updated: Nov 2025."
//         },
//         terms: {
//             title: "Terms of Service",
//             text: "By using our services, you agree to payment terms (Net 30) and responsible use. Intellectual property created by Insyver remains ours until payment. We are not liable for incidental damages."
//         },
//         cookies: {
//             title: "Cookie Policy",
//             text: "We use essential and analytics cookies to improve user experience. You can disable cookies in your browser settings. By continuing to use our site, you consent to this policy."
//         }
//     };

//     const data = content[type];

//     return (
//         <div className="container mx-auto px-4 py-20 animate-fade-in max-w-3xl">
//             <h1 className="text-3xl font-bold text-slate-900 mb-6 border-b pb-4">{data.title}</h1>
//             <div className="prose prose-slate">
//                 <p className="text-slate-700 leading-relaxed mb-4">{data.text}</p>
//                 <p className="text-sm text-slate-500 mt-8">For full details or legal inquiries, please contact info@insyvertechnologies.com.</p>
//             </div>
//         </div>
//     );
// };

// export default LegalPage;


import React, { useEffect } from 'react';

const LegalPage = ({ type }) => {

    // Scroll to top when the legal page type changes
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [type]);

    const content = {
        privacy: {
            title: "Privacy Policy",
            lastUpdated: "November 2025",
            body: (
                <>
                    <p className="mb-4">
                        At Insyver Technologies (OPC) Pvt. Ltd., accessible from www.insyvertechnologies.com,
                        we value your privacy and are committed to protecting your personal data. This Privacy Policy
                        outlines how we collect, use, store, and protect your information when you interact with our
                        website, services, or communications.
                    </p>

                    <h2 className="text-xl font-bold text-slate-800 mt-8 mb-4">1. Information We Collect</h2>

                    <h3 className="font-bold text-slate-800 mt-4 mb-2">a. Personal Information</h3>
                    <p className="mb-2">We may collect personal data when you fill out a contact form, subscribe to newsletters, or request a quote.</p>
                    <ul className="list-disc pl-5 mb-4 space-y-1">
                        <li>Full name</li>
                        <li>Email address</li>
                        <li>Phone number</li>
                        <li>Company name and designation</li>
                        <li>Business requirements or message content</li>
                    </ul>

                    <h3 className="font-bold text-slate-800 mt-4 mb-2">b. Technical Information</h3>
                    <p className="mb-2">Automatically collected when you use our site:</p>
                    <ul className="list-disc pl-5 mb-4 space-y-1">
                        <li>IP address and browser details</li>
                        <li>Operating system and device information</li>
                        <li>Pages visited, time spent, and referring URLs</li>
                        <li>Cookies and similar technologies</li>
                    </ul>

                    <h3 className="font-bold text-slate-800 mt-4 mb-2">c. Business Information</h3>
                    <p className="mb-2">When you engage with our services:</p>
                    <ul className="list-disc pl-5 mb-4 space-y-1">
                        <li>Company profile and requirements</li>
                        <li>Service preferences</li>
                        <li>Payment and invoicing data (where applicable)</li>
                    </ul>

                    <h2 className="text-xl font-bold text-slate-800 mt-8 mb-4">2. How We Use Your Information</h2>
                    <ul className="list-disc pl-5 mb-4 space-y-1">
                        <li>Service delivery and project execution</li>
                        <li>Communication and support</li>
                        <li>Improving our website and services</li>
                        <li>Marketing (only with your consent)</li>
                        <li>Legal and compliance obligations</li>
                    </ul>

                    <h2 className="text-xl font-bold text-slate-800 mt-8 mb-4">3. How We Protect Your Data</h2>
                    <p className="mb-2">We implement industry-standard security measures:</p>
                    <ul className="list-disc pl-5 mb-4 space-y-1">
                        <li>SSL encryption for all transmitted data</li>
                        <li>Firewall and access control systems</li>
                        <li>Periodic security audits and monitoring</li>
                        <li>Limited employee access to sensitive data</li>
                    </ul>

                    <h2 className="text-xl font-bold text-slate-800 mt-8 mb-4">4. Cookies and Tracking</h2>
                    <p className="mb-4">
                        We use cookies to enhance user experience and analytics. You can manage or disable cookies
                        in your browser settings. For details, refer to our Cookie Policy.
                    </p>

                    <h2 className="text-xl font-bold text-slate-800 mt-8 mb-4">5. Data Sharing & Third Parties</h2>
                    <p className="mb-2">We do not sell or rent your information. We may share limited data only with:</p>
                    <ul className="list-disc pl-5 mb-4 space-y-1">
                        <li>Authorized service providers assisting in operations (e.g., hosting, analytics)</li>
                        <li>Legal authorities when required by law</li>
                    </ul>
                    <p className="mb-4">All third-party partners comply with our privacy standards.</p>

                    <h2 className="text-xl font-bold text-slate-800 mt-8 mb-4">6. Your Rights</h2>
                    <ul className="list-disc pl-5 mb-4 space-y-1">
                        <li>Request a copy of your data</li>
                        <li>Ask for correction or deletion</li>
                        <li>Withdraw consent for marketing</li>
                        <li>File a complaint about data misuse</li>
                    </ul>

                    <h2 className="text-xl font-bold text-slate-800 mt-8 mb-4">7. Retention Policy</h2>
                    <p className="mb-4">
                        Your information is retained only as long as necessary to fulfill the purpose it was collected for,
                        or as required by applicable law.
                    </p>

                    <h2 className="text-xl font-bold text-slate-800 mt-8 mb-4">8. Policy Updates</h2>
                    <p className="mb-4">
                        This Privacy Policy may be updated periodically. Changes will be reflected with a revised
                        “Last Updated” date.
                    </p>

                    <div className="bg-slate-50 p-6 rounded-lg border border-slate-200 mt-8">
                        <h3 className="font-bold text-slate-900 mb-2">Contact Us</h3>
                        <p className="text-sm mb-1">If you have questions about privacy or data use, please reach us at:</p>
                        <p className="text-sm font-bold">Insyver Technologies (OPC) Pvt. Ltd.</p>
                        <p className="text-sm">P. NO-02, Laxman Vihar, Phase II, New Colony, Gurgaon-122001, Haryana</p>
                        <p className="text-sm mt-2">📩 info@insyvertechnologies.com</p>
                    </div>
                </>
            )
        },
        terms: {
            title: "Terms of Service",
            lastUpdated: "November 2025",
            body: (
                <>
                    <p className="mb-4">
                        Welcome to Insyver Technologies (OPC) Pvt. Ltd. By accessing or using our website, products,
                        or services, you agree to the following terms and conditions. Please read carefully.
                    </p>

                    <h2 className="text-xl font-bold text-slate-800 mt-8 mb-4">1. Acceptance of Terms</h2>
                    <p className="mb-4">
                        Your use of our website or services signifies your agreement to comply with these Terms of Service.
                        If you do not agree, please discontinue use immediately.
                    </p>

                    <h2 className="text-xl font-bold text-slate-800 mt-8 mb-4">2. Scope of Services</h2>
                    <p className="mb-4">
                        We offer ICT, Cloud, Cybersecurity, Web Development, and Consulting services as described on our
                        official website. Each engagement or project is governed by a mutually signed Service Agreement
                        or Proposal Document.
                    </p>

                    <h2 className="text-xl font-bold text-slate-800 mt-8 mb-4">3. User Responsibilities</h2>
                    <p className="mb-2">When using our services, you agree to:</p>
                    <ul className="list-disc pl-5 mb-4 space-y-1">
                        <li>Provide accurate and current information</li>
                        <li>Maintain confidentiality of login credentials (if applicable)</li>
                        <li>Refrain from any misuse, hacking, or illegal use of our platforms</li>
                    </ul>
                    <p className="mb-4">Any violation may result in termination of access or legal action.</p>

                    <h2 className="text-xl font-bold text-slate-800 mt-8 mb-4">4. Payment Terms</h2>
                    <ul className="list-disc pl-5 mb-4 space-y-1">
                        <li>All payments must follow the agreed-upon milestone or billing schedule.</li>
                        <li>Invoices are payable within 30 days of issue unless otherwise stated.</li>
                        <li>Development or consulting fees are non-refundable once work begins.</li>
                        <li>Late payments may incur applicable interest charges.</li>
                    </ul>

                    <h2 className="text-xl font-bold text-slate-800 mt-8 mb-4">5. Intellectual Property</h2>
                    <p className="mb-4">
                        All materials, designs, content, code, and intellectual assets produced or displayed by Insyver
                        Technologies are protected under copyright and remain the property of the company unless explicitly
                        transferred via contract. Clients retain ownership of their data and final deliverables upon full payment.
                    </p>

                    <h2 className="text-xl font-bold text-slate-800 mt-8 mb-4">6. Limitation of Liability</h2>
                    <p className="mb-2">Insyver Technologies shall not be liable for:</p>
                    <ul className="list-disc pl-5 mb-4 space-y-1">
                        <li>Indirect, incidental, or consequential damages</li>
                        <li>Loss of data or profits due to system downtime, third-party failures, or misuse</li>
                    </ul>
                    <p className="mb-4">Our total liability shall not exceed the amount paid for the specific service rendered.</p>

                    <h2 className="text-xl font-bold text-slate-800 mt-8 mb-4">7. Confidentiality</h2>
                    <p className="mb-4">
                        Both parties agree to maintain strict confidentiality of proprietary or sensitive information
                        shared during the course of the project.
                    </p>

                    <h2 className="text-xl font-bold text-slate-800 mt-8 mb-4">8. Termination</h2>
                    <p className="mb-2">We reserve the right to suspend or terminate services if:</p>
                    <ul className="list-disc pl-5 mb-4 space-y-1">
                        <li>Payment terms are violated</li>
                        <li>Security breaches or misuse are detected</li>
                        <li>Legal or compliance concerns arise</li>
                    </ul>

                    <h2 className="text-xl font-bold text-slate-800 mt-8 mb-4">9. External Links</h2>
                    <p className="mb-4">
                        Our website may contain links to third-party sites. We are not responsible for their content,
                        policies, or practices.
                    </p>

                    <h2 className="text-xl font-bold text-slate-800 mt-8 mb-4">10. Governing Law & Jurisdiction</h2>
                    <p className="mb-4">
                        These terms are governed by the laws of India, with jurisdiction in Gurgaon, Haryana.
                    </p>

                    <div className="bg-slate-50 p-6 rounded-lg border border-slate-200 mt-8">
                        <h3 className="font-bold text-slate-900 mb-2">Contact for Legal Queries</h3>
                        <p className="text-sm">📩 info@insyvertechnologies.com</p>
                        <p className="text-sm">📞 +91 98992 13865</p>
                    </div>
                </>
            )
        },
        cookies: {
            title: "Cookie Policy",
            lastUpdated: "November 2025",
            body: (
                <>
                    <p className="mb-4">
                        At Insyver Technologies (OPC) Pvt. Ltd., we use cookies to improve website functionality,
                        enhance user experience, and analyze traffic.
                    </p>

                    <h2 className="text-xl font-bold text-slate-800 mt-8 mb-4">1. What Are Cookies?</h2>
                    <p className="mb-4">
                        Cookies are small text files stored on your browser when you visit our site. They help remember
                        preferences, analyze traffic, and ensure smooth operation.
                    </p>

                    <h2 className="text-xl font-bold text-slate-800 mt-8 mb-4">2. Types of Cookies We Use</h2>
                    <ul className="list-disc pl-5 mb-4 space-y-2">
                        <li><span className="font-bold">Essential Cookies:</span> Required for core site functionality (e.g., navigation, security).</li>
                        <li><span className="font-bold">Analytics Cookies:</span> Help us understand visitor behavior and website performance.</li>
                        <li><span className="font-bold">Functional Cookies:</span> Remember user preferences for improved usability.</li>
                        <li><span className="font-bold">Third-Party Cookies:</span> May include analytics tools (e.g., Google Analytics) or embedded content.</li>
                    </ul>

                    <h2 className="text-xl font-bold text-slate-800 mt-8 mb-4">3. Managing Cookies</h2>
                    <p className="mb-4">
                        You can manage or disable cookies in your browser settings. However, disabling essential cookies
                        may impact website functionality.
                    </p>

                    <h2 className="text-xl font-bold text-slate-800 mt-8 mb-4">4. Third-Party Services</h2>
                    <p className="mb-2">We may use:</p>
                    <ul className="list-disc pl-5 mb-4 space-y-1">
                        <li>Google Analytics for traffic monitoring</li>
                        <li>Social media plugins for sharing content</li>
                        <li>CDN services for optimized delivery</li>
                    </ul>
                    <p className="mb-4">Each third party maintains its own privacy policy.</p>

                    <h2 className="text-xl font-bold text-slate-800 mt-8 mb-4">5. Consent</h2>
                    <p className="mb-4">
                        By using our website, you consent to our use of cookies in accordance with this policy.
                        You may withdraw consent at any time through cookie preferences or browser settings.
                    </p>

                    <h2 className="text-xl font-bold text-slate-800 mt-8 mb-4">6. Policy Updates</h2>
                    <p className="mb-4">
                        We may modify this Cookie Policy periodically. The latest version will always be available on our website.
                    </p>

                    <div className="bg-slate-50 p-6 rounded-lg border border-slate-200 mt-8">
                        <h3 className="font-bold text-slate-900 mb-2">Contact</h3>
                        <p className="text-sm mb-1">For any cookie or privacy concerns:</p>
                        <p className="text-sm">📩 info@insyvertechnologies.com</p>
                        <p className="text-sm">📞 +91 98992 13865</p>
                    </div>
                </>
            )
        }
    };

    const data = content[type] || content.privacy; // Default to privacy if type is undefined

    return (
        <div className="container mx-auto px-4 py-20 animate-fade-in max-w-4xl">
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">{data.title}</h1>
            <p className="text-slate-500 mb-8 border-b pb-6">Last Updated: {data.lastUpdated}</p>

            <div className="prose prose-slate prose-lg max-w-none text-slate-700 leading-relaxed">
                {data.body}
            </div>
        </div>
    );
};

export default LegalPage;