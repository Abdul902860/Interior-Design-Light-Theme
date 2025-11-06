"use client";

import {useState, useRef, useEffect} from "react";
import {db, auth} from "../app/firebase"; // import auth also
import {collection, addDoc, getDocs, deleteDoc, doc} from "firebase/firestore";
import {onAuthStateChanged, User} from "firebase/auth";
import toast from "react-hot-toast";
import {Trash2} from "lucide-react";
import * as Dialog from "@radix-ui/react-dialog";

type ImageType = {
    id: string;
    url: string;
    createdAt?: any;
};

const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;
const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
const folder = process.env.NEXT_PUBLIC_CLOUDINARY_FOLDER;

export function PortfolioGallery() {
    const [defaultVisibleCount, setDefaultVisibleCount] = useState(7);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isTransitioning, setIsTransitioning] = useState(false);
    const transitionRef = useRef<HTMLDivElement>(null);
    const [loading, setLoading] = useState(false);
    const [images, setImages] = useState<ImageType[]>([]);
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [deleteId, setDeleteId] = useState<string | null>(null);
    const [isHovered, setIsHovered] = useState(false);
    const [user, setUser] = useState<User | null>(null); // store Firebase user

    const totalSlides = images.length;
    const visibleCount = Math.min(defaultVisibleCount, totalSlides);
    const maxIndex = Math.max(totalSlides - visibleCount, 0);

    const goToSlide = (index: number) => {
        if (totalSlides === 0) return;
        setCurrentIndex(index);
        setIsTransitioning(true);
    };

    const nextSlide = () => {
        if (isTransitioning || totalSlides === 0) return;
        setCurrentIndex((prev) => Math.min(prev + 1, maxIndex));
        setIsTransitioning(true);
    };

    const prevSlide = () => {
        if (isTransitioning || totalSlides === 0) return;
        setCurrentIndex((prev) => Math.max(prev - 1, 0));
        setIsTransitioning(true);
    };

    // auto slide
    useEffect(() => {
        if (totalSlides === 0 || isHovered) return;

        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev < maxIndex ? prev + 1 : 0));
            setIsTransitioning(true);
        }, 3000);

        return () => clearInterval(interval);
    }, [totalSlides, maxIndex, isHovered]);

    const handleTransitionEnd = () => setIsTransitioning(false);

    const getTransform = () => {
        if (totalSlides <= visibleCount) return "none";
        const slideWidth = 100 / visibleCount;
        return `translateX(-${currentIndex * slideWidth}%)`;
    };

    // fetch images
    const fetchImages = async () => {
        const querySnapshot = await getDocs(collection(db, "gallery"));
        const imgs: any[] = [];
        querySnapshot.forEach((docSnap) => {
            imgs.push({id: docSnap.id, ...docSnap.data()});
        });
        setImages(imgs);
    };

    // upload new image
    const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!user) {
            toast.error("You must be logged in to upload ❌");
            return;
        }
        if (!e.target.files || e.target.files.length === 0) return;

        const file = e.target.files[0];
        if (!file) return;
        if (!uploadPreset || !cloudName || !folder) {
            throw new Error("Missing Cloudinary environment variables");
        }
        setLoading(true);

        const data = new FormData();
        data.append("file", file);
        data.append("upload_preset", uploadPreset!);
        data.append("folder", folder!);

        try {
            const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
                method: "POST",
                body: data,
            });
            const uploadedImageURL = await res.json();

            if (uploadedImageURL.secure_url) {
                await addDoc(collection(db, "gallery"), {
                    url: uploadedImageURL.secure_url,
                    createdAt: new Date(),
                });
                fetchImages();
                toast.success("Image uploaded successfully 🎉");
            } else {
                toast.error("Failed to upload image");
            }
        } catch (err) {
            console.error("Upload failed:", err);
            toast.error("Upload failed, please try again.");
        } finally {
            setLoading(false);
            if (fileInputRef.current) fileInputRef.current.value = "";
        }
    };

    // delete image
    const handleDelete = async () => {
        if (!user) {
            toast.error("You must be logged in to delete ❌");
            return;
        }
        if (!deleteId) return;
        try {
            await deleteDoc(doc(db, "gallery", deleteId));
            fetchImages();
            toast.success("Image deleted ✅");
        } catch (err) {
            console.error("Delete failed:", err);
            toast.error("Failed to delete ❌");
        }
        setDeleteId(null);
    };

    useEffect(() => {
        fetchImages();
    }, []);

    // responsive visible count
    useEffect(() => {
        const updateCount = () => {
            if (window.innerWidth > 1024) {
                setDefaultVisibleCount(7);
            } else {
                setDefaultVisibleCount(5);
            }
        };

        updateCount();
        window.addEventListener("resize", updateCount);

        return () => window.removeEventListener("resize", updateCount);
    }, []);

    // track Firebase auth
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
        });
        return () => unsubscribe();
    }, []);

    return (
        <section className=" bg-gray-50 p-2">
            <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
                {/* Upload input only if logged in */}
                {user && (
                    <input
                        ref={fileInputRef}
                        type="file"
                        disabled={loading}
                        onChange={handleUpload}
                        className="block w-full text-sm text-gray-500
             file:mr-4 file:py-2 file:px-4
             file:rounded-lg file:border-0
             file:text-sm file:font-semibold
             file:bg-blue-50 file:text-blue-600
             hover:file:bg-blue-100
             cursor-pointer"
                    />
                )}

                {loading && (
                    <div className="flex items-center space-x-2 mt-3 text-blue-600">
                        <svg
                            className="animate-spin h-5 w-5 text-blue-600"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                        >
                            <circle
                                className="opacity-25"
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="4"
                            ></circle>
                            <path
                                className="opacity-75"
                                fill="currentColor"
                                d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                            ></path>
                        </svg>
                        <span>Uploading...</span>
                    </div>
                )}

                {totalSlides === 0 ? (
                    <p className="text-center text-gray-500">No images uploaded yet</p>
                ) : (
                    <div className="relative">
                        {totalSlides > visibleCount && (
                            <div className="flex justify-center space-x-2 mb-8">
                                {Array.from({length: maxIndex + 1}).map((_, index) => (
                                    <button
                                        key={index}
                                        onClick={() => goToSlide(index)}
                                        className={`w-3 h-3 rounded-full transition-colors ${
                                            index === currentIndex ? "bg-orange-500" : "bg-gray-300"
                                        }`}
                                    />
                                ))}
                            </div>
                        )}

                        {/* Gallery */}
                        <div className="overflow-hidden">
                            <div
                                ref={transitionRef}
                                className="flex"
                                style={{
                                    transform: getTransform(),
                                    transition: isTransitioning ? "transform 0.6s cubic-bezier(0.4,0,0.2,1)" : "none",
                                    width:
                                        totalSlides > visibleCount ? `${(100 * totalSlides) / visibleCount}%` : "auto",
                                }}
                                onTransitionEnd={handleTransitionEnd}
                            >
                                {images.map((img) => (
                                    <div
                                        key={img.id}
                                        className="relative group flex-shrink-0 px-2"
                                        onMouseEnter={() => setIsHovered(true)}
                                        onMouseLeave={() => setIsHovered(false)}
                                        onTouchStart={() => setIsHovered(true)}
                                        onTouchEnd={() => setIsHovered(false)}
                                        onTouchCancel={() => setIsHovered(false)}
                                        style={{
                                            flex: `0 0 ${100 / Math.min(visibleCount, totalSlides)}%`,
                                            maxWidth: `${100 / Math.min(visibleCount, totalSlides)}%`,
                                        }}
                                    >
                                        <img
                                            src={img.url}
                                            alt="Gallery"
                                            className="w-full h-80 md:h-[25rem] object-cover rounded-2xl shadow-lg"
                                        />
                                        <Dialog.Root
                                            open={deleteId === img.id}
                                            onOpenChange={(open) => setDeleteId(open ? img.id : null)}
                                        >
                                            {user && (
                                                <Dialog.Trigger asChild>
                                                    <button className="absolute top-2 right-6 bg-red-600 text-white p-2 rounded-full opacity-100 transition xl:opacity-0 group-hover:opacity-100">
                                                        <Trash2 size={18} />
                                                    </button>
                                                </Dialog.Trigger>
                                            )}
                                            <Dialog.Portal>
                                                <Dialog.Overlay className="fixed inset-0 bg-black/50 data-[state=open]:animate-fadeIn data-[state=closed]:animate-fadeOut" />
                                                <Dialog.Content className="fixed inset-0 flex items-center justify-center z-50">
                                                    <div className="bg-white rounded-lg shadow-lg p-6 max-w-sm w-full data-[state=open]:animate-scaleIn data-[state=closed]:animate-scaleOut">
                                                        <Dialog.Title className="text-lg font-semibold mb-4">
                                                            Delete Image?
                                                        </Dialog.Title>
                                                        <Dialog.Description className="text-gray-600 mb-6">
                                                            Are you sure you want to delete this image? This action
                                                            cannot be undone.
                                                        </Dialog.Description>
                                                        <div className="flex justify-end space-x-3">
                                                            <Dialog.Close asChild>
                                                                <button className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300">
                                                                    No
                                                                </button>
                                                            </Dialog.Close>
                                                            <button
                                                                onClick={handleDelete}
                                                                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                                                            >
                                                                Yes, Delete
                                                            </button>
                                                        </div>
                                                    </div>
                                                </Dialog.Content>
                                            </Dialog.Portal>
                                        </Dialog.Root>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}
