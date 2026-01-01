import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, Loader2 } from 'lucide-react';

const Contact = () => {
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('submitting');
        setTimeout(() => {
            setStatus('success');
            setTimeout(() => setStatus('idle'), 5000);
        }, 2000);
    };

    return (
        <div className="min-h-screen bg-white">
            {/* Header */}
            <div className="bg-primary text-white pt-24 pb-20 relative overflow-hidden">
                <div className="container mx-auto px-4 text-center relative z-10">
                    <div className="inline-block bg-accent/10 border border-accent/20 text-accent px-4 py-1.5 rounded text-sm font-semibold mb-6 tracking-wide uppercase">
                        Contact Us
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold mb-6">
                        Let's Start a <span className="text-accent">Conversation</span>
                    </h1>
                    <p className="text-gray-300 max-w-2xl mx-auto text-lg">
                        Get in touch with our expert team for a free consultation on your business needs.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 py-20 -mt-10 relative z-20">
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col lg:flex-row">

                    {/* Left Side - Info */}
                    <div className="p-10 lg:w-1/3 border-r border-gray-100">
                        <h3 className="text-2xl font-bold text-primary mb-6">Get in Touch</h3>
                        <p className="text-gray-600 mb-8 text-sm">Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>

                        <div className="space-y-8">
                            {/* ... */}
                        </div>
                    </div>

                    {/* Right Side - Form */}
                    <div className="p-10 lg:w-2/3 bg-gray-50/50">
                        <div className="mb-8 flex items-center space-x-2">
                            <div className="bg-orange-100 p-2 rounded text-accent"><Send size={20} /></div>
                            <h3 className="text-2xl font-bold text-primary">Send us a Message</h3>
                        </div>
                        <p className="text-gray-500 text-sm mb-6">Fill out the form and we'll get back to you within 24 hours.</p>

                        {status === 'success' ? (
                            <div className="flex flex-col items-center justify-center py-12 text-center">
                                <div className="bg-green-100 p-4 rounded-full mb-4">
                                    <CheckCircle className="text-green-600" size={48} />
                                </div>
                                <h3 className="text-2xl font-bold text-primary mb-2">Message Sent!</h3>
                                <p className="text-gray-600">We'll stay in touch.</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-xs font-bold text-primary mb-2 uppercase tracking-wider">Full Name *</label>
                                        <input required type="text" className="w-full px-4 py-3 bg-white border border-gray-200 rounded focus:outline-none focus:border-accent transition-colors text-sm" placeholder="John" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-primary mb-2 uppercase tracking-wider">Email Address *</label>
                                        <input required type="email" className="w-full px-4 py-3 bg-white border border-gray-200 rounded focus:outline-none focus:border-accent transition-colors text-sm" placeholder="john@example.com" />
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-xs font-bold text-primary mb-2 uppercase tracking-wider">Phone Number *</label>
                                        <input required type="tel" className="w-full px-4 py-3 bg-white border border-gray-200 rounded focus:outline-none focus:border-accent transition-colors text-sm" placeholder="+91 98765 43210" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-primary mb-2 uppercase tracking-wider">Service Interested In</label>
                                        <select className="w-full px-4 py-3 bg-white border border-gray-200 rounded focus:outline-none focus:border-accent transition-colors text-sm text-gray-600">
                                            <option>Select a service</option>
                                            <option>GST Registration & Filing</option>
                                            <option>Income Tax Filing</option>
                                            <option>Business Incorporation</option>
                                            <option>Trademark / IP</option>
                                            <option>Accounting / Bookkeeping</option>
                                            <option>Audit Services</option>
                                        </select>
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-primary mb-2 uppercase tracking-wider">Message *</label>
                                    <textarea required rows={4} className="w-full px-4 py-3 bg-white border border-gray-200 rounded focus:outline-none focus:border-accent transition-colors resize-none text-sm" placeholder="Tell us about your requirements..."></textarea>
                                </div>

                                <button type="submit" disabled={status === 'submitting'} className="w-full bg-accent text-primary font-bold py-4 rounded hover:bg-yellow-400 transition-colors flex items-center justify-center">
                                    {status === 'submitting' ? <Loader2 className="animate-spin" /> : <>Send Message <Send size={18} className="ml-2 transform -rotate-45 mb-1" /></>}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
