import React, { useMemo, useState } from 'react';
import type { Offering } from '../data/offerings';

type Props = { offerings: Offering[]; phoneDigits: string };
const filters = ['All', 'By occasion', 'By people', 'By purpose'];

export default function CatalogExplorer({ offerings, phoneDigits }: Props) {
  const [active, setActive] = useState('All');
  const filtered = useMemo(
    () => active === 'All' ? offerings : offerings.filter((item) => item.category === active),
    [active, offerings],
  );

  return (
    <div className="catalog-explorer">
      <div className="catalog-filters" role="group" aria-label="Filter gifting categories">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            className={active === filter ? 'is-active' : ''}
            aria-pressed={active === filter}
            onClick={() => setActive(filter)}
          >
            {filter === 'All' ? 'Everything' : filter.replace('By ', '')}
          </button>
        ))}
      </div>
      <div className="catalog-grid" aria-live="polite">
        {filtered.map((item) => (
          <article className="catalog-item" key={item.id}>
            <div className={`catalog-art catalog-art--${item.artwork}`} aria-hidden="true">
              <span className="catalog-art-circle" />
              <span className="catalog-art-box catalog-art-box--back" />
              <span className="catalog-art-box catalog-art-box--front"><i /></span>
              <span className="catalog-art-star">✳</span>
              <span className="catalog-art-seal">SDV</span>
            </div>
            <div className="catalog-item-copy">
              <span className="catalog-category">{item.category}</span>
              <h2>{item.title}</h2>
              <p>{item.description}</p>
              <a
                href={`https://wa.me/${phoneDigits}?text=${encodeURIComponent(`Hello Shudh Desi Venture, I’m interested in ${item.title.toLowerCase()}.`)}`}
                target="_blank"
                rel="noreferrer"
              >
                Ask about this <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
        ))}
      </div>
      <p className="catalog-footnote">Every collection can be tailored to your team, occasion and brand.</p>
      <style>{`
        .catalog-explorer { --ink: #18211d; --muted: #666c64; --green: #24583f; --green-dark: #193d2d; --paper: #f7f5ee; --clay: #a46f58; }
        .catalog-filters { display: flex; flex-wrap: wrap; gap: 9px; margin-bottom: 30px; }
        .catalog-filters button { min-height: 40px; padding: 0 16px; border: 1px solid rgba(24,33,29,.22); border-radius: 99px; background: transparent; color: #4f5a52; cursor: pointer; font-size: .76rem; }
        .catalog-filters button:hover, .catalog-filters button.is-active { border-color: var(--green); background: var(--green); color: white; }
        .catalog-grid { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: 24px; }
        .catalog-item { display: grid; grid-template-columns: minmax(180px, .85fr) 1fr; min-height: 260px; border: 1px solid rgba(24,33,29,.12); background: #fffefa; }
        .catalog-art { position: relative; display: grid; min-height: 100%; overflow: hidden; place-items: center; background: #e4d7c7; }
        .catalog-art--welcome { background: #dce2d5; }
        .catalog-art--branded { background: #d8dfdf; }
        .catalog-art--client { background: #e8dfd8; }
        .catalog-art-circle { position: absolute; width: 74%; aspect-ratio: 1; border: 1px solid rgba(255,255,255,.72); border-radius: 50%; }
        .catalog-art-circle::after { position: absolute; inset: 12%; border: 1px solid rgba(255,255,255,.55); border-radius: 50%; content: ''; }
        .catalog-art-box { position: absolute; width: 82px; height: 68px; border: 1px solid rgba(25,61,45,.15); box-shadow: 8px 10px 20px rgba(32,45,35,.1); }
        .catalog-art-box--back { transform: translate(-25px,-10px) rotate(-9deg); background: #f1eee3; }
        .catalog-art-box--front { transform: translate(15px,14px) rotate(6deg); background: #41694e; }
        .catalog-art--welcome .catalog-art-box--front { background: #d4c5a8; }
        .catalog-art--branded .catalog-art-box--front { background: #57736c; }
        .catalog-art--client .catalog-art-box--front { background: #9c7059; }
        .catalog-art-box--front i { position: absolute; inset: 0 auto 0 43%; width: 13px; background: #cda987; }
        .catalog-art-star { position: absolute; top: 18%; left: 17%; color: white; }
        .catalog-art-seal { position: absolute; right: 13%; bottom: 14%; display: grid; width: 32px; aspect-ratio: 1; place-items: center; border: 1px solid rgba(25,61,45,.5); border-radius: 50%; color: var(--green-dark); font: 700 .48rem Georgia,serif; }
        .catalog-item-copy { align-self: center; padding: 25px; }
        .catalog-category { color: var(--clay); font-size: .64rem; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; }
        .catalog-item h2 { margin: 12px 0 8px; font: 400 1.65rem/1.08 Georgia,serif; letter-spacing: -.035em; }
        .catalog-item p { margin: 0 0 20px; color: var(--muted); font-size: .8rem; line-height: 1.6; }
        .catalog-item a { color: var(--green); font-size: .76rem; font-weight: 700; text-decoration: none; }
        .catalog-item a:hover { text-decoration: underline; text-underline-offset: 4px; }
        .catalog-item a span { margin-left: 8px; }
        .catalog-footnote { margin: 24px 0 0; color: var(--muted); font: italic 1.1rem Georgia,serif; }
        @media (max-width: 900px) { .catalog-grid { grid-template-columns: 1fr; } }
        @media (max-width: 560px) {
          .catalog-item { grid-template-columns: 1fr; }
          .catalog-art { min-height: 190px; }
          .catalog-item-copy { padding: 21px; }
        }
      `}</style>
    </div>
  );
}
