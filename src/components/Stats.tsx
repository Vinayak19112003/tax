import React, { useEffect, useState, useRef } from 'react';

const stats = [
    { value: 15, suffix: "+", label: "Years Experience" },
    { value: 2500, suffix: "+", label: "Happy Clients" },
    { value: 50, suffix: "+", label: "Team Members" },
    { value: 100, suffix: "%", label: "Satisfaction" },
];

const useCountUp = (end: number, duration: number = 2000, start: boolean = false) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!start) return;

        let startTime: number | null = null;
        const step = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            setCount(Math.floor(progress * end));

            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };

        window.requestAnimationFrame(step);
    }, [end, duration, start]);

    return count;
};

const StatItem = ({ value, suffix, label }: { value: number, suffix: string, label: string }) => {
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef<HTMLDivElement>(null);
    const count = useCountUp(value, 2000, isVisible);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.1 }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <div ref={ref} className="text-center px-4">
            <div className="text-3xl md:text-4xl font-bold text-accent mb-2">
                {count}{suffix}
            </div>
            <div className="text-sm md:text-base text-gray-300 font-medium tracking-wide">{label}</div>
        </div>
    );
};

const Stats = () => {
    return (
        <div className="bg-primary text-white py-12 relative z-10 -mt-10 mx-4 md:mx-auto md:max-w-6xl rounded-lg shadow-2xl">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-gray-700">
                {stats.map((stat, index) => (
                    <StatItem key={index} {...stat} />
                ))}
            </div>
        </div>
    );
};

export default Stats;
