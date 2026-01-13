import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { Briefcase, Clock, MapPin } from "lucide-react";
import Link from "next/link";

const dummyVacancies = [
    {
        id: 1,
        title: "Senior Project Officer - Education",
        department: "Programs",
        location: "Addis Ababa",
        type: "Full-time",
        deadline: "Dec 30, 2025"
    },
    {
        id: 2,
        title: "MEAL Coordinator",
        department: "Monitoring & Evaluation",
        location: "Bahir Dar, Amhara",
        type: "Contract",
        deadline: "Jan 15, 2026"
    }
];

export default function CareersPage() {
    return (
        <div>
            <PageHeader
                title="Work With Us"
                description="Join a passionate team dedicated to transforming the lives of children in Ethiopia."
            />

            {/* Why Work with Us */}
            <section className="py-16 container mx-auto px-6 text-center max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold mb-6">Why Join CHADET?</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                    We offer a dynamic, professional environment where you can make a tangible difference.
                    We are committed to fair recruitment, professional development, and safeguarding all children we work with.
                </p>
            </section>

            {/* Vacancy List */}
            <section className="py-16 bg-gray-50">
                <div className="container mx-auto px-6">
                    <h2 className="text-2xl font-bold mb-8 flex items-center">
                        <Briefcase className="mr-3 h-6 w-6 text-primary" />
                        Current Opportunities
                    </h2>

                    <div className="grid gap-6">
                        {dummyVacancies.map((job) => (
                            <div key={job.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:shadow-md transition-shadow">
                                <div>
                                    <h3 className="text-xl font-bold text-foreground mb-2">{job.title}</h3>
                                    <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                                        <span className="flex items-center"><Briefcase className="h-4 w-4 mr-1" /> {job.department}</span>
                                        <span className="flex items-center"><MapPin className="h-4 w-4 mr-1" /> {job.location}</span>
                                        <span className="flex items-center"><Clock className="h-4 w-4 mr-1" /> {job.type}</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="text-sm text-red-500 font-medium">Deadline: {job.deadline}</span>
                                    <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                                        View Details
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-12 p-6 bg-blue-50 rounded-xl border border-blue-100 text-center">
                        <h3 className="font-bold text-blue-900 mb-2">Don&apos;t see a matching role?</h3>
                        <p className="text-blue-700 mb-4">
                            We are always looking for talented volunteers and interns.
                        </p>
                        <Link href="/contact" className="text-primary font-semibold hover:underline">
                            Contact us about volunteering
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
