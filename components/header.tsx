"use client";

import {useState, useRef, useEffect} from "react";
import {Menu, X, User as UserIcon} from "lucide-react";
import Image from "next/image";
import {Button} from "@/components/ui/button";
import {EyeIcon, EyeSlashIcon} from "@heroicons/react/24/outline";
import toast from "react-hot-toast";
import {auth} from "@/app/firebase";
import {signInWithEmailAndPassword, signOut, onAuthStateChanged, User} from "firebase/auth";

export function Header() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [showLogin, setShowLogin] = useState(false);
    const [email, setEmail] = useState("ashish.m9167@gmail.com"); // Pre-filled admin
    const [password, setPassword] = useState("");
    const [user, setUser] = useState<User | null>(null);
    const [showPassword, setShowPassword] = useState(false);
    const loginRef = useRef<HTMLDivElement>(null);

    // Toggle mobile menu
    const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

    // ===================== 🔥 Firebase Auth Listener =====================
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
        });
        return () => unsubscribe();
    }, []);

    // ===================== 🔥 Smooth Scroll =====================
    const smoothScrollTo = (targetId: string, duration = 2000) => {
        const target = document.getElementById(targetId);
        if (!target) return;

        const start = window.scrollY;
        const end = target.getBoundingClientRect().top + window.scrollY;
        const distance = end - start;
        let startTime: number | null = null;

        const easeInOutQuad = (t: number) => (t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t);

        const step = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const timeElapsed = timestamp - startTime;
            const progress = Math.min(timeElapsed / duration, 1);

            window.scrollTo(0, start + distance * easeInOutQuad(progress));

            if (timeElapsed < duration) requestAnimationFrame(step);
        };

        requestAnimationFrame(step);
    };

    const handleScroll = (id: string) => {
        smoothScrollTo(id, 2000);
        setIsMobileMenuOpen(false);
    };

    // ===================== 🔥 Handle Login =====================
    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await signInWithEmailAndPassword(auth, email, password);
            toast.success("Login successful ✅");
            setShowLogin(false);
            setPassword("");
        } catch (error: any) {
            toast.error(error.message);
        }
    };

    // ===================== 🔥 Handle Logout =====================
    const handleLogout = async () => {
        await signOut(auth);
        toast.success("Logged out ✅");
    };

    // Close login dropdown on outside click
    useEffect(() => {
        function handleClickOutside(e: MouseEvent) {
            if (loginRef.current && !loginRef.current.contains(e.target as Node)) {
                setShowLogin(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <header className="bg-white shadow-sm sticky top-0 z-50">
            <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <div className="flex items-center">
                        <Image src={"/ashish-logo.png"} alt="Sathi's Designer Logo" width={200} height={200} />
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center space-x-8">
                        {["home", "services", "projects", "about", "contact"].map((id) => (
                            <button
                                key={id}
                                onClick={() => handleScroll(id)}
                                className="text-gray-700 hover:text-orange-500 font-medium"
                            >
                                {id.charAt(0).toUpperCase() + id.slice(1)}
                            </button>
                        ))}
                    </nav>

                    {/* Right side buttons */}
                    <div className="flex items-center space-x-4">
                        <Button
                            onClick={() => handleScroll("footer")}
                            className="hidden md:block bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg font-medium"
                        >
                            Call Now
                        </Button>

                        {/* Profile Icon + Dropdown */}
                        <div className="relative" ref={loginRef}>
                            <button
                                onClick={() => setShowLogin((prev) => !prev)}
                                className="p-2 rounded-full hover:bg-gray-100 transition"
                            >
                                <UserIcon className="w-6 h-6 text-gray-700" />
                            </button>

                            {/* If logged in → show logout */}
                            {showLogin && user && (
                                <div className="absolute right-0 mt-2 bg-white shadow-xl rounded-lg p-6 w-72 z-50 border border-gray-200">
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="w-10 h-10 bg-purple-500 text-white flex items-center justify-center rounded-full font-bold">
                                            {user.email?.charAt(0).toUpperCase()}
                                        </div>
                                        <div>
                                            <p className="text-gray-800 font-semibold">Welcome</p>
                                            <p className="text-gray-600 text-sm">{user.email}</p>
                                        </div>
                                    </div>

                                    <hr className="my-3 border-gray-200" />

                                    <button
                                        onClick={handleLogout}
                                        className="w-full bg-red-500 hover:bg-red-600 text-white py-2.5 rounded-lg font-medium shadow-sm transition duration-200"
                                    >
                                        Logout
                                    </button>
                                </div>
                            )}

                            {/* If NOT logged in → show login form */}
                            {showLogin && !user && (
                                <div className="absolute right-0 mt-2 bg-white shadow-xl rounded-xl p-6 w-80 z-50 border border-gray-200">
                                    <div className="flex items-center gap-2 mb-6">
                                        <h3 className="text-xl font-bold text-gray-800">Login</h3>
                                        <span className="text-sm text-gray-500">(Admin access only)</span>
                                    </div>

                                    <form onSubmit={handleLogin} className="space-y-5">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">Email</label>
                                            <input
                                                type="email"
                                                disabled
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                className="w-full mt-1 px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">Password</label>
                                            <div className="relative">
                                                <input
                                                    type={showPassword ? "text" : "password"}
                                                    value={password}
                                                    onChange={(e) => setPassword(e.target.value)}
                                                    placeholder="Enter your password"
                                                    className="w-full mt-1 px-4 py-2.5 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => setShowPassword(!showPassword)}
                                                    className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-gray-700"
                                                >
                                                    {showPassword ? (
                                                        <EyeSlashIcon className="h-5 w-5" />
                                                    ) : (
                                                        <EyeIcon className="h-5 w-5" />
                                                    )}
                                                </button>
                                            </div>
                                        </div>

                                        <button
                                            type="submit"
                                            className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white py-2.5 rounded-lg font-semibold shadow-md transition-all duration-200"
                                        >
                                            Login
                                        </button>
                                    </form>
                                </div>
                            )}
                        </div>

                        {/* Mobile Menu Toggle */}
                        <button
                            onClick={toggleMobileMenu}
                            className="md:hidden p-2 rounded-md text-gray-700 hover:text-orange-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-orange-500"
                            aria-label="Toggle mobile menu"
                        >
                            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <div
                className={`md:hidden fixed top-16 right-0 w-80 bg-white shadow-lg border-l border-gray-200 transform transition-transform duration-300 ease-in-out z-40 ${
                    isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
                }`}
            >
                <div className="px-6 py-4 space-y-3">
                    {["home", "services", "projects", "about", "contact"].map((id) => (
                        <button
                            key={id}
                            onClick={() => handleScroll(id)}
                            className="block w-full text-left px-4 py-3 text-gray-700 hover:text-orange-500 hover:bg-gray-50 rounded-lg font-medium transition-colors"
                        >
                            {id.charAt(0).toUpperCase() + id.slice(1)}
                        </button>
                    ))}

                    <div className="pt-4 border-t border-gray-100">
                        <button
                            onClick={() => handleScroll("footer")}
                            className="w-full bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-medium"
                        >
                            Call Now
                        </button>
                    </div>
                </div>
            </div>

            {/* Overlay for Mobile Menu */}
            {isMobileMenuOpen && (
                <div
                    className="md:hidden fixed inset-0 bg-transparent bg-opacity-25 backdrop-blur-sm z-30 top-16"
                    onClick={() => setIsMobileMenuOpen(false)}
                />
            )}
        </header>
    );
}
