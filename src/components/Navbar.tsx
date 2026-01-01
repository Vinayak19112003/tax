import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    const isActive = (path: string) => {
        return location.pathname === path ? "text-accent" : "hover:text-accent";
    };

    return (
        <nav className="bg-primary text-white sticky top-0 z-50 shadow-md">
            <div className="container mx-auto px-4 md:px-0 flex justify-between items-center h-20">
                <Link to="/" className="flex items-center space-x-2">
                    <span className="text-2xl font-serif font-bold tracking-wide">FinGrow<span className="text-accent">.</span></span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center space-x-8">
                    <Link to="/" className={`${isActive('/')} transition-colors font-medium`}>Home</Link>
                    <Link to="/services" className={`${isActive('/services')} transition-colors font-medium`}>Service</Link>
                    <Link to="/about" className={`${isActive('/about')} transition-colors font-medium`}>About Us</Link>
                    <Link to="/contact" className={`${isActive('/contact')} transition-colors font-medium`}>Contact</Link>

                    <Link to="/contact" className="bg-accent text-primary px-6 py-2 rounded font-semibold hover:bg-opacity-90 transition-all">
                        Get Free Consultation
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <div className="md:hidden">
                    <button onClick={() => setIsOpen(!isOpen)} className="focus:outline-none">
                        {isOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-primary pb-6 px-4">
                    <div className="flex flex-col space-y-4 pt-4">
                        <Link to="/" className="hover:text-accent transition-colors font-medium" onClick={() => setIsOpen(false)}>Home</Link>
                        <Link to="/services" className="hover:text-accent transition-colors font-medium" onClick={() => setIsOpen(false)}>Service</Link>
                        <Link to="/about" className="hover:text-accent transition-colors font-medium" onClick={() => setIsOpen(false)}>About Us</Link>
                        <Link to="/contact" className="hover:text-accent transition-colors font-medium" onClick={() => setIsOpen(false)}>Contact</Link>
                        <Link to="/contact" className="bg-accent text-primary px-6 py-2 rounded font-semibold w-full text-center" onClick={() => setIsOpen(false)}>
                            Get Free Consultation
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
