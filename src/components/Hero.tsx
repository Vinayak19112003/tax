import React from 'react';
import { ArrowRight, ChevronRight } from 'lucide-react';

const Hero = () => {
    return (
        <div className="relative bg-primary pt-20 pb-32 overflow-hidden">
            <div className="container mx-auto px-4 md:px-0">
                <div className="flex flex-col lg:flex-row items-center">

                    {/* Text Content */}
                    <div className="lg:w-1/2 text-white z-10">
                        <div className="inline-flex items-center space-x-2 bg-black/20 rounded-full px-4 py-1.5 mb-6 border border-white/10">
                            <span className="text-accent text-sm font-bold tracking-wide">Trusted Tax & Business Consultants</span>
                        </div>
                        <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
                            Your Partner for <span className="text-accent">Financial<br />Success</span> & Business Growth
                        </h1>
                        <p className="text-gray-300 text-lg mb-8 max-w-lg leading-relaxed">
                            Comprehensive tax, accounting, and business registration services tailored for startups, SMEs, and enterprises. Let our experts handle your compliance while you focus on growth.
                        </p>
                        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                            <a href="#contact" className="bg-accent text-primary px-8 py-3.5 rounded font-bold hover:bg-yellow-400 transition-colors flex items-center justify-center">
                                Get Free Consultation <ArrowRight size={20} className="ml-2" />
                            </a>
                            <a href="#services" className="border border-white/20 text-white px-8 py-3.5 rounded font-bold hover:bg-white/10 transition-colors flex items-center justify-center">
                                Explore Services
                            </a>
                        </div>
                    </div>

                    {/* Right Content? - For now, keeping it clean or adding a subtle graphic/image wrapper if needed later. 
              The design shows text on left, and maybe some image on right, but mainly the dark background dominates. */}
                    <div className="lg:w-1/2 mt-12 lg:mt-0 relative hidden lg:block">
                        {/* Abstract circular glow or illustration could go here */}
                    </div>
                </div>
            </div>

            {/* Curve Separator */}
            <div className="absolute bottom-0 w-full overflow-hidden leading-none">
                <svg
                    className="relative block w-full h-16 md:h-24 lg:h-32"
                    data-name="Layer 1"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 1200 120"
                    preserveAspectRatio="none"
                >
                    <path
                        d="M0,32L1200,100L1200,120L0,120Z" /* Custom curve path adjustment needed */
                        className="hidden" // Hiding this draft, let's use a simpler one
                    ></path>
                    {/* Convex curve: High in middle, low on sides? Or Low in middle? 
              The image shows a convex curve (white part bulges UP). 
              So the dark part needs to be concave? 
              Actually, the white section starts with a curve UPWARDS into the dark section.
              So the Dark section bottom edge is Concave.
          */}
                    <path d="M0,120 C200,80 1000,80 1200,120 L1200,120 L0,120 Z" fill="#FFFFFF"></path>
                    {/* Wait, if it bulges UP, the white part is the 'disturber'. 
               Dark background. White shape at bottom.
               M0,120 (Bottom Left) -> Curve to Top Middle -> Curve to Bottom Right -> Close loop.
           */}
                    <path
                        d="M0,120 L0,60 Q600,0 1200,60 L1200,120 Z"
                        fill="#ffffff"
                    ></path>
                </svg>
            </div>
        </div>
    );
};

export default Hero;
