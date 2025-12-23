import Image from "next/image";

interface PageHeaderProps {
    title: string;
    description?: string;
    imageSrc?: string;
    className?: string;
}

export function PageHeader({
    title,
    description,
    imageSrc = "/hero-placeholder.jpg", // Default placeholder
    className = ""
}: PageHeaderProps) {
    return (
        <section className={`relative w-full h-[400px] md:h-[500px] flex items-center justify-center overflow-hidden bg-primary ${className}`}>
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src={imageSrc}
                    alt={title}
                    fill
                    className="object-cover opacity-40 mix-blend-overlay"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/60 to-transparent" />
            </div>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-6 text-center text-white space-y-6">
                <h1 className="text-4xl md:text-6xl font-bold tracking-tight">{title}</h1>
                {description && (
                    <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto font-light leading-relaxed">
                        {description}
                    </p>
                )}
            </div>
        </section>
    );
}
