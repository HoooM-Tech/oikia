'use client';

import React from 'react';
import { useModal } from '../providers/ModalProvider';

export default function PodCreatorsAfricaClient() {
  const { openContact } = useModal();

  return (
    <>
      {/* Hero */}
      <section className="page-hero section-shell">
        <div className="page-eyebrow">
          <span className="live-dot" /> PodCreators Africa by OIKIA
        </div>
        <h1>
          Podcasting is<br /><em>better together.</em>
        </h1>
        <div className="page-hero-bottom">
          <p>
            For anyone making, or getting ready to make, podcasts in Africa and across the diaspora.
          </p>
          <a className="text-link" href="#join">
            <span>Join the mailing list</span>
            <span>↓</span>
          </a>
        </div>
      </section>

      {/* Dark Community Section */}
      <section className="community" id="the-community" aria-labelledby="community-heading">
        <div className="community-inner section-shell">
          <div className="section-label reveal in-view">
            <span className="label-mark">↳</span> PODCREATORS AFRICA <span className="section-number">01</span>
          </div>
          <div className="community-layout">
            <div className="community-copy reveal in-view">
              <span className="community-kicker">
                <span className="live-dot" /> MANY VOICES. SHARED POSSIBILITY.
              </span>
              <h2 id="community-heading">
                A bigger<br />picture.<br /><em>With you in it.</em>
              </h2>
              <p>
                Making a show can feel lonely. Where do you learn the business, find collaborators or meet people who want to hear your work? PodCreators Africa brings podcasters together to share what they know and help each other get discovered.
              </p>
              <button
                className="button button-lime"
                onClick={() => openContact('PodCreators Africa')}
                type="button"
              >
                <span>Join the mailing list</span>
                <span className="arrow">↗</span>
              </button>
            </div>
            <div className="community-collage reveal in-view">
              <span className="community-outline" aria-hidden="true">PCA</span>
              <div className="community-photo photo-culture">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/culture.webp"
                  alt="The National Theatre in Lagos, an African cultural landmark"
                  loading="lazy"
                  width={1200}
                  height={1600}
                />
                <span>CULTURE IN FOCUS.</span>
              </div>
              <div className="community-photo photo-person">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/portrait.jpg"
                  alt="A smiling creative with an expressive sense of style"
                  loading="lazy"
                  width={1200}
                  height={1600}
                />
              </div>
              <div className="community-sticker" aria-hidden="true">
                <span>MAKE ROOM<br />FOR MORE.</span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/assets/mark.svg" alt="" />
              </div>
              <span className="collage-note">CREATIVITY IS A<br />COLLECTIVE THING. ↗</span>
            </div>
          </div>
        </div>
      </section>

      {/* Ecosystem Pillars Grid */}
      <section className="values-section section-shell section-space">
        <div className="section-label reveal in-view">
          <span className="label-mark">↳</span> THE POWER OF AN ECOSYSTEM
        </div>
        <div className="values-grid pillars">
          <article>
            <span>COMMUNITY</span>
            <h2>
              Meet <em>peers.</em>
            </h2>
            <p>Connect with fellow members, share lessons from your show and support each other.</p>
          </article>
          <article>
            <span>EVENTS</span>
            <h2>
              Get <em>together.</em>
            </h2>
            <p>Join other creators in person and online for conversations about making podcasts.</p>
          </article>
          <article>
            <span>EDUCATION</span>
            <h2>
              Learn <em>the craft.</em>
            </h2>
            <p>Explore practical ways to make, grow and sustain a podcast.</p>
          </article>
          <article>
            <span>DISCOVERY</span>
            <h2>
              Find <em>shows.</em>
            </h2>
            <p>Our directory helps listeners find African podcasts and the people behind them.</p>
          </article>
        </div>
      </section>

      {/* Past Events & Mailing List */}
      <section className="section-shell section-space past">
        <span className="section-label">PAST EVENTS</span>
        <div className="events">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            loading="lazy"
            src="/assets/workshop.jpg"
            alt="Building Systems for a Successful Podcast workshop with Damilola Oyeleke and Jeremiah Oka"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            loading="lazy"
            src="/assets/hangout.png"
            alt="PodCreators Africa virtual hangout for podcasters"
          />
          <div>
            <h2>
              From the <em>workshop.</em>
            </h2>
            <blockquote>
              “I really valued the breakdown on checklists for recurring tasks and documentation. As a producer and studio manager, this was a very important thing to hear.”
              <cite>Adaora</cite>
            </blockquote>
            <blockquote>
              “As an independent producer, it helped me realise that I was taking on too much […]”
              <cite>Funbi</cite>
            </blockquote>
          </div>
        </div>
        <div id="join" className="programme-note">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/pca.png" alt="PodCreators Africa" />
          <div>
            <h3>Stay in the loop.</h3>
            <p>Join our mailing list for upcoming programmes, workshops and gatherings.</p>
          </div>
          <button
            type="button"
            className="button text-only-button"
            aria-haspopup="dialog"
            onClick={() => openContact('PodCreators Africa')}
          >
            Request to join by email
          </button>
        </div>
      </section>
    </>
  );
}
