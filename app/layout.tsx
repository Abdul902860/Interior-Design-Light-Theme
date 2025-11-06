import type {Metadata} from "next";
import {GeistSans} from "geist/font/sans";
import {GeistMono} from "geist/font/mono";
import {Analytics} from "@vercel/analytics/next";
import "./globals.css";
import {Toaster} from "react-hot-toast";

export const metadata: Metadata = {
    title: "Sathi Designer - Structural and Interior Work",
    description: "Created with v0",
    generator: "v0.app",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
                {children}
                <Analytics />
                <Toaster position="top-right" reverseOrder={false} />
            </body>
        </html>
    );
}
