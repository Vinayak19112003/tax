import React from 'react';
import { ShieldCheck, BarChart3, PieChart, Landmark, FileText, Briefcase } from 'lucide-react';

const services = [
    {
        icon: <ShieldCheck size={40} />,
        title: "Audit & Assurance",
        description: "Providing independent validation of your financial statements to ensure accuracy and compliance with regulatory standards."
    },
    {
        icon: <BarChart3 size={40} />,
        title: "Tax Strategy",
        description: "Comprehensive tax planning and compliance services designed to minimize liabilities and maximize your financial efficiency."
    },
    {
        icon: <PieChart size={40} />,
        title: "Business Advisory",
        description: "Strategic consulting to help navigate complex business challenges, from mergers and acquisitions to operational improvements."
    },
    {
        icon: <Landmark size={40} />,
        title: "Wealth Management",
        description: "Personalized investment strategies and portfolio management to grow and protect your assets for the future."
    },
    {
        icon: <FileText size={40} />,
        title: "Financial Planning",
        description: "Holistic financial roadmaps tailored to your personal and business goals, ensuring long-term stability."
    },
    {
        icon: <Briefcase size={40} />,
        title: "Risk Management",
        description: "Identifying and mitigating potential risks to safeguard your business operations and capital."
    }
];

const Services = () => {
    return (
        <section className="py-20 bg-gray-50">
            <div className="container mx-auto px-4 md:px-0">
                <div className="text-center mb-16">
                    <h4 className="text-accent font-semibold uppercase tracking-wider mb-2">Our Expertise</h4>
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary">Comprehensive Financial Solutions</h2>
                    <div className="w-24 h-1 bg-accent mx-auto mt-4 rounded"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <div key={index} className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow border-t-4 border-transparent hover:border-accent group">
                            <div className="text-accent mb-6 transform group-hover:scale-110 transition-transform duration-300">
                                {service.icon}
                            </div>
                            <h3 className="text-xl font-bold text-primary mb-4">{service.title}</h3>
                            <p className="text-gray-600 leading-relaxed">
                                {service.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
