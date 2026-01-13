"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { cn } from "@/lib/utils";

const navigation = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Programs", href: "/programs" },
    { name: "Impact", href: "/impact" },
    { name: "News", href: "/news" },
    { name: "Resources", href: "/resources" },
    { name: "Get Involved", href: "/get-involved" },
    { name: "Work With Us", href: "/careers" },
    { name: "Contact", href: "/contact" },
];

export function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const pathname = usePathname();
    const router = useRouter();

    // Close mobile menu when route changes
    useEffect(() => {
        setIsOpen(false);
        setIsSearchOpen(false);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [pathname]);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
            setIsSearchOpen(false);
        }
    };

    return (
        <header className="relative md:sticky md:top-0 z-50 w-full bg-[#F0F2F5] border-b border-gray-100/50">
            <div className="container mx-auto px-6 md:px-12 h-24 flex items-center justify-between">

                {/* Logo */}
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

                {/* Desktop Nav */}
                <nav className="hidden lg:flex items-center gap-6">
                    {navigation.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={cn(
                                    "text-sm font-medium transition-colors",
                                    isActive
                                        ? "text-primary font-semibold"
                                        : "text-gray-600 hover:text-primary"
                                )}
                            >
                                {item.name}
                            </Link>
                        )
                    })}
                </nav>

                {/* Actions */}
                <div className="hidden md:flex flex-1 justify-end items-center gap-4">
                    {/* Search Toggle */}
                    <div className="relative">
                        {isSearchOpen ? (
                            <form onSubmit={handleSearch} className="flex items-center absolute right-0 top-1/2 -translate-y-1/2 bg-white shadow-lg rounded-full border border-gray-100 pr-2 pl-4 py-1.5 w-[250px] animate-in slide-in-from-right-10 fade-in duration-200">
                                <input
                                    type="text"
                                    placeholder="Search..."
                                    className="flex-grow bg-transparent border-none outline-none text-sm placeholder:text-gray-400"
                                    autoFocus
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    onBlur={() => !searchQuery && setIsSearchOpen(false)}
                                />
                                <button type="button" onClick={() => setIsSearchOpen(false)} className="p-1 hover:bg-gray-100 rounded-full">
                                    <X className="h-4 w-4 text-gray-500" />
                                </button>
                            </form>
                        ) : (
                            <Button
                                variant="ghost"
                                size="icon"
                                className="rounded-full text-gray-500 hover:text-primary hover:bg-primary/5"
                                onClick={() => setIsSearchOpen(true)}
                            >
                                <Search className="h-5 w-5" />
                            </Button>
                        )}
                    </div>

                    <Link href="/get-involved">
                        <Button className="rounded-full px-6 font-semibold bg-primary hover:bg-primary/90 text-white shadow-md transition-all hover:scale-105 active:scale-95">
                            Donate Now
                        </Button>
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden p-2 text-gray-600"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Nav */}
            {isOpen && (
                <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-gray-100 shadow-xl p-6 animate-in slide-in-from-top-5">
                    <form onSubmit={handleSearch} className="mb-6 relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search..."
                            className="w-full bg-gray-50 border border-gray-100 rounded-xl py-3 pl-10 pr-4 outline-none focus:ring-2 focus:ring-primary/20"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </form>
                    <nav className="flex flex-col gap-4">
                        {navigation.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={cn(
                                    "text-lg font-medium py-2 border-b border-gray-50",
                                    pathname === item.href ? "text-primary border-primary/20" : "text-gray-600"
                                )}
                            >
                                {item.name}
                            </Link>
                        ))}
                        <Link href="/get-involved" className="mt-4">
                            <Button className="w-full rounded-xl size-lg bg-primary text-white">
                                Donate Now
                            </Button>
                        </Link>
                    </nav>
                </div>
            )}
        </header>
    );
}
