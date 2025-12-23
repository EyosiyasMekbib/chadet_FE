import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Heart, BookOpen, Users, Globe } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] w-full flex items-center justify-center overflow-hidden">
        {/* Background Image Placeholder - using a subtle gradient/pattern for now until real image */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/70 z-10" />
        <div className="absolute inset-0 z-0">
          <Image
            src="/hero-placeholder.jpg" // We need to add this or use a solid color
            alt="Ethiopian children smiling"
            fill
            className="object-cover"
            priority
          />
          {/* Fallback if image missing is covered by the gradient mostly */}
          <div className="absolute inset-0 bg-primary" />
        </div>

        <div className="relative z-20 container mx-auto px-4 text-center text-white space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight max-w-4xl mx-auto">
            Empowering Children, Transforming Communities
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto text-white/90">
            CHADET protects vulnerable children, promotes education, and supports livelihoods across Ethiopia.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 w-full sm:w-auto">
              Donate Now
            </Button>
            <Button size="lg" variant="outline" className="bg-white/10 text-white border-white/20 hover:bg-white/20 w-full sm:w-auto">
              Our Programs
            </Button>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <h3 className="text-4xl font-bold text-primary">28+</h3>
              <p className="text-muted-foreground">Years of Service</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-4xl font-bold text-primary">150k+</h3>
              <p className="text-muted-foreground">Children Supported</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-4xl font-bold text-primary">45+</h3>
              <p className="text-muted-foreground">Projects Completed</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-4xl font-bold text-primary">10k+</h3>
              <p className="text-muted-foreground">Families Empowered</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2 space-y-6">
              <h2 className="text-3xl font-bold text-foreground">Dedicated to Child Protection and Development</h2>
              <p className="text-muted-foreground leading-relaxed">
                Founded in 1995, CHADET is a Resident Charity committed to ensuring that children, specifically those in difficult circumstances, are protected, educated, and valued.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We work directly with communities to address the root causes of poverty and vulnerability, focusing on girls' education, street-connected children, and family livelihoods.
              </p>
              <Link href="/about" className="inline-flex items-center text-primary font-semibold hover:underline">
                Read our full history <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
            <div className="md:w-1/2 relative h-[400px] w-full rounded-2xl overflow-hidden shadow-xl bg-gray-200">
              {/* Placeholder for About Image */}
              <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                [Image: Field worker with children]
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Programs Preview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold mb-4">Our Key Programs</h2>
            <p className="text-muted-foreground">
              We implement holistic programs designed to create sustainable change.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Program 1 */}
            <div className="bg-white rounded-xl border border-border overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-green-100 flex items-center justify-center">
                <Heart className="h-12 w-12 text-primary" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">Child Safeguarding</h3>
                <p className="text-muted-foreground mb-4">
                  Protecting children from abuse, exploitation, and neglect through community-based structures.
                </p>
                <Link href="/programs/safeguarding" className="text-primary font-medium hover:underline">Learn more</Link>
              </div>
            </div>

            {/* Program 2 */}
            <div className="bg-white rounded-xl border border-border overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-blue-100 flex items-center justify-center">
                <BookOpen className="h-12 w-12 text-blue-600" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">Quality Education</h3>
                <p className="text-muted-foreground mb-4">
                  Improving access to quality education, with a special focus on keeping girls in school.
                </p>
                <Link href="/programs/education" className="text-primary font-medium hover:underline">Learn more</Link>
              </div>
            </div>

            {/* Program 3 */}
            <div className="bg-white rounded-xl border border-border overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-yellow-100 flex items-center justify-center">
                <Users className="h-12 w-12 text-yellow-600" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">Livelihood Empowerment</h3>
                <p className="text-muted-foreground mb-4">
                  Supporting families with income-generating activities to ensure they can provide for their children.
                </p>
                <Link href="/programs/livelihoods" className="text-primary font-medium hover:underline">Learn more</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Join Us in Making a Difference</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Your support can help us reach more vulnerable children and change lives forever.
          </p>
          <div className="flex justify-center gap-4">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90">
              Partner With Us
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
              Donate
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
