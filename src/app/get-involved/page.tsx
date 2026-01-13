import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { Heart, Hand, HelpingHand, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function GetInvolvedPage() {
    return (
        <div>
            <PageHeader
                title="Get Involved"
                description="Your support can change lives. Discover ways to contribute to our mission of protecting and empowering vulnerable children."
            />

            <section className="py-20 container mx-auto px-6">
                <div className="grid md:grid-cols-3 gap-8">

                    {/* Donate Card */}
                    <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 text-center flex flex-col items-center group">
                        <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform">
                            <Heart className="h-8 w-8" />
                        </div>
                        <h2 className="text-2xl font-bold mb-4 text-foreground">Make a Donation</h2>
                        <p className="text-muted-foreground mb-8 leading-relaxed">
                            Your financial contribution directly supports scholastic materials, school feeding programs, and emergency support for families.
                        </p>

                        <div className="w-full bg-gray-50 rounded-xl p-4 mb-6 border border-gray-100 text-left">
                            <p className="font-bold text-sm text-gray-800 mb-2">Direct Bank Transfer:</p>
                            <p className="text-sm text-gray-600 font-mono">Commercial Bank of Ethiopia</p>
                            <p className="text-sm text-gray-600 font-mono">Account: 1000008432123</p>
                            <p className="text-sm text-gray-600 font-mono">Swift: CBETETAA</p>
                        </div>

                        <Button className="w-full rounded-full bg-primary text-white hover:bg-primary/90 mt-auto">
                            Donate Online (Coming Soon)
                        </Button>
                    </div>

                    {/* Volunteer Card */}
                    <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 text-center flex flex-col items-center group">
                        <div className="h-16 w-16 bg-yellow-100 rounded-full flex items-center justify-center mb-6 text-yellow-600 group-hover:scale-110 transition-transform">
                            <Hand className="h-8 w-8" />
                        </div>
                        <h2 className="text-2xl font-bold mb-4 text-foreground">Volunteer</h2>
                        <p className="text-muted-foreground mb-8 leading-relaxed">
                            Share your time and skills. We look for passionate individuals to support our field programs, fundraising events, and office operations.
                        </p>
                        <Link href="/careers" className="w-full mt-auto">
                            <Button variant="outline" className="w-full rounded-full border-2 border-yellow-500 text-yellow-700 hover:bg-yellow-50">
                                See Opportunities
                            </Button>
                        </Link>
                    </div>

                    {/* Partner Card */}
                    <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 text-center flex flex-col items-center group">
                        <div className="h-16 w-16 bg-blue-100 rounded-full flex items-center justify-center mb-6 text-blue-600 group-hover:scale-110 transition-transform">
                            <HelpingHand className="h-8 w-8" />
                        </div>
                        <h2 className="text-2xl font-bold mb-4 text-foreground">Partner With Us</h2>
                        <p className="text-muted-foreground mb-8 leading-relaxed">
                            We collaborate with NGOs, government bodies, and corporate partners to scale our impact. Let&apos;s create sustainable change together.
                        </p>
                        <Link href="/contact" className="w-full mt-auto">
                            <Button variant="outline" className="w-full rounded-full border-2 border-blue-500 text-blue-700 hover:bg-blue-50">
                                Contact Partnerships
                            </Button>
                        </Link>
                    </div>

                </div>
            </section>

            {/* Corporate Block */}
            <section className="py-16 bg-gray-50">
                <div className="container mx-auto px-6 text-center">
                    <h2 className="text-2xl font-bold mb-8">Institutional & Corporate Partners</h2>
                    <div className="flex flex-wrap justify-center gap-8 opacity-60">
                        {/* Reusing placeholder partner names */}
                        {['UNICEF', 'Save the Children', 'USAID', 'Oak Foundation', 'CSSP', 'Mastercard Foundation'].map((partner) => (
                            <span key={partner} className="text-xl font-bold font-serif text-gray-400 px-4">
                                {partner.toUpperCase()}
                            </span>
                        ))}
                    </div>
                    <div className="mt-12">
                        <Link href="/contact">
                            <Button variant="link" className="text-primary font-semibold text-lg">
                                Become a Partner <ArrowRight className="ml-2 h-5 w-5" />
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
