import React from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck, Users, Briefcase, FileBarChart, Scale, Landmark, Clock, Award, Headphones } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <>
            {/* Hero Section */}
            <div className="bg-primary text-white pt-24 pb-32 relative overflow-hidden">
                <div className="container mx-auto px-4 relative z-10">
                    <div className="inline-block bg-black/20 border border-white/10 text-accent px-4 py-1.5 rounded-full text-sm font-bold mb-6 tracking-wide">
                        Trusted Tax & Business Consultants
                    </div>

                    <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
                        Your Partner for <span className="text-accent">Financial<br />Success</span> & Business Growth
                    </h1>
                    <p className="text-gray-300 text-lg mb-8 max-w-xl leading-relaxed">
                        Comprehensive tax, accounting, and business registration services tailored for startups, SMEs, and enterprises. Let our experts handle your compliance while you focus on growth.
                    </p>

                    <div className="flex flex-wrap gap-4 mb-12 text-sm font-medium text-gray-300">
                        <div className="flex items-center"><ShieldCheck size={16} className="text-accent mr-2" /> Expert CA & Tax Consultants</div>
                        <div className="flex items-center"><Clock size={16} className="text-accent mr-2" /> 15+ Years of Experience</div>
                        <div className="flex items-center"><Users size={16} className="text-accent mr-2" /> 5000+ Happy Clients</div>
                    </div>

                    <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                        <Link to="/contact" className="bg-accent text-primary px-8 py-3.5 rounded font-bold hover:bg-yellow-400 transition-colors flex items-center justify-center">
                            Get Free Consultation <ArrowRight size={18} className="ml-2" />
                        </Link>
                        <Link to="/services" className="border border-white/20 text-white px-8 py-3.5 rounded font-bold hover:bg-white/10 transition-colors flex items-center justify-center">
                            Explore Services
                        </Link>
                    </div>
                </div>

                {/* Background Graphic - White Curve */}
                <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
                    <svg className="relative block w-full h-16 md:h-24" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
                        <path d="M0,32L1200,100L1200,120L0,120Z" fill="#ffffff" opacity="0.1"></path>
                        <path d="M0,120 C600,60 800,40 1200,100 L1200,120 L0,120 Z" fill="#ffffff"></path>
                    </svg>
                </div>
            </div>

            {/* Services Grid Section */}
            <div className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <div className="inline-block bg-orange-50 text-accent px-4 py-1 rounded-full text-xs font-bold mb-4 uppercase">Our Services</div>
                        <h2 className="text-4xl font-serif font-bold text-primary">Comprehensive Business<br />Solutions</h2>
                        <p className="text-gray-500 mt-4 max-w-2xl mx-auto">From tax filing to business registration, we provide end-to-end services to help your business thrive.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {/* Service Card 1 */}
                        <div className="border border-gray-100 rounded-xl p-8 hover:shadow-xl transition-shadow group">
                            <div className="bg-orange-50 w-14 h-14 rounded-lg flex items-center justify-center text-accent mb-6 group-hover:bg-accent group-hover:text-primary transition-colors">
                                <FileBarChart size={28} />
                            </div>
                            <h3 className="text-xl font-bold text-primary mb-3">GST Services</h3>
                            <p className="text-sm text-gray-500 mb-6 leading-relaxed">Complete GST registration, filing, and compliance services for businesses of all sizes.</p>
                            <Link to="/services" className="text-accent text-sm font-bold flex items-center uppercase tracking-wide hover:underline">Learn More <ArrowRight size={14} className="ml-1" /></Link>
                        </div>

                        {/* Service Card 2 */}
                        <div className="border border-gray-100 rounded-xl p-8 hover:shadow-xl transition-shadow group">
                            <div className="bg-orange-50 w-14 h-14 rounded-lg flex items-center justify-center text-accent mb-6 group-hover:bg-accent group-hover:text-primary transition-colors">
                                <Landmark size={28} />
                            </div>
                            <h3 className="text-xl font-bold text-primary mb-3">Income Tax Services</h3>
                            <p className="text-sm text-gray-500 mb-6 leading-relaxed">Expert income tax planning, return filing, and advisory services for individuals and corporations.</p>
                            <Link to="/services" className="text-accent text-sm font-bold flex items-center uppercase tracking-wide hover:underline">Learn More <ArrowRight size={14} className="ml-1" /></Link>
                        </div>

                        {/* Service Card 3 */}
                        <div className="border border-gray-100 rounded-xl p-8 hover:shadow-xl transition-shadow group">
                            <div className="bg-orange-50 w-14 h-14 rounded-lg flex items-center justify-center text-accent mb-6 group-hover:bg-accent group-hover:text-primary transition-colors">
                                <Briefcase size={28} />
                            </div>
                            <h3 className="text-xl font-bold text-primary mb-3">Business Registration</h3>
                            <p className="text-sm text-gray-500 mb-6 leading-relaxed">Company incorporation, trade license, MSME, and business constitution amendments.</p>
                            <Link to="/services" className="text-accent text-sm font-bold flex items-center uppercase tracking-wide hover:underline">Learn More <ArrowRight size={14} className="ml-1" /></Link>
                        </div>

                        {/* Service Card 4 */}
                        <div className="border border-gray-100 rounded-xl p-8 hover:shadow-xl transition-shadow group">
                            <div className="bg-orange-50 w-14 h-14 rounded-lg flex items-center justify-center text-accent mb-6 group-hover:bg-accent group-hover:text-primary transition-colors">
                                <Scale size={28} />
                            </div>
                            <h3 className="text-xl font-bold text-primary mb-3">Licensing & Compliance</h3>
                            <p className="text-sm text-gray-500 mb-6 leading-relaxed">Shop Act, Labour Law, FSSAI compatibility, and regulatory requirements management.</p>
                            <Link to="/services" className="text-accent text-sm font-bold flex items-center uppercase tracking-wide hover:underline">Learn More <ArrowRight size={14} className="ml-1" /></Link>
                        </div>

                        {/* Service Card 5 */}
                        <div className="border border-gray-100 rounded-xl p-8 hover:shadow-xl transition-shadow group">
                            <div className="bg-orange-50 w-14 h-14 rounded-lg flex items-center justify-center text-accent mb-6 group-hover:bg-accent group-hover:text-primary transition-colors">
                                <ShieldCheck size={28} />
                            </div>
                            <h3 className="text-xl font-bold text-primary mb-3">Trademark Services</h3>
                            <p className="text-sm text-gray-500 mb-6 leading-relaxed">Trademark registration, objection reply, and intellectual property protection for your brand.</p>
                            <Link to="/services" className="text-accent text-sm font-bold flex items-center uppercase tracking-wide hover:underline">Learn More <ArrowRight size={14} className="ml-1" /></Link>
                        </div>

                        {/* Service Card 6 */}
                        <div className="border border-gray-100 rounded-xl p-8 hover:shadow-xl transition-shadow group">
                            <div className="bg-orange-50 w-14 h-14 rounded-lg flex items-center justify-center text-accent mb-6 group-hover:bg-accent group-hover:text-primary transition-colors">
                                <CheckCircle2 size={28} />
                            </div>
                            <h3 className="text-xl font-bold text-primary mb-3">Audit Services</h3>
                            <p className="text-sm text-gray-500 mb-6 leading-relaxed">Statutory, internal, tax, and stock audit services by certified professionals.</p>
                            <Link to="/services" className="text-accent text-sm font-bold flex items-center uppercase tracking-wide hover:underline">Learn More <ArrowRight size={14} className="ml-1" /></Link>
                        </div>
                    </div>

                    <div className="text-center mt-12">
                        <Link to="/services" className="bg-accent text-primary px-8 py-3 rounded font-bold hover:bg-yellow-400 transition-colors inline-block">
                            View All Services →
                        </Link>
                    </div>
                </div>
            </div>

            {/* Why Choose Us Section */}
            <div className="bg-gray-50 py-20">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <div className="inline-block bg-white text-accent px-4 py-1 rounded-full text-xs font-bold mb-4 uppercase border border-gray-100">Why Choose Us</div>
                        <h2 className="text-4xl font-serif font-bold text-primary max-w-2xl mx-auto">Your Trusted Partner For Business Success</h2>
                        <p className="text-gray-500 mt-4 max-w-2xl mx-auto">With over 15 years of experience in tax consulting and business advisory, we have helped thousands of businesses navigate complex regulatory requirements.</p>
                    </div>

                    {/* Stats Row */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-16">
                        <div className="bg-white p-6 rounded-xl shadow-sm text-center">
                            <div className="text-3xl font-bold text-accent mb-1">15+</div>
                            <div className="text-xs text-gray-500 font-bold uppercase">Years Experience</div>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-sm text-center">
                            <div className="text-3xl font-bold text-accent mb-1">5000+</div>
                            <div className="text-xs text-gray-500 font-bold uppercase">Happy Clients</div>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-sm text-center">
                            <div className="text-3xl font-bold text-accent mb-1">100%</div>
                            <div className="text-xs text-gray-500 font-bold uppercase">Satisfaction</div>
                        </div>
                    </div>

                    {/* Feature Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-white p-8 rounded-xl border border-gray-100">
                            <div className="bg-orange-50 w-12 h-12 rounded-lg flex items-center justify-center text-accent mb-4"><Users size={24} /></div>
                            <h4 className="font-bold text-primary mb-2">Expert Team</h4>
                            <p className="text-sm text-gray-500">Certified Chartered Accountants with 15+ years of experience.</p>
                        </div>
                        <div className="bg-white p-8 rounded-xl border border-gray-100">
                            <div className="bg-orange-50 w-12 h-12 rounded-lg flex items-center justify-center text-accent mb-4"><Clock size={24} /></div>
                            <h4 className="font-bold text-primary mb-2">Timely Delivery</h4>
                            <p className="text-sm text-gray-500">We ensure all filings and registrations are completed on schedule.</p>
                        </div>
                        <div className="bg-white p-8 rounded-xl border border-gray-100">
                            <div className="bg-orange-50 w-12 h-12 rounded-lg flex items-center justify-center text-accent mb-4"><ShieldCheck size={24} /></div>
                            <h4 className="font-bold text-primary mb-2">100% Compliance</h4>
                            <p className="text-sm text-gray-500">Stay worry-free with our comprehensive compliance management.</p>
                        </div>
                        <div className="bg-white p-8 rounded-xl border border-gray-100">
                            <div className="bg-orange-50 w-12 h-12 rounded-lg flex items-center justify-center text-accent mb-4"><FileBarChart size={24} /></div>
                            <h4 className="font-bold text-primary mb-2">Cost Effective</h4>
                            <p className="text-sm text-gray-500">Premium services at competitive prices tailored to your budget.</p>
                        </div>
                        <div className="bg-white p-8 rounded-xl border border-gray-100">
                            <div className="bg-orange-50 w-12 h-12 rounded-lg flex items-center justify-center text-accent mb-4"><Briefcase size={24} /></div>
                            <h4 className="font-bold text-primary mb-2">5000+ Clients</h4>
                            <p className="text-sm text-gray-500">Trusted by thousands of businesses across India.</p>
                        </div>
                        <div className="bg-white p-8 rounded-xl border border-gray-100">
                            <div className="bg-orange-50 w-12 h-12 rounded-lg flex items-center justify-center text-accent mb-4"><Headphones size={24} /></div>
                            <h4 className="font-bold text-primary mb-2">Dedicated Support</h4>
                            <p className="text-sm text-gray-500">Personal account manager for all your queries and concerns.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* CTA Section */}
            <div className="bg-primary text-white py-20 text-center">
                <h2 className="text-3xl font-serif font-bold mb-4">Ready to Simplify Your <span className="text-accent">Business<br />Compliance?</span></h2>
                <p className="mb-8 text-gray-400 max-w-2xl mx-auto">Get a free consultation with our expert team. We'll analyze your requirements and provide tailored solutions for your business.</p>
                <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                    <Link to="/contact" className="bg-accent text-primary px-8 py-3.5 rounded font-bold hover:bg-yellow-400 transition-colors">
                        Schedule a Free Consultation +
                    </Link>
                    <a href="tel:+919876543210" className="border border-gray-600 text-white px-8 py-3.5 rounded font-bold hover:bg-gray-800 transition-colors flex items-center">
                        Call +91 98765 43210
                    </a>
                </div>
            </div>
        </>
    );
};

export default Home;
