import { Link } from 'react-router-dom';
import Navbar from '../componenets/Navbar';
import Footer from '../componenets/Footer';
import SEO from '../componenets/SEO';
import { buildBreadcrumbSchema, ENEVOR_ORGANIZATION_SCHEMA, ENEVOR_AUTHOR_SCHEMA, SITE_URL, PLAY_STORE_URL } from '../componenets/Schema';
import { Hl } from '../componenets/prepone/ui';
import anmol from '../assets/anmol.webp';
import abhinav from '../assets/abhinav.webp';
import { formatDate } from '../data/articles';

// Trust pages: who writes the material, and the rules we hold it to. Only commitments that the site actually
// keeps are listed here. Add reviewer names to the team page once there are reviewers to name.

const UPDATED = '2026-11-29';
const linkClass = 'font-bold underline decoration-sun decoration-2 underline-offset-4';

const PEOPLE = [
    {
        name: 'Anmol Kumar',
        role: 'Co-founder and CEO',
        photo: anmol,
        bio: 'IIT Gandhinagar alumnus in Mechanical Engineering. Leads the product and technology behind Enevor Labs, and is the author of the PrepOne study guides on this website.',
        link: 'https://www.linkedin.com/in/anmolkumariitgn/',
    },
    {
        name: 'Abhinav Kumar',
        role: 'Co-founder, Operations',
        photo: abhinav,
        bio: 'IIT Gandhinagar alumnus in Chemical Engineering. Runs operations at Enevor Labs, from working with institutes to making sure what we build works for students and teachers.',
    },
];

const PAGES = {
    team: {
        path: '/team',
        title: 'Team and authors',
        seoTitle: 'Team and Authors | Enevor Labs',
        seoDescription: 'Meet the people behind Enevor Labs, PrepOne and CoachOne: two IIT Gandhinagar alumni from Bihar, and the author of our study guides.',
        headline: <>The people behind <Hl>Enevor Labs</Hl></>,
        intro: 'Enevor Labs is a small team from Bihar. Two friends who met at IIT Gandhinagar build PrepOne for students and CoachOne for coaching institutes, and write the study material you find on this website.',
    },
    editorial: {
        path: '/editorial-policy',
        title: 'Editorial policy',
        seoTitle: 'Editorial Policy | Enevor Labs',
        seoDescription: 'How Enevor Labs sources exam dates, writes study guides, shows reviews, and corrects mistakes on enevorlabs.com.',
        headline: <>Our <Hl>editorial policy</Hl></>,
        intro: 'Students rely on dates, patterns and answers. This page says where ours come from, how we label what we are not sure of, and how to tell us when we are wrong.',
    },
};

function TeamBody() {
    return (
        <>
            <section aria-labelledby="people-h">
                <h2 id="people-h" className="sr-only">Founders</h2>
                <ul className="grid gap-8 md:grid-cols-2">
                    {PEOPLE.map((p) => (
                        <li key={p.name} className="sticker bg-butter p-6 text-ink">
                            <img src={p.photo} alt={`${p.name}, ${p.role} of Enevor Labs`} width="160" height="160" loading="lazy" decoding="async" className="h-32 w-32 rounded-full border-2 border-ink object-cover" />
                            <h3 className="mt-4 font-display text-2xl font-bold">{p.name}</h3>
                            <p className="text-sm font-extrabold text-ink/70">{p.role}</p>
                            <p className="mt-3 leading-relaxed text-ink/85">{p.bio}</p>
                            {p.link && <p className="mt-3 text-sm"><a href={p.link} target="_blank" rel="noopener noreferrer" className={linkClass}>LinkedIn profile</a></p>}
                        </li>
                    ))}
                </ul>
            </section>

            <section aria-labelledby="who-h" className="mt-14">
                <h2 id="who-h" className="font-display text-2xl font-bold text-ink sm:text-3xl">Who writes what</h2>
                <ul className="mt-5 list-disc space-y-2 pl-5 leading-relaxed text-ink/85">
                    <li><strong>Study guides and question banks</strong> carry the byline “Anmol Kumar, IITGN” and a last-updated date.</li>
                    <li><strong>Exam-date pages and tools</strong> are published by Enevor Labs, with the official source and the date we last checked it.</li>
                    <li>Read how we work in our <Link to="/editorial-policy" className={linkClass}>editorial policy</Link>.</li>
                </ul>
            </section>

            <section aria-labelledby="where-h" className="mt-14">
                <h2 id="where-h" className="font-display text-2xl font-bold text-ink sm:text-3xl">Where we are</h2>
                <p className="mt-4 leading-relaxed text-ink/85">Enevor Labs Pvt. Ltd. has its registered office in Siwan, Bihar, India. Write to <a href="mailto:support@enevorlabs.com" className={linkClass}>support@enevorlabs.com</a>, or see the <Link to="/contact" className={linkClass}>contact page</Link> and <Link to="/about" className={linkClass}>our story</Link>.</p>
            </section>
        </>
    );
}

function EditorialBody() {
    const items = [
        ['We are independent', <>PrepOne and this website are independent. They are not affiliated with, endorsed by, or representing CBSE, BSEB or any government body.</>],
        ['Exam dates and rules come from the board', <>We take dates, date sheets and rules from the board’s own notice and link to it. Each page shows the day we last checked the source. When a board has not published something, we say so instead of guessing, and when we rely on a news report we name it and say it is a report. See the <Link to="/exams/cbse-class-12-date-sheet-2027" className={linkClass}>CBSE Class 12 date sheet</Link> and the <Link to="/exams/bihar-board-class-12-exam-2027" className={linkClass}>Bihar Board Class 12 status</Link> pages for examples.</>],
        ['Study material has an author and a date', <>Study guides and question banks carry the author’s name and a last-updated date. The date changes when the page is edited. Answers and explanations are study aids: check anything that matters against your textbook and your teacher.</>],
        ['Corrections', <>If you find a mistake in a date, a question or an answer, write to <a href="mailto:support@enevorlabs.com" className={linkClass}>support@enevorlabs.com</a> with the page link. We check reports against the source, fix what is confirmed, and update the page date.</>],
        ['Reviews and ratings', <>The rating and reviews on our pages come from the <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>PrepOne Google Play listing</a>. The rating updates from Google Play, and reviews are quoted word for word. We do not use reviews written by the founders or the team.</>],
        ['Our own product', <>Many pages link to PrepOne or CoachOne, which we make. We say so, and the study material stays free to read.</>],
        ['AI marking can be wrong', <>PrepOne’s handwritten answer marking uses AI and can make mistakes. See the AI evaluation section of our <Link to="/terms-of-service" className={linkClass}>terms</Link>.</>],
        ['Tools and your data', <>Calculators and planners run in your browser and do not send what you type to us. Analytics and ad cookies are off until you accept them; see the <Link to="/privacy-policy" className={linkClass}>privacy policy</Link>.</>],
    ];
    return (
        <ol className="space-y-8">
            {items.map(([h, body], i) => (
                <li key={h}>
                    <h2 className="font-display text-xl font-bold text-ink sm:text-2xl">{i + 1}. {h}</h2>
                    <p className="mt-2 leading-relaxed text-ink/85">{body}</p>
                </li>
            ))}
        </ol>
    );
}

export default function Trust({ kind }) {
    const page = PAGES[kind];
    const url = `${SITE_URL}${page.path}`;
    return (
        <div className="min-h-screen bg-wash font-body selection:bg-sun selection:text-ink">
            <SEO
                title={page.seoTitle}
                description={page.seoDescription}
                canonicalUrl={url}
                schema={[
                    ...(kind === 'team' ? [ENEVOR_ORGANIZATION_SCHEMA, { "@context": "https://schema.org", "@type": "ProfilePage", "@id": `${url}#profilepage`, "url": url, "name": page.title, "mainEntity": ENEVOR_AUTHOR_SCHEMA }] : []),
                    buildBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: page.title, url: page.path }]),
                ]}
            />
            <Navbar />
            <main>
                <header className="graph-paper bg-brand pb-14 pt-28 text-white lg:pb-20 lg:pt-36">
                    <div className="mx-auto max-w-4xl px-4 sm:px-6">
                        <h1 className="font-display lining-nums text-balance text-4xl font-bold leading-[1.08] tracking-tight sm:text-6xl">{page.headline}</h1>
                        <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">{page.intro}</p>
                        <p className="mt-5 text-sm font-bold text-white/80">Last updated <time dateTime={UPDATED}>{formatDate(UPDATED)}</time></p>
                    </div>
                </header>
                <div className="bg-white">
                    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:py-20">
                        {kind === 'team' ? <TeamBody /> : <EditorialBody />}
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
