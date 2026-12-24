'use client';

import React from 'react';
import ServiceAccordion from './ServiceAccordion';
import RequestForm from '../forms/RequestForm';
import { useModal } from '../providers/ModalProvider';

export default function ServicesWorkClient() {
  const { openContact } = useModal();

  return (
    <>
      {/* Hero */}
      <section className="page-hero section-shell">
        <div className="page-eyebrow">
          <span className="live-dot" /> SERVICES &amp; WORK
        </div>
        <h1>
          Good stories.<br /><em>Thoughtful direction.</em>
        </h1>
        <div className="page-hero-bottom">
          <p>Podcast marketing, management and consultation for brands and creators worldwide.</p>
          <div className="page-actions">
            <button
              className="button"
              onClick={() => openContact('', true)}
              type="button"
            >
              <span>Book a Discovery Call</span>
              <span className="arrow">↗</span>
            </button>
            <a className="text-link" href="#send-enquiry">
              <span>Send an Enquiry</span>
              <span>↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* Jump Links */}
      <nav className="section-jumps section-shell" aria-label="Services and Work sections">
        <a href="#services">Services</a>
        <a href="#selected-work">Selected work</a>
        <a href="#book-discovery-call">Book a Discovery Call</a>
        <a href="#send-enquiry">Send an Enquiry</a>
      </nav>

      {/* Services Section */}
      <section className="services section-shell section-space" id="services" aria-labelledby="services-heading">
        <div className="section-label reveal in-view">
          <span className="label-mark">↳</span> WHAT WE DO
        </div>
        <div className="services-heading reveal in-view">
          <h2 id="services-heading">
            Good ideas.<br /><em>Meet direction.</em>
          </h2>
          <p>
            For the story you’re building.<br />And the people you want to reach.
          </p>
        </div>
        <ServiceAccordion detailed />
      </section>

      {/* Selected Work */}
      <section className="selected-work section-shell section-space" id="selected-work" aria-labelledby="work-heading">
        <div className="section-label reveal in-view">
          <span className="label-mark">↳</span> SELECTED WORK
        </div>
        <div className="services-heading reveal in-view">
          <h2 id="work-heading">
            Good stories.<br /><em>Shared with care.</em>
          </h2>
          <p>
            A closer look at the thinking<br />behind the work.
          </p>
        </div>
        <div className="values-grid projects">
          <article>
            <span>PODCAST MARKETING</span>
            <h2>
              Launching a <em>new season.</em>
            </h2>
            <p>
              The hosts wanted new ways to promote a returning show. We researched potential partners, tailored each pitch and introduced the hosts to interested collaborators. The campaign secured a Spotify feature and a promo swap with another podcast.
            </p>
          </article>
          <article>
            <span>MANAGEMENT &amp; MEDIA STRATEGY</span>
            <h2>
              One brand, <em>three channels.</em>
            </h2>
            <p>
              A growing show needed a clear identity across its podcast, newsletter and social channels. We redesigned and launched its Substack, created a shared editorial plan and managed distribution and social promotion for a mini-season.
            </p>
          </article>
          <article>
            <span>PODCAST MANAGEMENT</span>
            <h2>
              Behind <em>the kitchen.</em>
            </h2>
            <p>
              Two chefs covering Nigeria’s hospitality industry needed help running their show. We scheduled posts, wrote social copy and distributed episodes on time throughout the season.
            </p>
          </article>
        </div>
      </section>

      {/* Book a Discovery Call */}
      <section className="booking-section section-shell section-space" id="book-discovery-call" aria-labelledby="booking-heading">
        <div className="section-label reveal in-view">
          <span className="label-mark">↳</span> BOOK A DISCOVERY CALL
        </div>
        <div className="booking-layout">
          <div className="reveal in-view">
            <h2 id="booking-heading">
              A little time.<br /><em>A fresh perspective.</em>
            </h2>
            <p>
              Start with a free 20-minute discovery call with Damilola Oyeleke. Tell us about your podcast, your audience and where you need support.
            </p>
          </div>
          <div className="booking-preview reveal in-view">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/mark.svg" alt="" aria-hidden="true" />
            <span>20 MINUTES · FREE DISCOVERY CALL</span>
            <h3>
              Let’s talk<br /><em>possibility.</em>
            </h3>
            <button
              className="button"
              onClick={() => openContact('', true)}
              type="button"
            >
              <span>Book a Discovery Call</span>
              <span className="arrow">↗</span>
            </button>
            <p>Schedule a 20-minute slot via Calendly.</p>
          </div>
        </div>
      </section>

      {/* Inline Send an Enquiry */}
      <section className="enquiry-section section-shell section-space" id="send-enquiry" aria-labelledby="enquiry-heading">
        <div className="section-label reveal in-view">
          <span className="label-mark">↳</span> SEND AN ENQUIRY
        </div>
        <div className="enquiry-layout">
          <div className="reveal in-view">
            <h2 id="enquiry-heading">
              An idea<br /><em>on your mind?</em>
            </h2>
            <p>
              Put it into words. Tell us what you’re thinking, where you need support and what you’d like to explore.
            </p>
          </div>

          <div className="inline-enquiry reveal in-view">
            <RequestForm />
          </div>
        </div>
      </section>
    </>
  );
}
