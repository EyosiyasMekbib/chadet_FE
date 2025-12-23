import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";

const impactStories = [
    {
        id: 1,
        title: "Breaking Barriers for Girls in Amhara",
        category: "Girls' Education",
        summary: "How 14-year-old Lemlem avoided early marriage and became top of her class through CHADET's support.",
        image: "/hero-placeholder.jpg" // Using placeholder
    },
    {
        id: 2,
        title: "From Street to School",
        category: "Child Protection",
        summary: "The journey of 50 street-connected children who were reintegrated into formal education last year.",
        image: "/hero-placeholder.jpg"
    },
    {
        id: 3,
        title: "Empowering Mothers, Sustaining Families",
        category: "Livelihood",
        summary: "A cooperative of 20 women in Addis Ababa is now exporting local crafts thanks to seed funding.",
        image: "/hero-placeholder.jpg"
    }
];

export default function ImpactPage() {
    return (
        <div>
            <PageHeader
                title="Our Impact"
                description="Real stories of change, resilience, and hope from the communities we serve."
            />

            {/* Stories Grid */}
            <section className="py-20 container mx-auto px-6">
                <h2 className="text-3xl font-bold mb-12 text-center">Success Stories</h2>
                <div className="grid md:grid-cols-3 gap-8">
                    {impactStories.map((story) => (
                        <div key={story.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
                            <div className="h-48 bg-gray-200 relative overflow-hidden">
                                {/* Placeholder for story image */}
                                <div className="absolute inset-0 bg-primary/10 group-hover:scale-105 transition-transform duration-500" />
                            </div>
                            <div className="p-8">
                                <span className="text-xs font-bold text-accent tracking-wider uppercase mb-2 block">{story.category}</span>
                                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{story.title}</h3>
                                <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
                                    {story.summary}
                                </p>
                                <Button variant="link" className="p-0 h-auto text-primary font-semibold">
                                    Read Full Story <ArrowRight className="ml-2 h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Testimonial Section */}
            <section className="py-20 bg-primary text-white">
                <div className="container mx-auto px-6 text-center max-w-4xl">
                    <Quote className="h-12 w-12 mx-auto mb-6 text-accent opacity-50" />
                    <blockquote className="text-2xl md:text-4xl font-light leading-relaxed mb-8">
                        "CHADET didn't just give me school supplies; they gave me the confidence to believe that I matter. Today, I am studying engineering because they stood by me."
                    </blockquote>
                    <cite className="not-italic opacity-80 font-medium tracking-wide">
                        — Tigist, Former Beneficiary
                    </cite>
                </div>
            </section>
        </div>
    );
}
