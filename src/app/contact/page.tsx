import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { Mail, MapPin, Phone, Clock, Send } from "lucide-react";

export default function ContactPage() {
    return (
        <div>
            <PageHeader
                title="Contact Us"
                description="We'd love to hear from you. Get in touch with our team for partnerships, donations, or general inquiries."
            />

            <section className="py-20 container mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-16">

                    {/* Contact Information */}
                    <div className="space-y-10">
                        <div>
                            <h2 className="text-3xl font-bold mb-6 text-foreground">Get in touch</h2>
                            <p className="text-muted-foreground text-lg leading-relaxed">
                                Whether you have a question about our programs, want to partner with us, or are interested in volunteering, our team is ready to answer all your questions.
                            </p>
                        </div>

                        <div className="space-y-6">
                            <div className="flex items-start">
                                <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0 mr-4 text-primary">
                                    <MapPin className="h-5 w-5" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-foreground mb-1">Head Office</h3>
                                    <p className="text-muted-foreground">
                                        Yeka Sub-city, Woreda 09, House No. 423<br />
                                        Addis Ababa, Ethiopia
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start">
                                <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0 mr-4 text-primary">
                                    <Phone className="h-5 w-5" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-foreground mb-1">Phone</h3>
                                    <p className="text-muted-foreground">+251 116 45 61 72</p>
                                    <p className="text-muted-foreground">+251 116 45 61 73</p>
                                </div>
                            </div>

                            <div className="flex items-start">
                                <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0 mr-4 text-primary">
                                    <Mail className="h-5 w-5" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-foreground mb-1">Email</h3>
                                    <p className="text-muted-foreground">info@chadet.org</p>
                                </div>
                            </div>

                            <div className="flex items-start">
                                <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0 mr-4 text-primary">
                                    <Clock className="h-5 w-5" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-foreground mb-1">Office Hours</h3>
                                    <p className="text-muted-foreground">Mon - Fri: 8:30 AM - 5:30 PM (EAT)</p>
                                </div>
                            </div>
                        </div>

                        {/* Field Offices Box */}
                        <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                            <h3 className="font-bold mb-4">Our Field Offices</h3>
                            <ul className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                                <li className="flex items-center"><span className="w-2 h-2 bg-accent rounded-full mr-2"></span> Bahir Dar</li>
                                <li className="flex items-center"><span className="w-2 h-2 bg-accent rounded-full mr-2"></span> South Wollo</li>
                                <li className="flex items-center"><span className="w-2 h-2 bg-accent rounded-full mr-2"></span> Jimma</li>
                                <li className="flex items-center"><span className="w-2 h-2 bg-accent rounded-full mr-2"></span> Bedele</li>
                            </ul>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-white p-8 md:p-10 rounded-3xl shadow-lg border border-gray-100">
                        <h3 className="text-2xl font-bold mb-6">Send us a message</h3>
                        <form className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label htmlFor="name" className="text-sm font-medium text-gray-700">Full Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                        placeholder="John Doe"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="email" className="text-sm font-medium text-gray-700">Email Address</label>
                                    <input
                                        type="email"
                                        id="email"
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                        placeholder="john@example.com"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="subject" className="text-sm font-medium text-gray-700">Subject</label>
                                <select
                                    id="subject"
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-gray-600 bg-white"
                                >
                                    <option>General Inquiry</option>
                                    <option>Partnership Proposal</option>
                                    <option>Volunteering</option>
                                    <option>Donation Support</option>
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="message" className="text-sm font-medium text-gray-700">Message</label>
                                <textarea
                                    id="message"
                                    rows={5}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
                                    placeholder="How can we help you?"
                                ></textarea>
                            </div>

                            <Button className="w-full h-12 text-lg rounded-xl font-semibold bg-primary text-white hover:bg-primary/90">
                                Send Message <Send className="ml-2 h-4 w-4" />
                            </Button>
                        </form>
                    </div>
                </div>
            </section>

            {/* Map Section */}
            <section className="h-[400px] w-full bg-gray-200 relative">
                {/* Placeholder for Google Maps */}
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126432.55393437256!2d38.7463!3d9.0305!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85cef5ab402d%3A0x8467b6b037a24d49!2sAddis%20Ababa%2C%20Ethiopia!5e0!3m2!1sen!2sus!4v1647000000000!5m2!1sen!2sus"
                    width="100%"
                    height="100%"
                    style={{ border: 0, filter: "grayscale(100%)" }}
                    allowFullScreen={true}
                    loading="lazy"
                    title="Google Map of Addis Ababa"
                ></iframe>
                <div className="absolute inset-0 pointer-events-none bg-primary/10 mix-blend-multiply" />
            </section>
        </div>
    );
}
