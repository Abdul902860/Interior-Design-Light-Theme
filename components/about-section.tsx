export function AboutSection() {
    const stats = [
        {number: "150+", label: "Projects Completed"},
        {number: "8+", label: "Years Experience"},
        {number: "98%", label: "Client Satisfaction"},
    ];

    return (
        <section id="about" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Left Content */}
                    <div className="space-y-8">
                        <h2 className="text-4xl font-bold text-gray-900">About Our Studio</h2>

                        <div className="space-y-6 text-gray-600 leading-relaxed">
                            <p>
                                Founded in 2015,{" "}
                                <span className="font-bold">Sathi's Designer-Structural & Interior Designing</span> has
                                been at the forefront of creating exceptional interior spaces that blend functionality
                                with aesthetic appeal. Our team of passionate designers brings together decades of
                                experience and a fresh perspective to every project.
                            </p>

                            <p>
                                We believe that great design is not just about making spaces look beautiful, but about
                                creating environments that enhance the way people live and work. Every project is a
                                collaboration between our expertise and your vision.
                            </p>

                            <p>
                                From concept to completion, we handle every aspect of your interior design project with
                                meticulous attention to detail and unwavering commitment to excellence.
                            </p>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-8 pt-8">
                            {stats.map((stat, index) => (
                                <div key={index} className="text-center">
                                    <div className="text-3xl font-bold text-orange-500 mb-2">{stat.number}</div>
                                    <div className="text-sm text-gray-600">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Image */}
                    <div className="relative">
                        <img
                            src="/img7.png"
                            alt="Design team collaboration"
                            className="w-full h-[500px] object-cover rounded-2xl shadow-2xl"
                        />

                        {/* Expert Team Badge */}
                        <div
                            className="absolute bottom-1 right-10 bg-white p-4 rounded-xl transform translate-y-1/2 shadow-lg animate-bounce"
                            style={{animationDuration: "2s"}}
                        >
                            <div className="flex items-center space-x-3">
                                <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                                    <svg className="w-5 h-5 text-orange-500" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z" />
                                    </svg>
                                </div>
                                <div>
                                    <div className="font-semibold text-gray-900">Expert Team</div>
                                    <div className="text-sm text-gray-600">Passionate Designers</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
