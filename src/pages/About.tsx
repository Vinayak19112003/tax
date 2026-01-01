import React from 'react';
import { Award, Users, Shield, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
    return (
        <div className="min-h-screen bg-white">
            {/* Header */}
            <div className="bg-primary text-white pt-24 pb-20 relative overflow-hidden">
                <div className="container mx-auto px-4 text-center relative z-10">
                    <div className="inline-block bg-accent/10 border border-accent/20 text-accent px-4 py-1.5 rounded text-sm font-semibold mb-6 tracking-wide uppercase">
                        Our Story
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold mb-6">
                        Your Trusted Partner Since <span className="text-accent">2008</span>
                    </h1>
                    <p className="text-gray-300 max-w-2xl mx-auto text-lg">
                        Over 15 years of excellence in tax consulting, accounting, and business advisory services.
                    </p>
                </div>
            </div>

            {/* Intro Section */}
            <div className="container mx-auto px-4 py-16">
                <h2 className="text-3xl font-bold text-primary mb-6 text-center">Building Trust Through Excellence</h2>
                <div className="max-w-4xl mx-auto text-center text-gray-600 space-y-4">
                    <p>
                        Founded in 2008, FinGrow began with a simple mission: to simplify business compliance for Indian entrepreneurs. What started as a small practice has grown into a comprehensive consulting firm serving over 5000 clients across India.
                    </p>
                    <p>
                        Our team of experienced Chartered Accountants and tax professionals brings together decades of expertise in taxation, accounting, and business advisory. We understand the challenges faced by businesses and provide tailored solutions that drive growth.
                    </p>
                </div>
            </div>

            {/* Stats Row */}
            <div className="bg-gray-50 py-12">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        <div className="text-center bg-white p-6 rounded-lg shadow-sm">
                            <div className="text-3xl font-bold text-accent mb-2">15+</div>
                            <div className="text-sm font-semibold text-gray-500">Years Experience</div>
                        </div>
                        <div className="text-center bg-white p-6 rounded-lg shadow-sm">
                            <div className="text-3xl font-bold text-accent mb-2">5000+</div>
                            <div className="text-sm font-semibold text-gray-500">Happy Clients</div>
                        </div>
                        <div className="text-center bg-white p-6 rounded-lg shadow-sm">
                            <div className="text-3xl font-bold text-accent mb-2">25+</div>
                            <div className="text-sm font-semibold text-gray-500">Team Members</div>
                        </div>
                        <div className="text-center bg-white p-6 rounded-lg shadow-sm">
                            <div className="text-3xl font-bold text-accent mb-2">50K+</div>
                            <div className="text-sm font-semibold text-gray-500">Filings Done</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Values */}
            <div className="container mx-auto px-4 py-20">
                <div className="text-center mb-12">
                    <div className="inline-block bg-orange-50 text-accent px-4 py-1 rounded-full text-sm font-semibold mb-4">Our Values</div>
                    <h2 className="text-3xl font-bold text-primary">What Drives Us</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <div className="border border-gray-100 p-8 rounded-lg text-center hover:shadow-lg transition-all">
                        <div className="bg-orange-50 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-accent"><Award size={24} /></div>
                        <h3 className="font-bold text-primary mb-2">Excellence</h3>
                        <p className="text-sm text-gray-500">We strive for excellence in every service we provide.</p>
                    </div>
                    <div className="border border-gray-100 p-8 rounded-lg text-center hover:shadow-lg transition-all">
                        <div className="bg-orange-50 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-accent"><Users size={24} /></div>
                        <h3 className="font-bold text-primary mb-2">Client-Centric</h3>
                        <p className="text-sm text-gray-500">Your success is our priority. We work closely to understand you.</p>
                    </div>
                    <div className="border border-gray-100 p-8 rounded-lg text-center hover:shadow-lg transition-all">
                        <div className="bg-orange-50 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-accent"><Shield size={24} /></div>
                        <h3 className="font-bold text-primary mb-2">Integrity</h3>
                        <p className="text-sm text-gray-500">We maintain the highest ethical standards and transparency.</p>
                    </div>
                    <div className="border border-gray-100 p-8 rounded-lg text-center hover:shadow-lg transition-all">
                        <div className="bg-orange-50 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-accent"><Heart size={24} /></div>
                        <h3 className="font-bold text-primary mb-2">Commitment</h3>
                        <p className="text-sm text-gray-500">We are committed to delivering timely solutions and building relationships.</p>
                    </div>
                </div>
            </div>

            {/* Milestones */}
            <div className="bg-gray-50 py-20">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <div className="inline-block bg-white text-accent px-4 py-1 rounded-full text-sm font-semibold mb-4 border border-gray-100">Our Journey</div>
                        <h2 className="text-3xl font-bold text-primary">Milestones We're Proud Of</h2>
                    </div>
                    <div className="max-w-4xl mx-auto relative">
                        {/* Vertical Line */}
                        <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gray-200 hidden md:block"></div>

                        <div className="space-y-12">
                            {/* 2008 */}
                            <div className="flex flex-col md:flex-row items-center justify-between relative">
                                <div className="md:w-1/2 md:pr-12 text-center md:text-right mb-4 md:mb-0">
                                    <h4 className="font-bold text-primary">Founded</h4>
                                    <p className="text-sm text-gray-500">Started with a vision to simplify business compliance.</p>
                                </div>
                                <div className="absolute left-1/2 transform -translate-x-1/2 bg-accent text-primary font-bold w-12 h-12 rounded-full flex items-center justify-center z-10 border-4 border-white shadow-sm">
                                    2008
                                </div>
                                <div className="md:w-1/2 md:pl-12"></div>
                            </div>

                            {/* 2012 */}
                            <div className="flex flex-col md:flex-row items-center justify-between relative">
                                <div className="md:w-1/2 md:pr-12"></div>
                                <div className="absolute left-1/2 transform -translate-x-1/2 bg-accent/20 text-primary font-bold w-12 h-12 rounded-full flex items-center justify-center z-10 border-4 border-white shadow-sm text-xs">
                                    2012
                                </div>
                                <div className="md:w-1/2 md:pl-12 text-center md:text-left mb-4 md:mb-0">
                                    <h4 className="font-bold text-primary">500+ Clients</h4>
                                    <p className="text-sm text-gray-500">Reached our first major client milestone.</p>
                                </div>
                            </div>

                            {/* 2016 */}
                            <div className="flex flex-col md:flex-row items-center justify-between relative">
                                <div className="md:w-1/2 md:pr-12 text-center md:text-right mb-4 md:mb-0">
                                    <h4 className="font-bold text-primary">Pan-India Expansion</h4>
                                    <p className="text-sm text-gray-500">Extended services across multiple states.</p>
                                </div>
                                <div className="absolute left-1/2 transform -translate-x-1/2 bg-accent/20 text-primary font-bold w-12 h-12 rounded-full flex items-center justify-center z-10 border-4 border-white shadow-sm text-xs">
                                    2016
                                </div>
                                <div className="md:w-1/2 md:pl-12"></div>
                            </div>

                            {/* 2020 */}
                            <div className="flex flex-col md:flex-row items-center justify-between relative">
                                <div className="md:w-1/2 md:pr-12"></div>
                                <div className="absolute left-1/2 transform -translate-x-1/2 bg-accent/20 text-primary font-bold w-12 h-12 rounded-full flex items-center justify-center z-10 border-4 border-white shadow-sm text-xs">
                                    2020
                                </div>
                                <div className="md:w-1/2 md:pl-12 text-center md:text-left mb-4 md:mb-0">
                                    <h4 className="font-bold text-primary">Digital Transformation</h4>
                                    <p className="text-sm text-gray-500">Launched online consultation and filing services.</p>
                                </div>
                            </div>

                            {/* 2024 */}
                            <div className="flex flex-col md:flex-row items-center justify-between relative">
                                <div className="md:w-1/2 md:pr-12 text-center md:text-right mb-4 md:mb-0">
                                    <h4 className="font-bold text-primary">5000+ Clients</h4>
                                    <p className="text-sm text-gray-500">Trusted by businesses across India.</p>
                                </div>
                                <div className="absolute left-1/2 transform -translate-x-1/2 bg-accent text-primary font-bold w-12 h-12 rounded-full flex items-center justify-center z-10 border-4 border-white shadow-sm text-xs">
                                    2024
                                </div>
                                <div className="md:w-1/2 md:pl-12"></div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>

            {/* CTA */}
            <div className="bg-primary text-white py-20 text-center">
                <h2 className="text-3xl font-bold mb-6">Ready to Work With Us?</h2>
                <p className="mb-8 text-gray-300">Join thousands of businesses who trust us with their compliance needs.</p>
                <Link to="/contact" className="bg-accent text-primary px-8 py-3 rounded font-bold hover:bg-yellow-400 transition-colors">
                    Get In Touch
                </Link>
            </div>

        </div>
    );
};

export default About;
