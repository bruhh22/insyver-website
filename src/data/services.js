import React from 'react';
import { Server, Cloud, Shield, Code, Database, Headphones } from 'lucide-react';

export const SERVICES_DATA = [
    {
        id: 1,
        title: "Enterprise Network & ICT Infrastructure",
        icon: <Server className="w-8 h-8 text-blue-600" />,
        desc: "Build robust, scalable, and secure network systems. Includes LAN/WAN design, data centers, server architecture, and infrastructure deployment.",
        details: "We design, deploy, and manage high-performance networks that support the evolving needs of modern enterprises."
    },
    {
        id: 2,
        title: "Cloud Solutions & Hosting",
        icon: <Cloud className="w-8 h-8 text-blue-600" />,
        desc: "Adopting the cloud with confidence. Migration, hosting, and multi-cloud management strategies that reduce cost and improve flexibility.",
        details: "Public, private, and hybrid cloud design with AWS, Azure, and Google Cloud migration expertise."
    },
    {
        id: 3,
        title: "Cybersecurity & Ethical Hacking",
        icon: <Shield className="w-8 h-8 text-blue-600" />,
        desc: "Stay ahead of cyber threats. VAPT, ethical hacking simulations, and security auditing to protect your digital ecosystem 24/7.",
        details: "Vulnerability assessment, penetration testing, and ISO 27001 compliance audits."
    },
    {
        id: 4,
        title: "Web & Mobile App Development",
        icon: <Code className="w-8 h-8 text-blue-600" />,
        desc: "From sleek websites to scalable enterprise apps. Full-stack development (React, Node, Laravel) and native mobile apps.",
        details: "Modern, responsive designs with optimized speed and SEO readiness."
    },
    {
        id: 5,
        title: "Data Analytics & ERP/CRM",
        icon: <Database className="w-8 h-8 text-blue-600" />,
        desc: "Unlock insights. Power BI dashboards, ERP integration, and predictive models to help organizations make smarter decisions.",
        details: "Turn raw data into real business intelligence with unified data ecosystems."
    },
    {
        id: 6,
        title: "Managed IT Services",
        icon: <Headphones className="w-8 h-8 text-blue-600" />,
        desc: "Focus on your business, we manage your tech. 24/7 monitoring, maintenance, helpdesk support, and disaster recovery.",
        details: "Proactive approach ensuring your systems never sleep—even when you do."
    }
];