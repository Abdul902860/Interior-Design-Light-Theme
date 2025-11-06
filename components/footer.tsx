export function Footer() {
    return (
        <footer id="footer" className="bg-gray-900 text-white py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* About Us */}
                    <div>
                        <h3 className="text-xl font-semibold mb-6">About us</h3>
                        <p className="text-gray-300 leading-relaxed mb-6">
                            Creating exceptional interior spaces that blend functionality with aesthetic appeal since
                            2015.
                        </p>

                        {/* Social Media */}
                        <div className="flex space-x-4">
                            <a
                                href="http://linkedin.com/in/sathi-desginer"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path d="M4.98 3.5C4.98 4.604 4.104 5.5 3 5.5C1.896 5.5 1.02 4.604 1.02 3.5C1.02 2.396 1.896 1.5 3 1.5C4.104 1.5 4.98 2.396 4.98 3.5ZM2 8.5H4V21.5H2V8.5ZM8 8.5H10V10.085C10.586 9.192 11.607 8.5 13.186 8.5C16.118 8.5 17 10.195 17 13.174V21.5H15V13.75C15 11.933 14.393 11.086 13.006 11.086C11.619 11.086 11 11.933 11 13.75V21.5H9V8.5H8Z" />
                                </svg>
                            </a>
                            <a
                                href="https://www.instagram.com/Sathi's Designer_interior"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors"
                            >
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                    <path
                                        fillRule="evenodd"
                                        d="M12.017 0C18.396 0 20.396 1.104 20.396 4.297v11.406C20.396 18.896 18.396 20 12.017 20H7.983C1.604 20 0.604 18.896 0.604 15.703V4.297C0.604 1.104 1.604 0 7.983 0h4.034zm-5.212 4.594A5.406 5.406 0 1012.212 10a5.406 5.406 0 00-5.407-5.406zm0 8.65A3.244 3.244 0 1110.049 10a3.244 3.244 0 01-3.244 3.244zM15.846 2.662a1.405 1.405 0 100 2.81 1.405 1.405 0 000-2.81z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-xl font-semibold mb-6">Quick Links</h3>
                        <ul className="space-y-3">
                            <li>
                                <a href="#home" className="text-gray-300 hover:text-white transition-colors">
                                    Home
                                </a>
                            </li>
                            <li>
                                <a href="#services" className="text-gray-300 hover:text-white transition-colors">
                                    Services
                                </a>
                            </li>
                            <li>
                                <a href="#projects" className="text-gray-300 hover:text-white transition-colors">
                                    Projects
                                </a>
                            </li>
                            <li>
                                <a href="#about" className="text-gray-300 hover:text-white transition-colors">
                                    About
                                </a>
                            </li>
                            <li>
                                <a href="#contact" className="text-gray-300 hover:text-white transition-colors">
                                    Contact
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="text-xl font-semibold mb-6">Services</h3>
                        <ul className="space-y-3">
                            <li>
                                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                                    Residential Design
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                                    Commercial Spaces
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                                    Space Planning
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                                    Color Consultation
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                                    Furniture Selection
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-xl font-semibold mb-6">Contact</h3>
                        <div className="space-y-3 text-gray-300">
                            <p>Sathi's Designer - Structural and Interior Work</p>
                            <p>@2149 , Old Agra Road ,PO Dandekarwadi, Bhiwandi. Pin:-412302.</p>
                            <p>+91 9028605994</p>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-gray-400 text-sm">
                        © 2025 DesignStudio. All rights reserved. | Privacy Policy | Terms of Service
                    </p>
                </div>
            </div>
        </footer>
    );
}
