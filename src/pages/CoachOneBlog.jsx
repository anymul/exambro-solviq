import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Navbar from '../componenets/Navbar';
import Footer from '../componenets/Footer';
import SEO from '../componenets/SEO';
import { buildArticleSchema, buildBreadcrumbSchema, buildFaqSchema, SITE_URL } from '../componenets/Schema';
import { CtaBand } from '../componenets/coachone/ui';
import FeeReceiptMaker from '../componenets/coachone/FeeReceiptMaker';
import DocumentMaker from '../componenets/coachone/DocumentMaker';
import LessonPlanSheet from '../componenets/coachone/LessonPlanSheet';
import { PamphletMock, Shot, Steps } from '../componenets/coachone/BlogArt';
import { Cover } from '../componenets/coachone/BlogCovers';
import { COACHONE_POSTS, findPost } from '../data/coachoneBlog';
import NotFound from './NotFound';

const LINK = 'font-bold text-[#01696f] underline underline-offset-4';

function CopyBlock({ label, text }) {
    const [copied, setCopied] = useState(false);
    const copy = () => navigator.clipboard?.writeText(text).then(() => setCopied(true)).catch(() => {});
    return (
        <figure className="mt-4 rounded-xl border border-[#cfe3e1] bg-[#eef6f5]">
            <figcaption className="flex items-center justify-between gap-3 border-b border-[#cfe3e1] px-4 py-2 text-sm font-bold text-[#032b2e]">
                {label}
                <button type="button" onClick={copy} className="rounded-lg border border-[#01696f] px-3 py-1 text-xs text-[#01696f]">{copied ? 'Copied' : 'Copy'}</button>
            </figcaption>
            <pre className="whitespace-pre-wrap px-4 py-4 font-body text-sm leading-relaxed text-[#032b2e]">{text}</pre>
        </figure>
    );
}

function Block({ b }) {
    if (b.h2) return <h2 className="mt-12 font-display text-2xl text-[#032b2e] sm:text-3xl">{b.h2}</h2>;
    if (b.p) return <p className="mt-4 text-lg leading-relaxed text-gray-700">{b.p}</p>;
    if (b.ul) return <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-gray-700">{b.ul.map((x) => <li key={x}>{x}</li>)}</ul>;
    if (b.copy) return <CopyBlock {...b.copy} />;
    if (b.steps) return <Steps items={b.steps} />;
    if (b.shot) return <Shot {...b.shot} />;
    if (b.art === 'pamphlet') return <PamphletMock />;
    if (b.tool === 'fee-receipt') return <FeeReceiptMaker />;
    if (b.tool === 'lesson-plan') return <LessonPlanSheet />;
    if (b.tool) return <DocumentMaker kind={b.tool} />;
    if (b.table) {
        return (
            <div className="mt-4 overflow-x-auto rounded-xl border border-[#cfe3e1]">
                <table className="w-full border-collapse text-left text-sm">
                    <thead className="bg-[#032b2e] text-white"><tr>{b.table.head.map((h) => <th key={h} scope="col" className="px-4 py-3">{h}</th>)}</tr></thead>
                    <tbody>
                        {b.table.rows.map(([first, ...rest]) => (
                            <tr key={first} className="border-t border-[#e3eeed] align-top">
                                <th scope="row" className="px-4 py-3 text-[#032b2e]">{first}</th>
                                {rest.map((c) => <td key={c} className="px-4 py-3 text-gray-700">{c}</td>)}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        );
    }
    return null;
}

const AUDIENCE = {
    coaching: { heading: 'For coaching institutes', pricing: '/coachone/pricing', category: 'Coaching management', cta: { title: 'See it on your own syllabus.', body: "In 20 minutes we build a paper for your class and subject, so you see CoachOne on your institute's work." } },
    schools: { heading: 'For schools', pricing: '/coachone/schools/pricing', category: 'School management', cta: { demoTo: '/book-demo?for=school', whatsappText: 'Hi, I would like to see a CoachOne demo for my school.', title: 'See it on a demo school.', body: 'In 20 minutes we walk through admissions, attendance, fees and certificates on a demo school.' } },
};

const Shell = ({ children, audience = 'coaching' }) => (
    <div className="min-h-screen bg-white font-body selection:bg-[#01696f] selection:text-white">
        <Navbar theme="light" />
        <main className="coachone">
            {children}
            <CtaBand location="coachone_blog_final" {...AUDIENCE[audience].cta} />
        </main>
        <Footer />
    </div>
);

function BlogIndex() {
    const url = `${SITE_URL}/coachone/blog`;
    return (
        <Shell>
            <SEO
                title="CoachOne Blog: Guides for Schools and Coaching Institutes"
                description="Practical guides for schools and coaching institutes in India: certificates, admission forms, fee receipts and lesson plans, with free formats."
                canonicalUrl={url}
                schema={[buildBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'CoachOne', url: '/coachone' }, { name: 'Blog', url: '/coachone/blog' }])]}
            />
            <section className="mx-auto max-w-4xl px-4 pb-20 pt-32 sm:px-6 lg:px-8">
                <h1 className="font-display text-4xl text-[#032b2e] sm:text-5xl">Guides for schools and coaching institutes</h1>
                <p className="mt-4 text-lg text-gray-700">Formats you can copy and tools you can use today.</p>
                {Object.entries(AUDIENCE).map(([key, { heading }]) => (
                    <div key={key} className="mt-12">
                        <h2 className="font-display text-2xl text-[#032b2e] sm:text-3xl">{heading}</h2>
                        <ul className="mt-5 grid gap-5 sm:grid-cols-2">
                            {COACHONE_POSTS.filter((p) => p.audience === key).map((p) => (
                                <li key={p.slug} className="overflow-hidden rounded-2xl border border-[#cfe3e1]">
                                    <Cover slug={p.slug} small />
                                    <div className="p-6">
                                    <h3 className="text-lg font-bold text-[#032b2e]"><Link to={`/coachone/blog/${p.slug}`} className="hover:underline">{p.title}</Link></h3>
                                    <p className="mt-2 text-gray-700">{p.card}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </section>
        </Shell>
    );
}

function Post({ post }) {
    const path = `/coachone/blog/${post.slug}`;
    const url = `${SITE_URL}${path}`;
    return (
        <Shell audience={post.audience}>
            <SEO
                title={post.seoTitle}
                description={post.description}
                canonicalUrl={url}
                ogType="article"
                schema={[
                    buildArticleSchema({ title: post.title, description: post.description, url, datePublished: post.datePublished, authorName: 'Enevor Labs', category: AUDIENCE[post.audience].category }),
                    buildBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'CoachOne', url: '/coachone' }, { name: 'Blog', url: '/coachone/blog' }, { name: post.title, url: path }]),
                    buildFaqSchema(post.faqs.map(([q, a]) => ({ q, a }))),
                ]}
            />
            <article className="mx-auto max-w-4xl px-4 pb-20 pt-32 sm:px-6 lg:px-8">
                <p className="text-sm"><Link to="/coachone/blog" className={LINK}>CoachOne blog</Link></p>
                <h1 className="mt-3 font-display text-4xl leading-tight text-[#032b2e] sm:text-5xl">{post.title}</h1>
                <Cover slug={post.slug} chips={post.chips} />
                {post.body.map((b, i) => <Block key={i} b={b} />)}

                <h2 className="mt-12 font-display text-2xl text-[#032b2e] sm:text-3xl">Common questions</h2>
                <dl className="mt-4 space-y-5">
                    {post.faqs.map(([q, a]) => (
                        <div key={q}><dt className="font-bold text-[#032b2e]">{q}</dt><dd className="mt-1 leading-relaxed text-gray-700">{a}</dd></div>
                    ))}
                </dl>

                <aside className="mt-12 rounded-2xl border border-[#cfe3e1] bg-[#eef6f5] p-6">
                    <h2 className="text-xl font-bold text-[#032b2e]">{post.product.title}</h2>
                    <p className="mt-2 text-gray-700">{post.product.body}</p>
                    <p className="mt-4 flex flex-wrap gap-5 text-sm">
                        <Link to={post.product.to} className={LINK}>{post.product.label}</Link>
                        <Link to={AUDIENCE[post.audience].pricing} className={LINK}>See pricing</Link>
                    </p>
                </aside>

                <div className="mt-10 text-sm text-gray-700">
                    <p>Read next:</p>
                    <ul className="mt-2 space-y-2">
                        {post.related.map((s) => <li key={s}><Link to={`/coachone/blog/${s}`} className={LINK}>{findPost(s).title}</Link></li>)}
                    </ul>
                </div>
            </article>
        </Shell>
    );
}

export default function CoachOneBlog() {
    const { slug } = useParams();
    if (!slug) return <BlogIndex />;
    const post = findPost(slug);
    return post ? <Post key={slug} post={post} /> : <NotFound />;
}
