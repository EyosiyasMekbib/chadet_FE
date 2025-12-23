import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { ArrowRight, Heart, BookOpen, Users, Lightbulb, GraduationCap, Network } from "lucide-react";
import Link from "next/link";

const programs = [
    {
        title: "Child Safeguarding and Protection",
        slug: "child-safeguarding",
        description: "Establishing community-based structures to protect children from abuse, exploitation, and neglect.",
        icon: Heart,
        color: "text-red-600",
        bgColor: "bg-red-50"
    },
    {
        title: "Education and Early Childhood Development",
        slug: "education-ecd",
        description: "Improving access to quality inclusive education and early childhood care for vulnerable children.",
        icon: BookOpen,
        color: "text-blue-600",
        bgColor: "bg-blue-50"
    },
    {
        title: "Girls’ Education",
        slug: "girls-education",
        description: "Tackling barriers to girls' education through material support, tutorial classes, and community awareness.",
        icon: GraduationCap,
        color: "text-purple-600",
        bgColor: "bg-purple-50"
    },
    {
        title: "Livelihoods and Economic Empowerment",
        slug: "livelihoods",
        description: "Empowering families with income-generating activities and VSLA groups to sustainably support their children.",
        icon: Users,
        color: "text-green-600",
        bgColor: "bg-green-50"
    },
    {
        title: "Capacity Development",
        slug: "capacity-development",
        description: "Strengthening the capacity of CSOs, government partners, and community groups.",
        icon: Lightbulb,
        color: "text-yellow-600",
        bgColor: "bg-yellow-50"
    },
    {
        title: "Research and Networking",
        slug: "research-networking",
        description: "Conducting evidence-based research and building networks to advocate for child rights.",
        icon: Network,
        color: "text-indigo-600",
        bgColor: "bg-indigo-50"
    }
];

export default function ProgramsPage() {
    return (
        <div>
            <PageHeader
                title="Our Programs"
                description="We implement holistic, integrated programs designed to address the root causes of poverty and vulnerability."
            />

            <section className="py-20 container mx-auto px-6">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {programs.map((program) => {
                        const Icon = program.icon;
                        return (
                            <Link
                                href={`/programs/${program.slug}`}
                                key={program.slug}
                                className="group block h-full"
                            >
                                <div className="h-full bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 flex flex-col">
                                    <Icon className="h-10 w-10 text-primary mb-6 group-hover:scale-110 transition-transform" />
                                    <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">
                                        {program.title}
                                    </h3>
                                    <p className="text-muted-foreground mb-6 flex-grow">
                                        {program.description}
                                    </p>
                                    <div className="flex items-center text-primary font-medium mt-auto">
                                        Learn more <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                                    </div>
                                </div>
                            </Link>
                        )
                    })}
                </div>
            </section>
        </div>
    );
}
