import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
    subsets: ["latin"],
    variable: '--font-inter',
    display: 'swap',
});

export const metadata: Metadata = {
    title: "Prenit Raj | AI Developer & Machine Learning Engineer",
    description: "AI Developer specializing in building practical AI systems, machine learning models, and prompt engineering solutions.",
    keywords: ["Prenit Raj", "AI Developer", "Machine Learning Engineer", "Prompt Engineer", "Python", "LLM", "Artificial Intelligence"],
    authors: [{ name: "Prenit Raj" }],
    openGraph: {
        title: "Prenit Raj | AI Developer & Machine Learning Engineer",
        description: "AI Developer specializing in building practical AI systems, machine learning models, and prompt engineering solutions.",
        type: "website",
        locale: "en_US",
    },
    twitter: {
        card: "summary_large_image",
        title: "Prenit Raj | AI Developer & Machine Learning Engineer",
        description: "AI Developer specializing in building practical AI systems, machine learning models, and prompt engineering solutions.",
    },
    robots: {
        index: true,
        follow: true,
    },
};

import SmoothScroll from "@/components/SmoothScroll";

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={inter.variable}>
            <body className={inter.className}>
                <SmoothScroll>
                    {children}
                </SmoothScroll>
            </body>
        </html>
    );
}
