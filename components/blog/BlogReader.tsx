'use client';

import React, { useState, useEffect } from 'react';
import { SUBSTACK_SITE, SUBSTACK_ISSUES } from '../../lib/constants';
import { SubstackIssue } from '../../lib/types';
import { Notices } from '../forms/RequestForm';

export default function BlogReader() {
  const [latest, setLatest] = useState<SubstackIssue | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${SUBSTACK_SITE}/feed`, {
      signal: controller.signal,
      credentials: 'omit',
      referrerPolicy: 'no-referrer'
    })
      .then(r => r.text())
      .then(xml => {
        const items = Array.from(
          new DOMParser().parseFromString(xml, 'application/xml').querySelectorAll('item')
        )
          .map(i => {
            const read = (k: string) => i.querySelector(k)?.textContent?.trim() || '';
            return {
              title: read('title'),
              url: read('link'),
              summary: read('description').replace(/<[^>]+>/g, '').slice(0, 220),
              date: Date.parse(read('pubDate'))
            };
          })
          .filter(i => i.title && i.url.startsWith(`${SUBSTACK_SITE}/p/`) && i.date)
          .sort((a, b) => b.date - a.date);

        if (items.length) {
          setLatest({
            title: items[0].title,
            summary: items[0].summary,
            url: items[0].url
          });
        }
      })
      .catch(() => {
        /* Keep the chronological Substack archive accessible. */
      });

    return () => controller.abort();
  }, []);

  const featured: SubstackIssue = latest || {
    title: 'The latest issue',
    summary: 'Explore the newest interviews and recommendations in the newsletter archive.',
    url: `${SUBSTACK_SITE}/archive?sort=new`
  };

  return (
    <>
      <section className="page-hero section-shell">
        <div className="page-eyebrow">
          <span className="live-dot" /> NEWSLETTERS
        </div>
        <h1>
          Podcasts Curated<br /><em>with Taste.</em>
        </h1>
        <div className="page-hero-bottom">
          <p>
            What do the people who make podcasts listen to? Damilola Oyeleke shares interviews, recommendations and episodes to start with.
          </p>
          <div>
            <a className="button text-only-button" href={`${SUBSTACK_SITE}/subscribe`}>
              Subscribe on Substack
            </a>
            <Notices />
          </div>
        </div>
      </section>

      <section className="journal section-shell">
        <div className="journal-grid">
          {[featured, ...SUBSTACK_ISSUES.filter(i => i.url !== featured.url)].map((post, i) => (
            <a
              className={`journal-card${i === 0 ? ' journal-feature' : ''}`}
              href={post.url}
              key={post.url}
            >
              {i === 0 && (
                <div className="journal-image">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/assets/conversation.jpg" alt="" />
                </div>
              )}
              <span className="journal-category">
                {i ? 'FROM THE ARCHIVE' : 'LATEST ON SUBSTACK'}
              </span>
              <h2>{post.title}</h2>
              <p>{post.summary}</p>
              <span className="text-link">Read on Substack</span>
            </a>
          ))}
        </div>
        <div className="journal-note">
          <a href={`${SUBSTACK_SITE}/archive`} className="text-link">
            Browse all issues
          </a>
        </div>
      </section>
    </>
  );
}
