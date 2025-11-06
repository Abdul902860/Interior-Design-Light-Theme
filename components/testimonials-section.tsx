"use client";

import {useState} from "react";

export function TestimonialsSection() {
    const [currentTestimonial, setCurrentTestimonial] = useState(0);

    const testimonials = [
        {
            name: "Sarah Johnson",
            role: "Homeowner",
            image: "/images/client-avatar.jpg",
            text: "Sathi's Designer-Structural & Interior Designing transformed our home beyond our wildest dreams. Their attention to detail and understanding of our lifestyle created the perfect living space for our family.",
        },
        {
            name: "Michael Chen",
            role: "Business Owner",
            image: "/professional-man-headshot.png",
            text: "The commercial space design exceeded all expectations. Our productivity increased significantly after the renovation, and clients are always impressed.",
        },
        {
            name: "Emily Rodriguez",
            role: "Homeowner",
            image: "/professional-woman-headshot.png",
            text: "From concept to completion, the team was professional, creative, and attentive to every detail. Our dream home is now a reality.",
        },
    ];

    const nextTestimonial = () => {
        setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    };

    const prevTestimonial = () => {
        setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    return (
        <section className="py-20 bg-white">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our Clients Say</h2>
                <p className="text-lg text-gray-600 mb-16 max-w-2xl mx-auto">
                    Don't just take our word for it. Here's what our satisfied clients have to say about our work
                </p>

                <div className="relative">
                    {/* Client Avatar */}
                    <div className="mb-8">
                        <img
                            src={testimonials[currentTestimonial].image || "/placeholder.svg"}
                            alt={testimonials[currentTestimonial].name}
                            className="w-20 h-20 rounded-full mx-auto object-cover shadow-lg"
                        />
                    </div>

                    {/* Star Rating */}
                    <div className="flex justify-center space-x-1 mb-8">
                        {[...Array(5)].map((_, i) => (
                            <svg key={i} className="w-6 h-6 text-yellow-400 fill-current" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                        ))}
                    </div>

                    {/* Testimonial Text */}
                    <blockquote className="text-xl text-gray-700 leading-relaxed mb-8 max-w-3xl mx-auto">
                        "{testimonials[currentTestimonial].text}"
                    </blockquote>

                    {/* Client Info */}
                    <div className="mb-8">
                        <div className="font-semibold text-gray-900 text-lg">
                            {testimonials[currentTestimonial].name}
                        </div>
                        <div className="text-gray-600">{testimonials[currentTestimonial].role}</div>
                    </div>

                    {/* Navigation */}
                    <div className="flex items-center justify-center space-x-4">
                        <button
                            onClick={prevTestimonial}
                            className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
                        >
                            <svg
                                className="w-6 h-6 text-gray-600"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M15 19l-7-7 7-7"
                                />
                            </svg>
                        </button>

                        {/* Pagination Dots */}
                        <div className="flex space-x-2">
                            {testimonials.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setCurrentTestimonial(index)}
                                    className={`w-3 h-3 rounded-full transition-colors ${
                                        index === currentTestimonial ? "bg-orange-500" : "bg-gray-300"
                                    }`}
                                />
                            ))}
                        </div>

                        <button
                            onClick={nextTestimonial}
                            className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
                        >
                            <svg
                                className="w-6 h-6 text-gray-600"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
