import { PageHeader } from "@/components/layout/PageHeader";
import { Users, History, Target, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
    return (
        <div>
            <PageHeader
                title="About CHADET"
                description="A Resident Charity dedicated to the protection and holistic development of vulnerable children in Ethiopia since 1995."
            />

            {/* Mission, Vision, Values */}
            <section className="py-20 container mx-auto px-6">
                <div className="grid md:grid-cols-3 gap-12 text-center">
                    <div className="space-y-4 p-8 bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center">
                        <Target className="h-10 w-10 text-primary" />
                        <h3 className="text-2xl font-bold text-foreground">Our Mission</h3>
                        <p className="text-muted-foreground">
                            To ensure that children, specifically those in difficult circumstances, are protected, cared for, and given the opportunity to reach their full potential.
                        </p>
                    </div>
                    <div className="space-y-4 p-8 bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center">
                        <Users className="h-10 w-10 text-primary" />
                        <h3 className="text-2xl font-bold text-foreground">Our Vision</h3>
                        <p className="text-muted-foreground">
                            A society where all children are free from poverty, abuse, and exploitation, and have access to quality education.
                        </p>
                    </div>
                    <div className="space-y-4 p-8 bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center">
                        <History className="h-10 w-10 text-primary" />
                        <h3 className="text-2xl font-bold text-foreground">Our History</h3>
                        <p className="text-muted-foreground">
                            Established in 1995, we have grown from a small project to a leading national NGO working across Oromia, Amhara, and Addis Ababa.
                        </p>
                    </div>
                </div>
            </section>

            {/* Organizational Structure Preview */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col md:flex-row gap-12 items-center">
                        <div className="md:w-1/2 space-y-6">
                            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Transparent Governance & Structure</h2>
                            <p className="text-lg text-muted-foreground">
                                CHADET is governed by a General Assembly and Board of Directors, ensuring accountability and strategic direction. Our dedicated team of professionals brings expertise in child protection, education, and development.
                            </p>
                            <ul className="space-y-3">
                                <li className="flex items-center text-gray-700">
                                    <span className="h-2 w-2 bg-primary rounded-full mr-3" />
                                    General Assembly & Board of Directors
                                </li>
                                <li className="flex items-center text-gray-700">
                                    <span className="h-2 w-2 bg-primary rounded-full mr-3" />
                                    Senior Management Team
                                </li>
                                <li className="flex items-center text-gray-700">
                                    <span className="h-2 w-2 bg-primary rounded-full mr-3" />
                                    Program & Operation Departments
                                </li>
                            </ul>
                            <Link href="/about/structure" className="inline-flex items-center text-primary font-semibold hover:underline mt-4">
                                View Organizational Chart <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </div>
                        <div className="md:w-1/2 h-80 bg-white rounded-2xl shadow-md border border-gray-200 flex items-center justify-center text-muted-foreground">
                            [Placeholder: Visual Org Chart Graphic]
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
