import { Star } from 'lucide-react';
import { SectionHeading } from './ui';
import { CARD_BG } from './tokens';
import data from '../../data/reviews.json';
import playRating from '../../data/play-rating.json';
import { formatDate } from '../../data/articles';

// Real reviews from the PrepOne Google Play listing, quoted word for word (src/data/reviews.json).
export default function Reviews() {
    return (
        <section id="reviews" aria-labelledby="reviews-heading" className="bg-wash py-20 lg:py-28">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <SectionHeading title={<span id="reviews-heading">What students say <span className="marker">on Google Play</span></span>}>
                    {playRating?.ratingCount > 0
                        ? `Rated ${playRating.ratingValue} out of 5 from ${playRating.ratingCount} ratings. These are word-for-word reviews from the public listing.`
                        : 'Word-for-word reviews from the public Google Play listing.'}
                </SectionHeading>

                <ul className="mt-10 grid gap-6 md:grid-cols-3">
                    {data.reviews.map((r, i) => (
                        <li key={r.name + r.date} className={`sticker flex flex-col p-6 text-ink ${CARD_BG[i % CARD_BG.length]}`}>
                            <p className="flex gap-0.5" role="img" aria-label={`${r.stars} out of 5 stars`}>
                                {Array.from({ length: r.stars }).map((_, k) => <Star key={k} className="h-4 w-4 fill-ink" aria-hidden="true" />)}
                            </p>
                            <blockquote className="mt-4 flex-grow text-base leading-relaxed">“{r.text}”</blockquote>
                            <p className="mt-5 text-sm font-extrabold">{r.name}</p>
                            <p className="text-xs font-bold text-ink/60">Google Play review, <time dateTime={r.date}>{formatDate(r.date)}</time></p>
                        </li>
                    ))}
                </ul>
                <p className="mt-6 text-sm font-bold">
                    <a href={data.url} target="_blank" rel="noopener noreferrer" className="underline decoration-sun decoration-2 underline-offset-4">Read all reviews on Google Play</a>
                </p>
            </div>
        </section>
    );
}
