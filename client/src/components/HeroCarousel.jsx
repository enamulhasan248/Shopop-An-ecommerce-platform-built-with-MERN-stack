import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const HeroCarousel = () => {
    const slides = [
        {
            id: 1,
            image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80",
            title: "Summer Collection",
            subtitle: "Fresh styles for the season",
            cta: "Shop Now"
        },
        {
            id: 2,
            image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80",
            title: "New Arrivals",
            subtitle: "Discover the latest trends",
            cta: "View Products"
        },
        {
            id: 3,
            image: "https://images.unsplash.com/photo-1472851294608-4155f2118c15?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80",
            title: "Premium Accessories",
            subtitle: "Complete your look",
            cta: "Explore"
        }
    ];

    const [current, setCurrent] = useState(0);

    const prev = () => setCurrent(curr => curr === 0 ? slides.length - 1 : curr - 1);
    const next = () => setCurrent(curr => curr === slides.length - 1 ? 0 : curr + 1);

    useEffect(() => {
        const timer = setInterval(next, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="relative overflow-hidden rounded-2xl h-[400px] mb-12 shadow-lg group">
            <div
                className="flex transition-transform duration-500 ease-out h-full"
                style={{ transform: `translateX(-${current * 100}%)` }}
            >
                {slides.map((s) => (
                    <div key={s.id} className="min-w-full relative h-full">
                        <img src={s.image} alt={s.title} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent flex items-center pl-16">
                            <div className="text-white max-w-md">
                                <h2 className="text-5xl font-bold mb-4 leading-tight">{s.title}</h2>
                                <p className="text-xl mb-8 text-gray-200">{s.subtitle}</p>
                                <button className="bg-sorbet-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-sorbet-600 transition-colors shadow-lg transform hover:-translate-y-1">
                                    {s.cta}
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Controls */}
            <div className="absolute inset-0 flex items-center justify-between p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={prev} className="p-2 rounded-full bg-white/30 hover:bg-white/50 text-white backdrop-blur-sm transition-colors">
                    <ChevronLeft className="w-6 h-6" />
                </button>
                <button onClick={next} className="p-2 rounded-full bg-white/30 hover:bg-white/50 text-white backdrop-blur-sm transition-colors">
                    <ChevronRight className="w-6 h-6" />
                </button>
            </div>

            {/* Indicators */}
            <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
                {slides.map((_, i) => (
                    <div
                        key={i}
                        className={`w-2 h-2 rounded-full transition-all ${current === i ? 'bg-white w-6' : 'bg-white/50'}`}
                    />
                ))}
            </div>
        </div>
    );
};

export default HeroCarousel;
