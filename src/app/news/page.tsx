"use client";

import { PageHeader } from "@/components/layout/PageHeader";
import { Calendar, ChevronRight, Share2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { fetchAPI, getStrapiMedia } from "@/lib/strapi";

export default function NewsPage() {
    const [filter, setFilter] = useState("All");
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const [posts, setPosts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadPosts() {
            try {
                const res = await fetchAPI("/articles", { populate: "*", sort: "publishedDate:desc" });
                if (res.data) {
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    const formatted = res.data.map((item: any) => ({
                        id: item.documentId,
                        title: item.title,
                        category: item.category,
                        date: new Date(item.publishedDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
                        image: getStrapiMedia(item.coverImage?.url) || "/hero-placeholder.jpg",
                        excerpt: item.excerpt
                    }));
                    setPosts(formatted);
                }
            } catch (error) {
                console.error("Failed to fetch news", error);
                // Keep default/empty state
            } finally {
                setLoading(false);
            }
        }
        loadPosts();
    }, []);

    const filteredPosts = filter === "All"
        ? posts
        : posts.filter(post => post.category === filter);

    return (
        <div>
            <PageHeader
                title="News & Updates"
                description="Stay informed about our latest activities, upcoming events, and press announcements."
            />

            <section className="py-16 container mx-auto px-6">

                {/* Filters */}
                <div className="flex flex-wrap gap-4 justify-center mb-12">
                    {["All", "News", "Events", "Press Release"].map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setFilter(cat)}
                            className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${filter === cat
                                ? "bg-primary text-white shadow-md"
                                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                {loading ? (
                    <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div></div>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredPosts.map((post) => (
                            <article key={post.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow border border-gray-100 flex flex-col h-full">
                                <div className="relative h-56 w-full">
                                    <Image
                                        src={post.image}
                                        alt={post.title}
                                        fill
                                        className="object-cover"
                                    />
                                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-md text-xs font-bold text-primary uppercase tracking-wide">
                                        {post.category}
                                    </div>
                                </div>

                                <div className="p-6 flex flex-col flex-grow">
                                    <div className="flex items-center text-sm text-gray-500 mb-3 gap-4">
                                        <span className="flex items-center"><Calendar className="h-4 w-4 mr-1" /> {post.date}</span>
                                    </div>

                                    <h3 className="text-xl font-bold mb-3 text-foreground line-clamp-2 hover:text-primary transition-colors cursor-pointer">
                                        <Link href="#">{post.title}</Link>
                                    </h3>

                                    <p className="text-muted-foreground text-sm line-clamp-3 mb-6 flex-grow">
                                        {post.excerpt}
                                    </p>

                                    <div className="flex items-center justify-between pt-4 border-t border-gray-50 mt-auto">
                                        <Link href="#" className="text-primary font-semibold text-sm flex items-center hover:underline">
                                            Read More <ChevronRight className="h-4 w-4 ml-1" />
                                        </Link>
                                        <button className="text-gray-400 hover:text-gray-600">
                                            <Share2 className="h-4 w-4" />
                                        </button>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                )}

                {!loading && filteredPosts.length === 0 && (
                    <div className="text-center py-20 text-gray-500">
                        No posts found. (Make sure to enable Public permissions in Strapi)
                    </div>
                )}

            </section>
        </div>
    );
}
