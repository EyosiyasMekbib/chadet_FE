import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { fetchAPI } from "@/lib/strapi";
import ReactMarkdown from 'react-markdown';

async function getProgram(slug: string) {
    try {
        const res = await fetchAPI("/programs", {
            filters: {
                slug: {
                    $eq: slug
                }
            },
            populate: "*"
        });

        if (res.data && res.data.length > 0) {
            return res.data[0];
        }
        return null;
    } catch (e) {
        return null;
    }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    const slug = (await params).slug;
    const program = await getProgram(slug);

    if (!program) return { title: "Program Not Found" };

    return {
        title: program.title,
        description: program.description,
        openGraph: {
            title: program.title,
            description: program.description,
            // images: [getStrapiMedia(program.coverImage?.url)]
        }
    };
}

export default async function ProgramDetailPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const slug = (await params).slug;
    const program = await getProgram(slug);

    if (!program) {
        notFound();
    }

    return (
        <div>
            <PageHeader
                title={program.title}
                description={program.description}
            />

            <div className="container mx-auto px-6 py-16">
                <Link href="/programs" className="inline-flex items-center text-muted-foreground hover:text-primary mb-8">
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back to Programs
                </Link>

                <div className="grid md:grid-cols-3 gap-12">
                    {/* Main Content */}
                    <div className="md:col-span-2 space-y-12">
                        <section className="prose prose-lg prose-headings:font-bold prose-headings:text-foreground prose-p:text-muted-foreground prose-li:text-muted-foreground prose-strong:text-foreground max-w-none">
                            <h2 className="text-2xl font-bold mb-4">Program Overview</h2>
                            <p>{program.description}</p>
                        </section>

                        {/* Objectives Section - Rendering Markdown */}
                        {program.objectives && (
                            <section>
                                <h2 className="text-2xl font-bold mb-4">Key Objectives & Policy</h2>
                                <div className="prose prose-blue prose-p:text-gray-700 prose-li:text-gray-700 max-w-none">
                                    <ReactMarkdown>{program.objectives}</ReactMarkdown>
                                </div>
                            </section>
                        )}

                        {/* Activities Section - Rendering Markdown */}
                        {program.activities && (
                            <section>
                                <h2 className="text-2xl font-bold mb-4">Key Activities</h2>
                                <div className="bg-gray-50 rounded-xl p-8 border border-gray-100">
                                    <div className="prose prose-blue prose-p:text-gray-700 prose-li:text-gray-700 max-w-none">
                                        <ReactMarkdown>{program.activities}</ReactMarkdown>
                                    </div>
                                </div>
                            </section>
                        )}
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-8">
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <h3 className="font-bold text-lg mb-4">Program Details</h3>
                            <div className="space-y-4 text-sm">
                                <div>
                                    <p className="text-gray-500">Geographic Coverage</p>
                                    <p className="font-medium">{program.location || "Oromia, Amhara, Addis Ababa"}</p>
                                </div>
                                <div>
                                    <p className="text-gray-500">Beneficiaries</p>
                                    <p className="font-medium">{program.beneficiaries || "Children, Youth, Women"}</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-primary/5 p-6 rounded-xl border border-primary/10">
                            <h3 className="font-bold text-lg mb-4 text-primary">Support This Program</h3>
                            <p className="text-sm text-gray-600 mb-6">
                                Your donation directly impacts the success of this initiative.
                            </p>
                            <Link href="/get-involved">
                                <Button className="w-full">Donate Now</Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
