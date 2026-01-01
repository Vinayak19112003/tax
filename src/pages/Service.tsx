import React from 'react';
import { CheckCircle2, FileText, Briefcase, ShieldCheck, Landmark, Scale, FileBarChart } from 'lucide-react';
import { Link } from 'react-router-dom';

const ServiceItem = ({ icon: Icon, title, description, features }: any) => (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-8 mb-8 hover:shadow-md transition-all">
        <div className="flex flex-col md:flex-row gap-8">
            <div className="md:w-1/3">
                <div className="bg-orange-50 w-16 h-16 rounded-lg flex items-center justify-center mb-6 text-accent">
                    <Icon size={32} />
                </div>
                <h3 className="text-2xl font-bold text-primary mb-4">{title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{description}</p>
                <Link to="/contact" className="bg-accent text-primary px-6 py-2.5 rounded font-bold text-sm hover:bg-yellow-400 transition-colors inline-block">
                    Get Started →
                </Link>
            </div>
            <div className="md:w-2/3 bg-gray-50 rounded-xl p-8 border border-gray-100">
                <h4 className="font-bold text-primary mb-6">What's Included</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {features.map((feature: string, idx: number) => (
                        <div key={idx} className="flex items-start space-x-3">
                            <CheckCircle2 className="text-accent mt-0.5 flex-shrink-0" size={18} />
                            <span className="text-gray-600 text-sm">{feature}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </div>
);

const Service = () => {
    const services = [
        {
            icon: FileText, // GST
            title: "GST Services",
            description: "Complete GST solutions from registration to return filing and compliance management.",
            features: [
                "GST Registration",
                "GST Return Filing (GSTR-1, GSTR-3B, Annual)",
                "GST Reconciliation",
                "GST Audit & Assessment",
                "E-Way Bill Generation",
                "Input Tax Credit Management"
            ]
        },
        {
            icon: Landmark, // Income Tax
            title: "Income Tax Services",
            description: "Comprehensive income tax services for individuals, businesses, and corporations.",
            features: [
                "ITR Filing (Salaried, Business)",
                "Tax Planning & Advisory",
                "TDS Return Filing",
                "Response to IT Notices",
                "Advance Tax Calculation",
                "Capital Gains Assessment"
            ]
        },
        {
            icon: Briefcase, // Business Reg
            title: "Business Registration Services",
            description: "End-to-end business registration and incorporation services.",
            features: [
                "Private Limited Company Registration",
                "LLP Registration",
                "Partnership Firm Registration",
                "One Person Company (OPC)",
                "Trust / NGO / Section 8 Company",
                "Startup India Registration"
            ]
        },
        {
            icon: Scale, // Licensing
            title: "Licensing & Compliance Services",
            description: "Stay compliant with all statutory and regulatory requirements.",
            features: [
                "Shops & Establishment License",
                "FSSAI (Food) License",
                "Labour Law Compliance",
                "Import Export Code (IEC)",
                "Professional Tax Registration",
                "MSME / Udyam Registration"
            ]
        },
        {
            icon: ShieldCheck, // Trademark
            title: "Trademark & IP Services",
            description: "Protect your brand identity with our intellectual property services.",
            features: [
                "Trademark Search & Registration",
                "Copyright Registration",
                "Trademark Objection Reply",
                "Trademark Renewal",
                "Patent Services",
                "Brand Protection Strategy"
            ]
        },
        {
            icon: FileBarChart, // Accounting
            title: "Accounting Services",
            description: "Professional accounting and bookkeeping services for your business.",
            features: [
                "Bookkeeping & Ledger Maintenance",
                "Financial Statement Preparation",
                "Payroll Management",
                "Bank Reconciliation",
                "Inventory Management",
                "Virtual CFO Services"
            ]
        },
        {
            icon: CheckCircle2, // Audit
            title: "Audit Services",
            description: "Comprehensive audit services by certified professionals.",
            features: [
                "Statutory Audit",
                "Internal Audit",
                "Tax Audit",
                "Stock Audit",
                "Due Diligence",
                "Forensic Audit"
            ]
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-primary text-white pt-24 pb-20 relative overflow-hidden">
                <div className="container mx-auto px-4 text-center relative z-10">
                    <div className="inline-block bg-accent/10 border border-accent/20 text-accent px-4 py-1.5 rounded text-sm font-semibold mb-6 tracking-wide uppercase">
                        Our Services
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold mb-6">
                        Comprehensive Business & <span className="text-accent">Tax Solutions</span>
                    </h1>
                    <p className="text-gray-300 max-w-2xl mx-auto text-lg">
                        From tax filing to business registration, we provide end-to-end services to help your business stay compliant and grow.
                    </p>
                </div>
                {/* Abstract shapes */}
                <div className="absolute top-0 left-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl translate-x-1/3 translate-y-1/3"></div>
            </div>

            {/* Services List */}
            <div className="container mx-auto px-4 py-20 -mt-10 relative z-20">
                {services.map((service, index) => (
                    <ServiceItem key={index} {...service} />
                ))}

                {/* Call to Action Box */}
                <div className="bg-white rounded-2xl shadow-lg p-12 text-center mt-12">
                    <h2 className="text-3xl font-serif font-bold text-primary mb-4">Need a Custom Solution?</h2>
                    <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                        Every business is unique. Contact us to discuss your specific requirements and get a tailored solution.
                    </p>
                    <Link to="/contact" className="bg-accent text-primary px-8 py-3.5 rounded font-bold hover:bg-yellow-400 transition-colors inline-flex items-center">
                        Schedule a Consultation →
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Service;
