import { PageHeader } from "@/components/layout/PageHeader";
import { ArrowRight, Heart, BookOpen, Users, Lightbulb, GraduationCap, Network, Activity } from "lucide-react";
import Link from "next/link";
import { fetchAPI } from "@/lib/strapi";

// Static fallback data
const staticPrograms = [
    {
        title: "Child Safeguarding and Protection",
        slug: "child-safeguarding",
        description: "Establishing community-based structures to protect children from abuse, exploitation, and neglect.",
        icon: "Heart"
    },
    {
        title: "Education and Early Childhood Development",
        slug: "education-ecd",
        description: "Improving access to quality inclusive education and early childhood care for vulnerable children.",
        icon: "BookOpen"
    },
    {
        title: "Girls’ Education",
        slug: "girls-education",
        description: "Tackling barriers to girls' education through material support, tutorial classes, and community awareness.",
        icon: "GraduationCap"
    },
    {
        title: "Livelihoods and Economic Empowerment",
        slug: "livelihoods",
        description: "Empowering families with income-generating activities and VSLA groups to sustainably support their children.",
        icon: "Users"
    },
    {
        title: "Capacity Development",
        slug: "capacity-development",
        description: "Strengthening the capacity of CSOs, government partners, and community groups.",
        icon: "Lightbulb"
    },
    {
        title: "Research and Networking",
        slug: "research-networking",
        description: "Conducting evidence-based research and building networks to advocate for child rights.",
        icon: "Network"
    }
];

// Icon mapping
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const IconMap: Record<string, any> = {
    Heart,
    BookOpen,
    GraduationCap,
    Users,
    Lightbulb,
    Network,
    Activity // Default fallback
};

async function getPrograms() {
    try {
        const res = await fetchAPI("/programs", { populate: "*" });
        if (res.data && res.data.length > 0) {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            return res.data.map((item: any) => ({
                title: item.title,
                slug: item.slug,
                description: item.description,
                icon: item.icon || "Activity"
            }));
        }
        return [];
    } catch (error) {
        // console.error("CMS not reachable, using static data");
        return [];
    }
}

export default async function ProgramsPage() {
    const apiPrograms = await getPrograms();
    const programs = apiPrograms.length > 0 ? apiPrograms : staticPrograms;

    return (
        <div>
            <PageHeader
                title="Our Programs"
                description="We implement holistic, integrated programs designed to address the root causes of poverty and vulnerability."
            />

            <section className="py-20 container mx-auto px-6">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                    {programs.map((program: any) => {
                        const Icon = IconMap[program.icon] || IconMap.Activity;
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
