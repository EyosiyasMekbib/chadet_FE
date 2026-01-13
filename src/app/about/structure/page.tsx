import { PageHeader } from "@/components/layout/PageHeader";

// Simplified visual tree for CSS implementation
// We'll use a specific responsive grid layout for the chart

export default function StructurePage() {
    return (
        <div>
            <PageHeader
                title="Organizational Structure"
                description="Our governance and operational structure ensures accountability, transparency, and effective delivery of services."
            />

            <section className="py-20 container mx-auto px-6 overflow-x-auto">
                <div className="min-w-[1000px] flex flex-col items-center">

                    {/* Level 1 */}
                    <OrgBox title="General Assembly" className="mb-8" />

                    <LineDown height={8} />

                    {/* Level 2 */}
                    <OrgBox title="Board of Directors" className="mb-8" />

                    <LineDown height={8} />

                    {/* Level 3 */}
                    <OrgBox title="Executive Director" className="mb-12" />

                    {/* Level 4 - Horizontal Split */}
                    <div className="relative flex justify-center gap-16 w-full border-t border-gray-300 pt-8">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 -mt-px w-px h-8 bg-gray-300"></div> {/* Connector from parent */}

                        {/* Branch 1 */}
                        <div className="flex flex-col items-center">
                            <div className="h-8 w-px bg-gray-300 absolute top-0 -mt-8"></div>
                            <OrgBox title="Internal Audit Service" />
                        </div>

                        {/* Branch 2 - Main Ops */}
                        <div className="flex flex-col items-center">
                            <OrgBox title="Program Coordinator" />
                            <LineDown height={8} />
                            <div className="flex gap-8 pt-8 border-t border-gray-300 relative">
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 -mt-px w-px h-8 bg-gray-300"></div>
                                <OrgBox title="Project Coordinators" />
                                <OrgBox title="Field Office Managers" />
                            </div>
                        </div>

                        {/* Branch 3 */}
                        <div className="flex flex-col items-center">
                            <OrgBox title="Admin & Finance Head" />
                            <LineDown height={8} />
                            <div className="flex gap-8 pt-8 border-t border-gray-300 relative">
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 -mt-px w-px h-8 bg-gray-300"></div>
                                <OrgBox title="HR & Admin" />
                                <OrgBox title="Finance" />
                            </div>
                        </div>

                        {/* Branch 4 */}
                        <div className="flex flex-col items-center">
                            <OrgBox title="MERL Specialist" />
                        </div>
                    </div>

                </div>
            </section>
        </div>
    );
}

function OrgBox({ title, role, className = "" }: { title: string; role?: string; className?: string }) {
    return (
        <div className={`bg-white p-5 rounded-xl shadow-sm border border-gray-100 text-center w-56 hover:border-primary/50 transition-colors z-10 ${className}`}>
            <h4 className="font-bold text-gray-900">{title}</h4>
            {role && <p className="text-xs text-muted-foreground mt-1">{role}</p>}
        </div>
    );
}

function LineDown({ height = 8 }: { height?: number }) {
    return <div className={`w-px bg-gray-300 h-${height}`}></div>
}
