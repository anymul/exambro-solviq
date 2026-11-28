import { Link } from 'react-router-dom';
import { Mail, MapPin } from 'lucide-react';
import Navbar from '../componenets/Navbar';
import Footer from '../componenets/Footer';
import SEO from '../componenets/SEO';
import { buildBreadcrumbSchema, ENEVOR_ORGANIZATION_SCHEMA, SOCIAL_LINKS, PLAY_STORE_URL, SITE_URL } from '../componenets/Schema';

const URL = `${SITE_URL}/contact`;

const CHANNELS = [
    ['PrepOne on YouTube', SOCIAL_LINKS.youtube],
    ['PrepOne on Instagram', SOCIAL_LINKS.instagram],
    ['Enevor Labs on X', SOCIAL_LINKS.x],
    ['Enevor Labs on LinkedIn', SOCIAL_LINKS.linkedin],
];

export default function Contact() {
    return (
        <div className="min-h-screen bg-wash font-body selection:bg-sun selection:text-ink">
            <SEO
                title="Contact Enevor Labs | PrepOne and CoachOne Support"
                description="Contact Enevor Labs for PrepOne student support, CoachOne demos and partnerships. Email support@enevorlabs.com. Based in Siwan, Bihar."
                canonicalUrl={URL}
                schema={[
                    ENEVOR_ORGANIZATION_SCHEMA,
                    { "@context": "https://schema.org", "@type": "ContactPage", "@id": `${URL}#contactpage`, "url": URL, "name": "Contact Enevor Labs", "about": { "@id": `${SITE_URL}/#organization` } },
                    buildBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Contact', url: '/contact' }])
                ]}
            />
            <Navbar />
            <main>
                <header className="graph-paper bg-brand pb-14 pt-28 text-white lg:pb-20 lg:pt-36">
                    <div className="mx-auto max-w-4xl px-4 sm:px-6">
                        <h1 className="font-display lining-nums text-balance text-4xl font-bold leading-[1.08] tracking-tight sm:text-6xl">Contact Enevor Labs</h1>
                        <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
                            Questions about PrepOne, a CoachOne demo for your institute, or anything else. Email is the fastest way to reach us.
                        </p>
                    </div>
                </header>

                <div className="bg-white">
                    <div className="mx-auto grid max-w-4xl gap-6 px-4 py-14 sm:px-6 md:grid-cols-2 lg:py-20">
                        <section className="sticker bg-butter p-6 text-ink">
                            <Mail className="h-6 w-6" aria-hidden="true" />
                            <h2 className="mt-3 font-display text-xl font-bold">Email</h2>
                            <p className="mt-2 text-sm leading-relaxed text-ink/80">Support, partnerships and data requests.</p>
                            <a href="mailto:support@enevorlabs.com" className="mt-3 inline-block font-extrabold underline decoration-sun decoration-2 underline-offset-4">support@enevorlabs.com</a>
                        </section>
                        <section className="sticker bg-skywash p-6 text-ink">
                            <MapPin className="h-6 w-6" aria-hidden="true" />
                            <h2 className="mt-3 font-display text-xl font-bold">Registered office</h2>
                            <p className="mt-2 text-sm leading-relaxed text-ink/80">Enevor Labs Pvt. Ltd.<br />Siwan, Bihar, India</p>
                        </section>
                        <section className="sticker bg-mintwash p-6 text-ink">
                            <h2 className="font-display text-xl font-bold">Students</h2>
                            <p className="mt-2 text-sm leading-relaxed text-ink/80">Get PrepOne on Google Play, or read the free study material.</p>
                            <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm font-extrabold">
                                <a href={PLAY_STORE_URL} className="underline decoration-sun decoration-2 underline-offset-4">PrepOne on Google Play</a>
                                <Link to="/blog" className="underline decoration-sun decoration-2 underline-offset-4">Study hub</Link>
                            </p>
                        </section>
                        <section className="sticker bg-blush p-6 text-ink">
                            <h2 className="font-display text-xl font-bold">Coaching institutes</h2>
                            <p className="mt-2 text-sm leading-relaxed text-ink/80">See CoachOne with your own question papers in a 20-minute walkthrough.</p>
                            <p className="mt-3 text-sm font-extrabold">
                                <Link to="/book-demo" className="underline decoration-sun decoration-2 underline-offset-4">Book a demo</Link>
                            </p>
                        </section>
                        <section className="md:col-span-2">
                            <h2 className="font-display text-xl font-bold text-ink">Find us online</h2>
                            <ul className="mt-4 flex flex-wrap gap-3">
                                {CHANNELS.map(([label, href]) => (
                                    <li key={href}>
                                        <a href={href} target="_blank" rel="noopener noreferrer" className="sticker-sm block bg-white px-3.5 py-2 text-sm font-extrabold text-ink">{label}</a>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
