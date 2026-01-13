"use client";

import { PageHeader } from "@/components/layout/PageHeader";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { fetchAPI } from "@/lib/strapi";
import Link from "next/link";
import { ArrowRight, Loader2 } from "lucide-react";

export default function SearchPage() {
    const searchParams = useSearchParams();
    const query = searchParams.get("q") || "";

    // We'll store results from multiple collections
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const [results, setResults] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!query) return;

        async function doSearch() {
            setLoading(true);
            try {
                // Parallel search across different content types
                // Note: In a real production app with Meilisearch or Algolia, this would be one call.
                // With basic Strapi, we filter each collection.

                const [programs, articles, stories] = await Promise.all([
                    fetchAPI("/programs", {
                        filters: {
                            $or: [
                                { title: { $containsi: query } },
                                { description: { $containsi: query } }
                            ]
                        }
                    }),
                    fetchAPI("/articles", {
                        filters: {
                            $or: [
                                { title: { $containsi: query } },
                                { excerpt: { $containsi: query } }
                            ]
                        }
                    }),
                    fetchAPI("/impact-stories", {
                        filters: {
                            $or: [
                                { title: { $containsi: query } },
                                { summary: { $containsi: query } }
                            ]
                        }
                    })
                ]);

                const combined = [
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    ...(programs.data?.map((p: any) => ({ ...p, type: 'Program', link: `/programs/${p.slug}` })) || []),
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    ...(articles.data?.map((a: any) => ({ ...a, type: 'News', link: '/news' })) || []), // News pages are static listing for now, ideally dynamic
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    ...(stories.data?.map((s: any) => ({ ...s, type: 'Impact Story', link: '/impact' })) || [])
                ];

                setResults(combined);

            } catch (error) {
                console.error("Search failed", error);
            } finally {
                setLoading(false);
            }
        }

        doSearch();
    }, [query]);

    return (
        <div>
            <PageHeader
                title="Search Results"
                description={`Showing results for "${query}"`}
            />

            <section className="py-20 container mx-auto px-6 max-w-4xl">
                {loading ? (
                    <div className="flex justify-center py-12">
                        <Loader2 className="h-8 w-8 animate-spin text-primary" />
                    </div>
                ) : (
                    <div className="space-y-8">
                        {results.length === 0 ? (
                            <p className="text-center text-muted-foreground text-lg">
                                No results found for &quot;{query}&quot;. Try different keywords.
                            </p>
                        ) : (
                            results.map((item, idx) => (
                                <div key={idx} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-xs font-bold text-primary bg-primary/5 px-2 py-1 rounded-md uppercase tracking-wider">
                                            {item.type}
                                        </span>
                                    </div>
                                    <h3 className="text-xl font-bold mb-2 text-foreground">
                                        <Link href={item.link || '#'} className="hover:text-primary transition-colors">
                                            {item.title}
                                        </Link>
                                    </h3>
                                    <p className="text-muted-foreground mb-4 line-clamp-2">
                                        {item.description || item.excerpt || item.summary}
                                    </p>
                                    <Link href={item.link || '#'} className="text-sm font-semibold text-primary flex items-center hover:underline">
                                        View Details <ArrowRight className="ml-1 h-3 w-3" />
                                    </Link>
                                </div>
                            ))
                        )}
                    </div>
                )}
            </section>
        </div>
    );
}
