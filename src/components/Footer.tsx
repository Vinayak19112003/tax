import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Linkedin, Instagram, Check, Loader2 } from 'lucide-react';

const Footer = () => {
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) return;
        setStatus('submitting');
        setTimeout(() => {
            setStatus('success');
            setEmail('');
            setTimeout(() => setStatus('idle'), 3000);
        }, 1500);
    };

    return (
        <footer className="bg-primary text-white pt-20 pb-10 border-t border-gray-800">
            <div className="container mx-auto px-4 md:px-0">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

                    {/* Brand Info */}
                    <div>
                        <div className="flex items-center space-x-2 mb-6">
                            <span className="text-2xl font-serif font-bold tracking-wide">FinGrow<span className="text-accent">.</span></span>
                        </div>
                        <p className="text-gray-400 mb-6 leading-relaxed">
                            Your trusted partner for financial excellence. We provide comprehensive solutions to help your business thrive in a complex economy.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-400 hover:text-accent transition-colors"><Facebook size={20} /></a>
                            <a href="#" className="text-gray-400 hover:text-accent transition-colors"><Twitter size={20} /></a>
                            <a href="#" className="text-gray-400 hover:text-accent transition-colors"><Linkedin size={20} /></a>
                            <a href="#" className="text-gray-400 hover:text-accent transition-colors"><Instagram size={20} /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-bold mb-6 text-white">Quick Links</h4>
                        <ul className="space-y-3">
                            <li><Link to="/" className="text-gray-400 hover:text-accent transition-colors">Home</Link></li>
                            <li><Link to="/about" className="text-gray-400 hover:text-accent transition-colors">About Us</Link></li>
                            <li><Link to="/services" className="text-gray-400 hover:text-accent transition-colors">Services</Link></li>
                            {/* <li><Link to="#" className="text-gray-400 hover:text-accent transition-colors">Cases</Link></li> */}
                            <li><Link to="/contact" className="text-gray-400 hover:text-accent transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-lg font-bold mb-6 text-white">Our Services</h4>
                        <ul className="space-y-3">
                            <li><Link to="/services" className="text-gray-400 hover:text-accent transition-colors">Audit & Assurance</Link></li>
                            <li><Link to="/services" className="text-gray-400 hover:text-accent transition-colors">Tax Strategy</Link></li>
                            <li><Link to="/services" className="text-gray-400 hover:text-accent transition-colors">Business Advisory</Link></li>
                            <li><Link to="/services" className="text-gray-400 hover:text-accent transition-colors">Wealth Management</Link></li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="text-lg font-bold mb-6 text-white">Subscribe</h4>
                        <p className="text-gray-400 mb-4">Join our newsletter to stay up to date on features and releases.</p>
                        <form onSubmit={handleSubmit} className="flex flex-col space-y-3">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="bg-gray-800 border border-gray-700 text-white px-4 py-3 rounded focus:outline-none focus:border-accent transition-colors"
                            />
                            <button
                                type="submit"
                                disabled={status === 'submitting' || status === 'success'}
                                className={`bg-accent text-primary font-bold px-4 py-3 rounded hover:bg-yellow-400 transition-colors flex justify-center items-center ${status === 'success' ? 'bg-green-500 hover:bg-green-600' : ''}`}
                            >
                                {status === 'submitting' ? <Loader2 className="animate-spin" size={20} /> :
                                    status === 'success' ? <Check size={20} /> : 'Subscribe'}
                            </button>
                        </form>
                    </div>

                </div>

                <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-gray-500 text-sm mb-4 md:mb-0">
                        &copy; {new Date().getFullYear()} FinGrow. All rights reserved.
                    </p>
                    <div className="flex space-x-6 text-sm text-gray-500">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-white transition-colors">Cookies Settings</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
