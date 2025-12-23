import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

// Placeholder data - In real app, this would come from Strapi based on the slug
const programsData: Record<string, any> = {
    "education-ecd": {
        title: "Education and Early Childhood Development",
        description: "Improving access to quality inclusive education and early childhood care for vulnerable children.",
        objectives: [
            "Increase enrollment and retention in primary schools",
            "Improve quality of education through teacher training",
            "Expand access to Early Childhood Care and Education (ECCE)"
        ],
        activities: [
            "Construction and renovation of classrooms",
            "Provision of scholastic materials",
            "Training for teachers and PTA members",
            "School feeding programs"
        ]
    },
    "child-safeguarding": {
        title: "Child Safeguarding and Protection",
        description: "Establishing community-based structures to protect children from abuse, exploitation, and neglect.",
        objectives: ["Strengthen community child protection mechanisms", "Provide psychosocial support"],
        activities: ["Training community groups", "Legal aid support"]
    }
    // ... others would be here
};

export default async function ProgramDetailPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const slug = (await params).slug;
    const program = programsData[slug];

    // Fallback for demo purposes if slug doesn't match dummy data
    const displayProgram = program || {
        title: slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
        description: "Detailed description of this program goes here. This content will eventually be managed via the Strapi CMS.",
        objectives: ["Objective 1 placeholder", "Objective 2 placeholder"],
        activities: ["Activity 1 placeholder", "Activity 2 placeholder"]
    };

    return (
        <div>
            <PageHeader
                title={displayProgram.title}
                description={displayProgram.description}
            />

            <div className="container mx-auto px-6 py-16">
                <Link href="/programs" className="inline-flex items-center text-muted-foreground hover:text-primary mb-8">
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back to Programs
                </Link>

                <div className="grid md:grid-cols-3 gap-12">
                    {/* Main Content */}
                    <div className="md:col-span-2 space-y-12">
                        <section>
                            <h2 className="text-2xl font-bold mb-4">Program Overview</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                {displayProgram.description}
                                <br /><br />
                                (Detailed content placeholder: This section will contain the full narrative of the program, explaining the context, the specific challenges being addressed in the implementation areas, and the strategic approach CHADET is taking.)
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold mb-4">Key Objectives</h2>
                            <ul className="grid gap-3">
                                {displayProgram.objectives.map((obj: string, i: number) => (
                                    <li key={i} className="flex items-start">
                                        <CheckCircle2 className="h-5 w-5 text-primary mr-3 shrink-0 mt-1" />
                                        <span className="text-gray-700">{obj}</span>
                                    </li>
                                ))}
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold mb-4">Key Activities</h2>
                            <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                                <ul className="list-disc list-inside space-y-2 text-gray-700">
                                    {displayProgram.activities.map((act: string, i: number) => (
                                        <li key={i}>{act}</li>
                                    ))}
                                </ul>
                            </div>
                        </section>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-8">
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <h3 className="font-bold text-lg mb-4">Program Details</h3>
                            <div className="space-y-4 text-sm">
                                <div>
                                    <p className="text-gray-500">Geographic Coverage</p>
                                    <p className="font-medium">Oromia, Amhara, Addis Ababa</p>
                                </div>
                                <div>
                                    <p className="text-gray-500">Beneficiaries</p>
                                    <p className="font-medium">Children, Youth, Women</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-primary/5 p-6 rounded-xl border border-primary/10">
                            <h3 className="font-bold text-lg mb-4 text-primary">Support This Program</h3>
                            <p className="text-sm text-gray-600 mb-6">
                                Your donation directly impacts the success of this initiative.
                            </p>
                            <Button className="w-full">Donate Now</Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
