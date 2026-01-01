import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const reasons = [
    "Tailored financial strategies aligned with your unique business goals.",
    "Deep industry expertise across multiple sectors.",
    "Proactive approach to risk management and compliance.",
    "Dedicated team committed to your long-term success."
];

const WhyChooseUs = () => {
    return (
        <section className="py-20 bg-primary text-white">
            <div className="container mx-auto px-4 md:px-0">
                <div className="flex flex-col lg:flex-row items-center gap-12">
                    <div className="lg:w-1/2">
                        <div className="inline-block bg-accent/20 text-accent px-4 py-1 rounded-full text-sm font-semibold mb-4 border border-accent/30">
                            Why Partner With Us?
                        </div>
                        <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6 leading-tight">
                            Unlocking Potential, <br /> Delivering Results.
                        </h2>
                        <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                            We go beyond traditional accounting. We act as your strategic partner, providing the insights and guidance you need to make informed decisions and drive growth.
                        </p>
                        <ul className="space-y-4">
                            {reasons.map((reason, index) => (
                                <li key={index} className="flex items-start space-x-3">
                                    <CheckCircle2 className="text-accent mt-1 flex-shrink-0" size={24} />
                                    <span className="text-lg">{reason}</span>
                                </li>
                            ))}
                        </ul>
                        <button className="mt-10 bg-accent text-primary px-8 py-3.5 rounded font-bold hover:bg-yellow-400 transition-colors">
                            Discover Our Approach
                        </button>
                    </div>
                    <div className="lg:w-1/2 relative">
                        <div className="relative rounded-lg overflow-hidden border-4 border-gray-700 shadow-2xl">
                            {/* Placeholder for an image - using a colored div or generic business URL if allowed, but sticking to div for now as per instructions usually avoiding external assets unless generated */}
                            <div className="bg-gray-800 h-96 flex items-center justify-center">
                                <span className="text-gray-500 font-serif text-2xl">Business Meeting Image</span>
                            </div>
                        </div>
                        {/* Decorative Element */}
                        <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent/10 rounded-full blur-2xl"></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
