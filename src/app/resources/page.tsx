import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { FileText, Download } from "lucide-react";

const resources = [
    {
        category: "Annual Reports",
        items: [
            { title: "Annual Report 2024", size: "2.4 MB", date: "Jan 2025" },
            { title: "Annual Report 2023", size: "1.8 MB", date: "Jan 2024" },
            { title: "Annual Report 2022", size: "3.1 MB", date: "Jan 2023" },
        ]
    },
    {
        category: "Research & Publications",
        items: [
            { title: "Study on Girls' Education Barriers in Oromia", size: "5.6 MB", date: "Nov 2024" },
            { title: "Child Labor Assessment 2023", size: "4.2 MB", date: "Aug 2023" },
        ]
    },
    {
        category: "Policies",
        items: [
            { title: "Child Safeguarding Policy", size: "1.2 MB", date: "Updated 2024" },
            { title: "Anti-Fraud & Corruption Policy", size: "0.8 MB", date: "Updated 2023" },
        ]
    }
];

export default function ResourcesPage() {
    return (
        <div>
            <PageHeader
                title="Resources"
                description="Access our latest reports, research findings, and organizational policies."
            />

            <section className="py-20 container mx-auto px-6">
                <div className="space-y-16">
                    {resources.map((section) => (
                        <div key={section.category}>
                            <h2 className="text-2xl font-bold mb-6 text-foreground border-b border-gray-100 pb-2">{section.category}</h2>
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {section.items.map((item, idx) => (
                                    <div key={idx} className="flex items-start p-6 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                                        <div className="h-12 w-12 bg-red-50 rounded-lg flex items-center justify-center mr-4 shrink-0 text-red-500">
                                            <FileText className="h-6 w-6" />
                                        </div>
                                        <div className="flex-grow">
                                            <h3 className="font-semibold text-foreground mb-1 line-clamp-2">{item.title}</h3>
                                            <p className="text-xs text-muted-foreground mb-4">{item.date} • {item.size}</p>
                                            <Button variant="outline" size="sm" className="w-full h-9 border-gray-200 text-gray-600 hover:text-primary hover:border-primary">
                                                <Download className="mr-2 h-3 w-3" /> Download PDF
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
