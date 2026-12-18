'use client';

import React from 'react';
import Link from 'next/link';
import ReadingHeadline from '../ui/ReadingHeadline';
import { useModal } from '../providers/ModalProvider';

export default function AboutClient() {
  const { openContact } = useModal();

  return (
    <>
      {/* Hero */}
      <section className="page-hero section-shell">
        <div className="page-eyebrow">
          <span className="live-dot" /> ABOUT OIKIA
        </div>
        <h1>
          Built in Africa.<br /><em>For podcasters.</em>
        </h1>
        <div className="page-hero-bottom">
          <p>Our mission is to build a thriving and sustainable podcast ecosystem.</p>
        </div>
      </section>

      {/* Panorama */}
      <div className="about-panorama section-shell">
        <div className="panorama-photo reveal in-view">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/culture.webp"
            alt="The National Theatre in Lagos"
            width={1200}
            height={1600}
          />
          <span>CULTURE IN FOCUS.</span>
        </div>
        <div className="panorama-photo reveal in-view">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/filmmaker.webp"
            alt="A filmmaker exploring the frame"
            width={1201}
            height={1600}
          />
          <span>NEW POSSIBILITIES.</span>
        </div>
        <span className="panorama-o" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/mark.svg" alt="" />
        </span>
      </div>

      {/* About Foundation */}
      <section className="about section-shell section-space" id="about" aria-labelledby="about-heading">
        <div className="section-label reveal in-view">
          <span className="label-mark">↳</span> THIS IS OIKIA <span className="section-number">01</span>
        </div>
        <div className="about-content">
          <ReadingHeadline id="about-heading" />
          <div className="about-detail reveal in-view">
            <div className="about-stamp" aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/mark.svg" alt="" />
              <span>A DIFFERENT<br />WAY OF SEEING.</span>
            </div>
            <div>
              <p>OIKIA was born from the gaps we saw in Africa’s podcasting ecosystem. Too many great shows go unheard, and too many creators learn the craft alone.</p>
              <p>
                We help creators market their shows, teach the craft and business of podcasting, and bring people together so no one has to build alone.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Meet Our Founder */}
      <section className="section-shell section-space founder">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/damilola.jpg" alt="Damilola Oyeleke, founder of OIKIA" loading="lazy" />
        <div>
          <span className="section-label">MEET OUR FOUNDER</span>
          <h2>
            Damilola <em>Oyeleke</em>
          </h2>
          <p>
            Damilola founded OIKIA and is Head Curator of <Link href="/blog">Podcasts Curated with Taste</Link>, a podcast recommendation newsletter.
          </p>
          <p>
            She has hosted the Spotify for Creators Masterclass and led podcast production training for organisations including Noisy Streetss. She also works as a Podcast Marketing Strategist at Tink Media, helping shows reach and grow their audiences.
          </p>
          <Link href="/services-work" className="text-link">
            Explore our services
          </Link>
        </div>
      </section>

      {/* Contact Trigger */}
      <section className="contact section-shell" id="contact" aria-labelledby="contact-heading">
        <div className="contact-top reveal in-view">
          <span className="section-label">
            <span className="label-mark">↳</span> YOUR NEXT CHAPTER
          </span>
          <span>BIG IDEA? EARLY THOUGHT?<br />WE’RE LISTENING.</span>
        </div>
        <button
          className="contact-title reveal in-view"
          onClick={() => openContact()}
          type="button"
        >
          <h2 id="contact-heading">
            Let’s make<br /><em>something move.</em>
          </h2>
          <span className="contact-arrow" aria-hidden="true">↗</span>
        </button>
        <div className="contact-bottom reveal in-view">
          <p>A conversation is a good place to begin.</p>
          <button
            className="text-link"
            onClick={() => openContact('', true)}
            type="button"
          >
            <span>Book a Discovery Call</span>
            <span>↗</span>
          </button>
        </div>
      </section>
    </>
  );
}
