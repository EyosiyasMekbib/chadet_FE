import Link from "next/link";
import Image from "next/image";
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-gray-50 border-t border-border mt-auto">
            <div className="container mx-auto px-4 md:px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

                    {/* Brand & Mission */}
                    <div className="space-y-4">
                        <Link href="/" className="block relative h-10 w-32">
                            <Image
                                src="/logo.png"
                                alt="CHADET Logo"
                                fill
                                className="object-contain object-left"
                            />
                        </Link>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            Empowering children and communities in Ethiopia through protection, education, and livelihood support since 1995.
                        </p>
                        <div className="flex space-x-4">
                            <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                                <Facebook className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                                <Twitter className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                                <Linkedin className="h-5 w-5" />
                            </Link>
                            {/* Instagram might not be standard but good to have prepared */}
                            <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                                <Instagram className="h-5 w-5" />
                            </Link>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-semibold mb-4 text-foreground">Quick Links</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="/about" className="hover:text-primary">About Us</Link></li>
                            <li><Link href="/programs" className="hover:text-primary">Our Programs</Link></li>
                            <li><Link href="/impact" className="hover:text-primary">Impact Stories</Link></li>
                            <li><Link href="/resources" className="hover:text-primary">Resources & Reports</Link></li>
                            <li><Link href="/careers" className="hover:text-primary">Work with Us</Link></li>
                        </ul>
                    </div>

                    {/* Programs */}
                    <div>
                        <h3 className="font-semibold mb-4 text-foreground">Our Focus</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="/programs/child-safeguarding" className="hover:text-primary">Child Protection</Link></li>
                            <li><Link href="/programs/education-ecd" className="hover:text-primary">Quality Education</Link></li>
                            <li><Link href="/programs/livelihoods" className="hover:text-primary">Livelihood</Link></li>
                            <li><Link href="/programs/girls-education" className="hover:text-primary">Girls&apos; Education</Link></li>
                            <li><Link href="/programs/capacity-development" className="hover:text-primary">Capacity Building</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="font-semibold mb-4 text-foreground">Contact Us</h3>
                        <ul className="space-y-3 text-sm text-muted-foreground">
                            <li className="flex items-start">
                                <MapPin className="h-5 w-5 mr-2 text-primary shrink-0" />
                                <span>Addis Ababa, Ethiopia<br />(Specific address needed)</span>
                            </li>
                            <li className="flex items-center">
                                <Phone className="h-5 w-5 mr-2 text-primary shrink-0" />
                                <span>+251 11 123 4567</span>
                            </li>
                            <li className="flex items-center">
                                <Mail className="h-5 w-5 mr-2 text-primary shrink-0" />
                                <span>info@chadet.org</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-border mt-12 pt-8 text-center text-sm text-muted-foreground">
                    <p>© {new Date().getFullYear()} CHADET. All rights reserved. Supporting CHADET&apos;s mission.</p>
                </div>
            </div>
        </footer>
    );
}
