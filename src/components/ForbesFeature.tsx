import { ArrowUpRight } from "lucide-react";

// Cory's Council Post on Forbes.com. Always named "Forbes Business Council":
// it is a member article, not Forbes editorial.
export const FORBES_ARTICLE = {
    title: "Influencer Marketing Is Entering Its Accountability Phase",
    byline: "By Cory Hodkinson, CEO of Beyond Vision",
    date: "20 March 2026",
    url: "https://www.forbes.com/councils/forbesbusinesscouncil/2026/03/20/influencer-marketing-is-entering-its-accountability-phase/",
};

function ForbesName() {
    return (
        <span className="forbes-name">
            <b>Forbes</b>
            <span>Business<br />Council</span>
        </span>
    );
}

/** Homepage, straight under the hero. */
export function ForbesSeenIn() {
    return (
        <section className="forbes-seen">
            <p className="forbes-label">Our industry expertise, as seen in</p>
            <ForbesName />
            <p className="description-text">Sharing our expertise and insights on the future of influencer marketing.</p>
            <a href={FORBES_ARTICLE.url} target="_blank" rel="noopener noreferrer" className="btn-secondary forbes-btn">
                Read our Forbes article <ArrowUpRight size={16} />
            </a>
        </section>
    );
}

/** Blog page, always first. */
export function ForbesFeatured() {
    return (
        <article className="forbes-featured">
            <div className="forbes-featured-from">
                <p className="forbes-label">Featured article, published in</p>
                <ForbesName />
            </div>
            <div>
                <h2>{FORBES_ARTICLE.title}</h2>
                <p className="description-text">{FORBES_ARTICLE.byline}<br />{FORBES_ARTICLE.date}</p>
                <a href={FORBES_ARTICLE.url} target="_blank" rel="noopener noreferrer" className="btn-primary forbes-btn">
                    Read on Forbes <ArrowUpRight size={17} />
                </a>
            </div>
        </article>
    );
}
