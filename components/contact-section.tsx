"use client";

import {Button} from "@/components/ui/button";
import {useState} from "react";
import toast from "react-hot-toast";

export function ContactSection() {
    // const handleSendMessage = (e: React.FormEvent) => {
    //   e.preventDefault(); // prevent actual submit
    //   toast("📩 We are not currently accepting messages from here. Kindly contact us on the number given. We will reach out to you as soon as possible. Thank you for your time.", {
    //     duration: 4000,
    //     style: {
    //       background: "#fff",
    //       border: "1px solid #f97316", // orange-500 border
    //       color: "#1f2937", // gray-800 text
    //       borderRadius: "10px",
    //       padding: "12px 16px",
    //     },
    //     icon: "☎️",
    //   });
    // };

    const [showMessage, setShowMessage] = useState(false);

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        setShowMessage(true);
    };

    return (
        <section id="contact" className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">Get In Touch</h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Ready to transform your space? Contact us today for a consultation and let's bring your vision
                        to life
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Contact Form */}
                    <div className="bg-white p-8 rounded-2xl shadow-lg">
                        <h3 className="text-2xl font-semibold text-gray-900 mb-8">Send us a message</h3>

                        <form onSubmit={handleSendMessage} className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Full name</label>
                                <input
                                    type="text"
                                    placeholder="Enter your full name"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-colors"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                                <input
                                    type="email"
                                    placeholder="Enter your email address"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-colors"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                                <input
                                    type="tel"
                                    placeholder="Enter your phone number"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-colors"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                                <textarea
                                    rows={4}
                                    placeholder="Tell us about project"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-colors resize-none"
                                />
                            </div>

                            <Button
                                type="submit"
                                className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 text-lg rounded-2xl font-medium"
                            >
                                Send message
                            </Button>
                        </form>
                    </div>

                    {/* Contact Information */}
                    <div className="bg-white p-8 rounded-2xl shadow-lg">
                        <h3 className="text-2xl font-semibold text-gray-900 mb-8">Contact Information</h3>

                        <div className="space-y-8">
                            {/* Address */}
                            <div className="flex items-start space-x-4">
                                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                                    <svg className="w-6 h-6 text-orange-500" fill="currentColor" viewBox="0 0 20 20">
                                        <path
                                            fillRule="evenodd"
                                            d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-gray-900 mb-1">Address</h4>
                                    <p className="text-gray-600">@2149 Odl Agra Road,</p>
                                    <p className="text-gray-600">Mujahid Apartment no:-151,</p>
                                    <p className="text-gray-600">PO Dandekarwadi, Bhiwandi.</p>
                                    <p className="text-gray-600">Pin:-412302</p>
                                </div>
                            </div>

                            {/* Phone */}
                            <div className="flex items-start space-x-4">
                                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                                    <svg
                                        className="w-6 h-6 text-orange-500"
                                        fill="currentColor"
                                        viewBox="0 0 24 24"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path d="M2.25 4.5C2.25 3.67157 2.92157 3 3.75 3H20.25C21.0784 3 21.75 3.67157 21.75 4.5V19.5C21.75 20.3284 21.0784 21 20.25 21H3.75C2.92157 21 2.25 20.3284 2.25 19.5V4.5ZM4.5 6.75V18.75H19.5V6.75L12 12.75L4.5 6.75ZM18.27 5.25H5.73L12 10.065L18.27 5.25Z" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-gray-900 mb-1">Email</h4>
                                    <a
                                        href="Interiorfinishing@Sathi's Designer.com"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-orange-500 hover:text-orange-600 text-sm underline"
                                    >
                                        <p className="text-orange-500">Interiorfinishing@sathidesigner.com</p>
                                    </a>
                                </div>
                            </div>

                            {/* WhatsApp */}
                            <div className="flex items-start space-x-4">
                                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                                    <svg className="w-6 h-6 text-orange-500" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-gray-900 mb-1">WhatsApp</h4>
                                    <p className="text-gray-600">+91 9028605994</p>
                                    <a
                                        href="https://wa.me/918169577252?text=Hello%20I%20want%20to%20connect"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-orange-500 hover:text-orange-600 text-sm underline"
                                    >
                                        start chats
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Map */}
                        <div className="mt-8">
                            <div className="w-full h-64 bg-gray-200 rounded-lg overflow-hidden">
                                <img
                                    src="/google-maps-location-pin.jpg"
                                    alt="Location map"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {showMessage && (
                <div className="fixed inset-0 flex items-center justify-center bg-transpaent backdrop-blur-2xl bg-opacity-50 z-50">
                    <div className="bg-white rounded-2xl shadow-xl max-w-md p-6 text-center">
                        <h3 className="text-lg font-semibold text-gray-900 mb-3">📩 Thank you for reaching out</h3>
                        <p className="text-gray-700 mb-6">
                            We are not currently accepting messages from here. Kindly contact us on the number given. We
                            will reach out to you as soon as possible.
                            <br />
                            Thank you for your time.
                        </p>
                        <Button
                            onClick={() => setShowMessage(false)}
                            className="bg-orange-500 hover:bg-orange-600 text-white rounded-lg px-4 py-2"
                        >
                            Close
                        </Button>
                    </div>
                </div>
            )}
        </section>
    );
}
