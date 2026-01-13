import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, MoveRight, Heart, BookOpen } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-[#F0F2F5]">

      {/* 1. Hero Section - Contained Card Style */}
      <section className="container mx-auto px-4 md:px-6 py-6 h-auto md:h-[85vh] min-h-[600px]">
        <div className="relative w-full h-full bg-primary rounded-[3rem] overflow-hidden flex flex-col md:flex-row shadow-2xl">

          {/* Left Content */}
          <div className="md:w-1/2 p-10 md:p-16 lg:p-20 flex flex-col justify-center z-10 text-white relative">
            <span className="text-accent font-bold tracking-widest uppercase mb-4 text-sm">
              EST. 1995 • ETHIOPIA
            </span>
            <h1 className="text-6xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tight mb-8 leading-[0.9]">
              Empowering <br />
              the Future <span className="text-accent">.</span>
            </h1>
            <p className="text-lg md:text-xl text-white/80 font-normal mb-10 max-w-lg leading-relaxed">
              CHADET protects vulnerable children, promotes quality education, and empowers communities to break the cycle of poverty.
            </p>

            <div className="flex items-center gap-6">
              <Link href="/get-involved">
                <Button className="rounded-full h-14 px-10 bg-white text-primary hover:bg-white/90 font-bold text-lg shadow-xl">
                  Donate Now
                </Button>
              </Link>
              <Link href="/about" className="flex items-center text-white text-lg font-medium hover:underline underline-offset-4 group">
                Who We Are <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Right Image */}
          <div className="md:w-1/2 relative h-full min-h-[400px]">
            <Image
              src="/hero-placeholder.jpg"
              alt="Smiling woman and child"
              fill
              className="object-cover"
              priority
            />
            {/* Overlay for better text contrast if mobile stacks */}
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent md:hidden" />
          </div>

        </div>
      </section>

      {/* 2. Partner / Logo Strip */}
      <section className="py-12 container mx-auto px-6">
        <div className="flex flex-wrap justify-between items-center gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          {/* Placeholders for logos (Text for now to visualize layout) */}
          {['UNICEF', 'Save the Children', 'USAID', 'Oak Foundation', 'CSSP'].map((partner) => (
            <span key={partner} className="text-xl md:text-2xl font-bold font-serif text-gray-400">
              {partner.toUpperCase()}
            </span>
          ))}
        </div>
      </section>

      {/* 3. Stats / "Properties" Style Section */}
      <section className="py-12 container mx-auto px-6">
        <div className="bg-white rounded-[3rem] p-12 md:p-20 shadow-sm border border-gray-100">

          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Our Reach</h2>
              <p className="text-muted-foreground text-lg max-w-md">Measuring our impact across decades of dedicated service to Ethiopian communities.</p>
            </div>
            <Button variant="outline" className="rounded-full border-2 border-primary/20 hover:border-primary text-primary px-8">
              View Annual Reports
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Stat 1 */}
            <div className="group p-8 bg-gray-50 rounded-[2rem] hover:bg-primary hover:text-white transition-all duration-300">
              <h3 className="text-6xl font-bold mb-4 group-hover:text-white text-primary">150k+</h3>
              <p className="text-lg font-medium text-muted-foreground group-hover:text-white/90">Children Supported</p>
              <p className="text-sm mt-4 text-muted-foreground/80 group-hover:text-white/70">
                Across education, protection, and health programs.
              </p>
            </div>
            {/* Stat 2 */}
            <div className="group p-8 bg-gray-50 rounded-[2rem] hover:bg-primary hover:text-white transition-all duration-300">
              <h3 className="text-6xl font-bold mb-4 group-hover:text-white text-primary">28+</h3>
              <p className="text-lg font-medium text-muted-foreground group-hover:text-white/90">Years of Service</p>
              <p className="text-sm mt-4 text-muted-foreground/80 group-hover:text-white/70">
                Consistently delivering value since 1995.
              </p>
            </div>
            {/* Stat 3 */}
            <div className="group p-8 bg-gray-50 rounded-[2rem] hover:bg-primary hover:text-white transition-all duration-300">
              <h3 className="text-6xl font-bold mb-4 group-hover:text-white text-primary">10k+</h3>
              <p className="text-lg font-medium text-muted-foreground group-hover:text-white/90">Families Empowered</p>
              <p className="text-sm mt-4 text-muted-foreground/80 group-hover:text-white/70">
                Through livelihood and economic strengthening.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Plan / Mission Section - Left Text Right Image */}
      <section className="py-12 container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2 space-y-8">
            <span className="text-accent font-bold tracking-widest uppercase">Our Mission</span>
            <h2 className="text-4xl md:text-6xl font-bold text-foreground leading-tight">
              We design <br />
              <span className="text-primary">pathways to hope.</span>
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              CHADET envisions a society where all children are protected, cared for, and given the opportunity to reach their full potential.
            </p>

            <div className="space-y-6 pt-4">
              <div className="flex gap-4">
                <div className="flex items-center justify-center shrink-0">
                  <Heart className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h4 className="text-xl font-bold">Child Protection</h4>
                  <p className="text-muted-foreground">Safeguarding children from abuse and neglect.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex items-center justify-center shrink-0">
                  <BookOpen className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h4 className="text-xl font-bold">Quality Education</h4>
                  <p className="text-muted-foreground">Ensuring access to inclusive learning environments.</p>
                </div>
              </div>
            </div>

            <Button className="mt-8 rounded-full h-12 px-8 bg-foreground text-background hover:bg-foreground/90">
              View Our Strategy <MoveRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <div className="lg:w-1/2 relative">
            <div className="relative h-[600px] w-full rounded-[3rem] overflow-hidden shadow-2xl">
              <Image
                src="/hero-placeholder.jpg" // Reuse placeholder for now
                alt="Mission in action"
                fill
                className="object-cover scale-105"
              />
              {/* Floating Card Detail */}
              <div className="absolute bottom-8 left-8 bg-white/90 backdrop-blur p-6 rounded-2xl max-w-xs shadow-lg">
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-xs font-bold text-primary uppercase">Live Project</span>
                </div>
                <p className="font-bold text-foreground">Girls&apos; Education Challenge</p>
                <p className="text-sm text-muted-foreground">Amhara Region, Ethiopia</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Clean CTA Section */}
      <section className="py-24 container mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-8">Ready to make a difference?</h2>
        <div className="flex flex-center justify-center gap-4">
          <Button size="lg" className="rounded-full px-10 h-14 text-lg bg-primary text-primary-foreground hover:bg-primary/90">
            Donate Now
          </Button>
          <Button size="lg" variant="outline" className="rounded-full px-10 h-14 text-lg border-2">
            Volunteer
          </Button>
        </div>
      </section>
    </div>
  );
}
