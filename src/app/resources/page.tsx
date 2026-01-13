import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { FileText, Download } from "lucide-react";
import { fetchAPI, getStrapiMedia } from "@/lib/strapi";

// Static fallback
const staticResources = [
    {
        category: "Annual Reports",
        items: [
            { title: "Annual Report 2024", size: "2.4 MB", date: "Jan 2025" },
        ]
    }
];

async function getResources() {
    try {
        const res = await fetchAPI("/resources", { populate: "*" });
        if (res.data && res.data.length > 0) {
            // Group by category
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const grouped = res.data.reduce((acc: any, item: any) => {
                const cat = item.category || "General";
                if (!acc[cat]) acc[cat] = [];
                acc[cat].push({
                    title: item.title,
                    size: item.file?.size ? `${(item.file.size).toFixed(1)} KB` : "PDF",
                    date: item.publicationDate,
                    url: getStrapiMedia(item.file?.url)
                });
                return acc;
            }, {});

            return Object.keys(grouped).map(cat => ({
                category: cat,
                items: grouped[cat]
            }));
        }
        return [];
    } catch (e) {
        return [];
    }
}

export default async function ResourcesPage() {
    const apiResources = await getResources();
    const resources = apiResources.length > 0 ? apiResources : staticResources;

    return (
        <div>
            <PageHeader
                title="Resources"
                description="Access our latest reports, research findings, and organizational policies."
            />

            <section className="py-20 container mx-auto px-6">
                <div className="space-y-16">
                    {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                    {resources.map((section: any) => (
                        <div key={section.category}>
                            <h2 className="text-2xl font-bold mb-6 text-foreground border-b border-gray-100 pb-2">{section.category}</h2>
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                                {section.items.map((item: any, idx: number) => (
                                    <div key={idx} className="flex items-start p-6 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                                        <div className="h-12 w-12 bg-red-50 rounded-lg flex items-center justify-center mr-4 shrink-0 text-red-500">
                                            <FileText className="h-6 w-6" />
                                        </div>
                                        <div className="flex-grow">
                                            <h3 className="font-semibold text-foreground mb-1 line-clamp-2">{item.title}</h3>
                                            <p className="text-xs text-muted-foreground mb-4">{item.date} • {item.size}</p>
                                            {item.url ? (
                                                <a href={item.url} target="_blank" rel="noopener noreferrer">
                                                    <Button variant="outline" size="sm" className="w-full h-9 border-gray-200 text-gray-600 hover:text-primary hover:border-primary">
                                                        <Download className="mr-2 h-3 w-3" /> Download
                                                    </Button>
                                                </a>
                                            ) : (
                                                <Button disabled variant="outline" size="sm" className="w-full h-9">
                                                    Unavailable
                                                </Button>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}

                    {resources.length === 0 && <p className="text-center text-gray-500">No resources available at the moment.</p>}
                </div>
            </section>
        </div>
    );
}
