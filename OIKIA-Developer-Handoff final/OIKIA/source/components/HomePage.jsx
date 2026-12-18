"use client";

import * as React from "react";
import Link from "next/link";
import * as modals from "./ModalProvider";
import ServiceExplorer from "./ServiceExplorer";
import AboutStatement from "./AboutStatement";
function MediaStage() {
  const stageRef = React.useRef(null),
    videoRef = React.useRef(null),
    { openStory, motionPaused } = modals.useModal(),
    [scrollSpread, setScrollSpread] = React.useState(0),
    [pointerPosition, setPointerPosition] = React.useState({
      x: 0,
      y: 0,
    });
  React.useEffect(() => {
    let e = null,
      s = () => {
        null === e &&
          (e = requestAnimationFrame(() => {
            motionPaused ||
              setScrollSpread(Math.min(1, Math.max(0, window.scrollY / 650)));
            e = null;
          }));
      };
    window.addEventListener("scroll", s, {
      passive: true,
    });
    s();
    return () => {
      window.removeEventListener("scroll", s);
      e && cancelAnimationFrame(e);
    };
  }, [motionPaused]);
  React.useEffect(() => {
    const s = stageRef.current;
    if (!s) return;
    let a = null,
      i = (e) => {
        if (motionPaused || window.matchMedia("(pointer: coarse)").matches)
          return;
        const i = s.getBoundingClientRect(),
          n = ((e.clientX - i.left) / i.width - 0.5) * 2,
          t = ((e.clientY - i.top) / i.height - 0.5) * 2;
        null === a &&
          (a = requestAnimationFrame(() => {
            setPointerPosition({
              x: Number(n.toFixed(3)),
              y: Number(t.toFixed(3)),
            });
            a = null;
          }));
      },
      n = () => {
        setPointerPosition({
          x: 0,
          y: 0,
        });
      };
    window.addEventListener("pointermove", i);
    s.addEventListener("pointerleave", n);
    return () => {
      window.removeEventListener("pointermove", i);
      s.removeEventListener("pointerleave", n);
      a && cancelAnimationFrame(a);
    };
  }, [motionPaused]);
  React.useEffect(() => {
    const e = videoRef.current;
    if (!e) return;
    if (motionPaused) return void e.pause();
    const a = new IntersectionObserver(
      (s) => {
        s[0].isIntersecting && !document.hidden
          ? e.play().catch(() => {})
          : e.pause();
      },
      {
        threshold: 0.05,
      },
    );
    a.observe(e);
    return () => a.disconnect();
  }, [motionPaused]);
  const stageStyle = {
    "--mx": motionPaused ? 0 : pointerPosition.x,
    "--my": motionPaused ? 0 : pointerPosition.y,
    "--spread": motionPaused ? 0 : scrollSpread,
  };
  return (
    <div
      ref={stageRef}
      className="media-stage"
      aria-label="Explore the OIKIA brand world"
      style={stageStyle}
    >
      <span className="stage-note" aria-hidden="true">
        DIFFERENT PERSPECTIVES.
        <br />
        ENDLESS POSSIBILITIES.
      </span>
      <button
        className="media-card card-people"
        onClick={() => openStory(0)}
        aria-label="Explore People: The creative exchange"
        type="button"
      >
        <div className="card-image">
          <img
            src="/assets/portrait.jpg"
            alt="A woman with a bright smile in front of an orange circle"
            width={1200}
            height={1600}
          />
        </div>
        <span className="card-index">01 / PEOPLE</span>
        <span className="card-title">
          The creative
          <br />
          <i>exchange.</i>
        </span>
        <span className="card-open" aria-hidden="true">
          ↗
        </span>
      </button>
      <button
        className="media-card card-motion"
        onClick={() => openStory(1)}
        aria-label="Play Perspectives: Ideas out loud"
        type="button"
      >
        <div className="card-image">
          <video
            ref={videoRef}
            className="ambient-video"
            muted
            playsInline
            loop
            poster="/assets/conversation.jpg"
            width={720}
            height={1280}
            aria-hidden="true"
          >
            <source src="/assets/conversation.mp4" type="video/mp4" />
          </video>
        </div>
        <span className="card-index">
          <span className="live-dot" />
          {" 02 / PERSPECTIVES"}
        </span>
        <span className="card-title">
          Ideas,
          <br />
          <i>out loud.</i>
        </span>
        <span className="card-open play-icon" aria-hidden="true">
          ▶
        </span>
      </button>
      <button
        className="media-card card-film"
        onClick={() => openStory(2)}
        aria-label="Explore Possibility: Beyond the frame"
        type="button"
      >
        <div className="card-image">
          <img
            src="/assets/filmmaker.webp"
            alt="A filmmaker exploring a frame with a cinema camera"
            width={1201}
            height={1600}
          />
        </div>
        <span className="card-index">03 / POSSIBILITY</span>
        <span className="card-title">
          Beyond
          <br />
          <i>the frame.</i>
        </span>
        <span className="card-open" aria-hidden="true">
          ↗
        </span>
      </button>
      <span className="orbit-tag" aria-hidden="true">
        Ideas worth
        <br />
        {"sharing. "}
        <span>↗</span>
      </span>
    </div>
  );
}
function Marquee() {
  return (
    <div
      className="marquee"
      aria-label="People. Culture. Stories. Possibility."
    >
      <div className="marquee-track" aria-hidden="true">
        <span>People.</span>
        <img src="/assets/mark-lime.svg" alt="" width="34" height="39" />
        <span>Culture.</span>
        <img src="/assets/mark-lime.svg" alt="" width="34" height="39" />
        <span>Stories.</span>
        <img src="/assets/mark-lime.svg" alt="" width="34" height="39" />
        <span>Possibility.</span>
        <img src="/assets/mark-lime.svg" alt="" width="34" height="39" />
        <span>People.</span>
        <img src="/assets/mark-lime.svg" alt="" width="34" height="39" />
        <span>Culture.</span>
        <img src="/assets/mark-lime.svg" alt="" width="34" height="39" />
        <span>Stories.</span>
        <img src="/assets/mark-lime.svg" alt="" width="34" height="39" />
        <span>Possibility.</span>
        <img src="/assets/mark-lime.svg" alt="" width="34" height="39" />
      </div>
    </div>
  );
}
function HomePage() {
  const { openContact, openStory } = modals.useModal();
  return (
    <>
      <section
        className="hero section-shell"
        id="home"
        aria-labelledby="hero-heading"
      >
        <div className="hero-watermark" aria-hidden="true">
          <img src="/assets/wordmark.svg" alt="" />
        </div>
        <div className="hero-eyebrow">
          <span className="live-dot" />
          {" PODCAST GROWTH COMPANY"}
        </div>
        <h1 id="hero-heading">
          <span className="line">
            <span>Growing</span>
          </span>
          <span className="line">
            <span>
              <em>podcasts.</em>
              <span className="title-spark" aria-hidden="true">
                ✳
              </span>
            </span>
          </span>
        </h1>
        <MediaStage />
        <div className="hero-bottom">
          <p>
            We help shows reach their audience and build the community the podcast industry needs to thrive.</p>
          <button
            className="button hero-booking"
            onClick={() => openContact("", true)}
            type="button"
          >
            <span>Book a Discovery Call</span>
            <span className="arrow">↗</span>
          </button>
          <Link href="/services-work#selected-work" className="text-link work-link">View Work</Link>
        </div>
      </section>
      <Marquee />
      <section
        className="about section-shell section-space"
        id="about"
        aria-labelledby="about-heading"
      >
        <div className="section-label reveal in-view">
          <span className="label-mark">↳</span>
          {" THIS IS OIKIA "}
        </div>
        <div className="about-content">
          <AboutStatement id="about-heading" />
          <div className="about-detail reveal in-view">
            <div className="about-stamp" aria-hidden="true">
              <img src="/assets/mark.svg" alt="" />
              <span>
                A DIFFERENT
                <br />
                WAY OF SEEING.
              </span>
            </div>
            <div>
              <p>
                OIKIA is a hub for podcasting knowledge and community. We help brands and independent creators worldwide find the right listeners.</p>
              <p>
                We plan and run podcast campaigns, manage distribution and social media, and help professionals find guest spots on relevant shows.</p>
            </div>
          </div>
        </div>
      </section>
      <section
        className="services section-shell section-space"
        id="services"
        aria-labelledby="services-heading"
      >
        <div className="section-label reveal in-view">
          <span className="label-mark">↳</span>
          {" WHAT WE DO "}
        </div>
        <div className="services-heading reveal in-view">
          <h2 id="services-heading">
            Good ideas.
            <br />
            <em>Meet direction.</em>
          </h2>
          <p>
            For the story you’re building.
            <br />
            And the people you want to reach.
          </p>
        </div>
        <ServiceExplorer />
      </section>
      <section
        className="community"
        id="community"
        aria-labelledby="community-heading"
      >
        <div className="community-inner section-shell">
          <div className="section-label reveal in-view">
            <span className="label-mark">↳</span>
            {" PODCREATORS AFRICA "}
          </div>
          <div className="community-layout">
            <div className="community-copy reveal in-view">
              <span className="community-kicker">
                <span className="live-dot" />
                {" MANY VOICES. SHARED POSSIBILITY."}
              </span>
              <h2 id="community-heading">
                A bigger
                <br />
                picture.
                <br />
                <em>With you in it.</em>
              </h2>
              <p>
                Podcasting is better together. PodCreators Africa connects creators across the continent and diaspora through community, events, learning and a directory that helps your show get found.</p>
              <Link className="button button-lime" href="/pod-creators-africa">
                <span>Meet PodCreators Africa</span>
                <span className="arrow">↗</span>
              </Link>
            </div>
            <div className="community-collage reveal in-view">
              <span className="community-outline" aria-hidden="true">
                PCA
              </span>
              <div className="community-photo photo-culture">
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
                <img
                  src="/assets/portrait.jpg"
                  alt="A smiling creative with an expressive sense of style"
                  loading="lazy"
                  width={1200}
                  height={1600}
                />
              </div>
              <div className="community-sticker" aria-hidden="true">
                <span>
                  MAKE ROOM
                  <br />
                  FOR MORE.
                </span>
                <img src="/assets/mark.svg" alt="" />
              </div>
              <span className="collage-note">
                CREATIVITY IS A<br />
                COLLECTIVE THING. ↗
              </span>
            </div>
          </div>
        </div>
      </section>
      <section
        className="perspectives section-shell section-space"
        aria-labelledby="perspectives-heading"
      >
        <div className="section-label reveal in-view">
          <span className="label-mark">↳</span>
          {" INSIDE OUR WORLD "}
        </div>
        <div className="perspectives-heading reveal in-view">
          <h2 id="perspectives-heading">
            A different
            <br />
            <em>way of seeing.</em>
          </h2>
          <p>
            People, culture and the possibilities
            <br />
            that sit between them.
          </p>
        </div>
        <div className="perspective-grid">
          <button
            className="perspective-card perspective-large reveal in-view"
            onClick={() => openStory(3)}
            type="button"
          >
            <div className="perspective-image">
              <img
                src="/assets/culture.webp"
                alt="A low-angle view of the National Theatre in Lagos"
                loading="lazy"
                width={1200}
                height={1600}
              />
              <span className="round-arrow">↗</span>
              <span className="image-label">CULTURE</span>
            </div>
            <div className="perspective-caption">
              <h3>
                There’s a story
                <br />
                in every perspective.
              </h3>
              <span>01 — EXPLORE</span>
            </div>
          </button>
          <button
            className="perspective-card reveal in-view"
            onClick={() => openStory(2)}
            type="button"
          >
            <div className="perspective-image">
              <img
                src="/assets/behind-the-scenes.webp"
                alt="A camera operator developing a visual story"
                loading="lazy"
                width={1067}
                height={1600}
              />
              <span className="round-arrow">↗</span>
              <span className="image-label">POSSIBILITY</span>
            </div>
            <div className="perspective-caption">
              <h3>
                New frames.
                <br />
                New possibilities.
              </h3>
              <span>02 — EXPLORE</span>
            </div>
          </button>
        </div>
      </section>
      <section
        className="contact section-shell"
        id="contact"
        aria-labelledby="contact-heading"
      >
        <div className="contact-top reveal in-view">
          <span className="section-label">
            <span className="label-mark">↳</span>
            {" YOUR NEXT CHAPTER"}
          </span>
          <span>
            BIG IDEA? EARLY THOUGHT?
            <br />
            WE’RE LISTENING.
          </span>
        </div>
        <button
          className="contact-title reveal in-view"
          onClick={() => openContact()}
          type="button"
        >
          <h2 id="contact-heading">
            Let’s make
            <br />
            <em>something move.</em>
          </h2>
          <span className="contact-arrow" aria-hidden="true">
            ↗
          </span>
        </button>
        <div className="contact-bottom reveal in-view">
          <p>A conversation is a good place to begin.</p>
          <button
            className="text-link"
            onClick={() => openContact("", true)}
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
export default HomePage;
