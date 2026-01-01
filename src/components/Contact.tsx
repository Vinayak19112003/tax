import React, { useState } from 'react';
import { MapPin, Phone, Mail, Send, CheckCircle, Loader2 } from 'lucide-react';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    });
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.name || !formData.email || !formData.message) return;

        setStatus('submitting');
        // Simulate API call
        setTimeout(() => {
            setStatus('success');
            setFormData({ name: '', email: '', phone: '', message: '' });
            setTimeout(() => setStatus('idle'), 5000);
        }, 2000);
    };

    return (
        <section className="py-20 bg-gray-50">
            <div className="container mx-auto px-4 md:px-0">
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col lg:flex-row">

                    {/* Contact Info (Left) */}
                    <div className="bg-primary text-white p-12 lg:w-2/5 flex flex-col justify-between relative overflow-hidden">
                        <div className="relative z-10">
                            <h3 className="text-3xl font-serif font-bold mb-2">Get in Touch</h3>
                            <p className="text-gray-300 mb-8">Ready to take your business to the next level? Contact us today for a consultation.</p>

                            <div className="space-y-6">
                                <div className="flex items-start space-x-4">
                                    <div className="bg-white/10 p-3 rounded-full">
                                        <MapPin className="text-accent" size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold">Our Location</h5>
                                        <p className="text-gray-300 text-sm">123 Financial District, Business City, NY 10001</p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4">
                                    <div className="bg-white/10 p-3 rounded-full">
                                        <Phone className="text-accent" size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold">Phone Number</h5>
                                        <p className="text-gray-300 text-sm">+1 (555) 123-4567</p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4">
                                    <div className="bg-white/10 p-3 rounded-full">
                                        <Mail className="text-accent" size={24} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold">Email Address</h5>
                                        <p className="text-gray-300 text-sm">contact@fingrow.com</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="absolute top-0 right-0 -m-8 w-64 h-64 bg-accent opacity-10 rounded-full blur-3xl"></div>
                        <div className="absolute bottom-0 left-0 -m-8 w-64 h-64 bg-accent opacity-10 rounded-full blur-3xl"></div>
                    </div>

                    {/* Contact Form (Right) */}
                    <div className="p-12 lg:w-3/5 bg-white">
                        {status === 'success' ? (
                            <div className="h-full flex flex-col items-center justify-center text-center animate-fade-in">
                                <div className="bg-green-100 p-4 rounded-full mb-4">
                                    <CheckCircle className="text-green-600" size={48} />
                                </div>
                                <h3 className="text-2xl font-bold text-gray-800 mb-2">Message Sent!</h3>
                                <p className="text-gray-600">Thank you for reaching out. We'll get back to you within 24 hours.</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-2">Full Name <span className="text-red-500">*</span></label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded focus:outline-none focus:border-accent transition-colors"
                                            placeholder="John Doe"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-2">Email Address <span className="text-red-500">*</span></label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded focus:outline-none focus:border-accent transition-colors"
                                            placeholder="john@example.com"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded focus:outline-none focus:border-accent transition-colors"
                                        placeholder="+1 (555) 000-0000"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Message <span className="text-red-500">*</span></label>
                                    <textarea
                                        rows={4}
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded focus:outline-none focus:border-accent transition-colors resize-none"
                                        placeholder="How can we help you?"
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    disabled={status === 'submitting'}
                                    className={`bg-accent text-primary px-8 py-3.5 rounded font-bold hover:bg-yellow-400 transition-colors flex items-center justify-center w-full md:w-auto ${status === 'submitting' ? 'opacity-70 cursor-not-allowed' : ''}`}
                                >
                                    {status === 'submitting' ? (
                                        <>Sending... <Loader2 className="ml-2 animate-spin" size={18} /></>
                                    ) : (
                                        <>Send Message <Send size={18} className="ml-2" /></>
                                    )}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
