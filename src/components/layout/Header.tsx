"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Programs", href: "/programs" },
    { name: "Impact", href: "/impact" },
    { name: "Resources", href: "/resources" },
    { name: "Work With Us", href: "/careers" },
    { name: "Contact", href: "/contact" },
];

export function Header() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="relative md:sticky md:top-0 z-50 w-full bg-[#F0F2F5]">
            <div className="container mx-auto px-6 md:px-12 h-24 flex items-center justify-between">
                {/* Logo - Flex 1 to push Nav center */}
                <div className="flex-1 flex items-center">
                    <Link href="/" className="relative h-10 w-32 flex-shrink-0">
                        <Image
                            src="/logo.png"
                            alt="CHADET Logo"
                            fill
                            className="object-contain object-left"
                            priority
                        />
                    </Link>
                </div>

                {/* Desktop Navigation - Centered */}
                <nav className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-base font-medium text-gray-600 hover:text-black transition-colors"
                        >
                            {link.name}
                        </Link>
                    ))}
                </nav>

                {/* Right Side Actions - Donate Button */}
                <div className="hidden md:flex flex-1 justify-end items-center">
                    <Button
                        variant="primary"
                        className="rounded-full px-8 h-12 bg-primary text-white hover:bg-primary/90 shadow-md"
                    >
                        Donate Now
                    </Button>
                </div>

                {/* Mobile Menu Toggle */}
                <div className="md:hidden flex-1 flex justify-end">
                    <button
                        className="text-black"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label="Toggle menu"
                    >
                        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            {isOpen && (
                <div className="fixed inset-0 top-20 z-40 bg-white border-t border-gray-100 p-6 md:hidden">
                    <nav className="flex flex-col space-y-6">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-xl font-medium text-gray-900"
                                onClick={() => setIsOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Button className="w-full rounded-full bg-primary text-white hover:bg-primary/90 text-lg py-6">
                            Donate Now
                        </Button>
                    </nav>
                </div>
            )}
        </header>
    );
}
