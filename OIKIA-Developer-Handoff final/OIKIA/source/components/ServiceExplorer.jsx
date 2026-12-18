"use client";

import Link from "next/link";
import * as React from "react";
import * as content from "./content";
import * as modals from "./ModalProvider";
function ServiceExplorer({ detailed = false }) {
  const [activeServiceId, setActiveServiceId] =
      React.useState("podcast-marketing"),
    { openContact } = modals.useModal(),
    activeService =
      content.services.find((s) => s.id === activeServiceId) ||
      content.services[0];
  return (
    <div className={detailed ? "service-layout detailed-services" : "service-layout"}>
      <div
        className="service-art reveal in-view"
        aria-hidden="true"
        style={{
          background: activeService.color,
        }}
        data-tone={activeService.tone || "dark"}
      >
        <div className="art-lines" />
        <span className="art-top">OIKIA / IN GOOD COMPANY</span>
        <div className="service-photo">
          <img
            id="service-image"
            src={"/assets/".concat(activeService.art)}
            alt=""
            width={1200}
            height={1600}
            loading="lazy"
          />
        </div>
        <span className="service-art-word" id="service-art-word">
          {activeService.wordFirst}
          <br />
          <i>{activeService.wordSecond}</i>
        </span>
        <span className="art-bottom">
          A LITTLE PERSPECTIVE GOES A LONG WAY.
        </span>
        <span className="art-star">✳</span>
      </div>
      <div className="service-list reveal in-view">
        {content.services.filter(n => !detailed || !n.tag).map((n) => {
          const r = n.id === activeServiceId;
          return (
            <details
              className="service"
              name="services"
              open={r}
              onClick={(e) => {
                e.preventDefault();
                setActiveServiceId(n.id);
              }}
              key={n.id}
            >
              <summary>
                {!detailed && <span className="service-number">{n.number}</span>}
                <div className="service-title-wrap">
                  <h3>{n.title}</h3>
                  {n.tag && <span className="small-tag">{n.tag}</span>}
                </div>
                <span className="plus" aria-hidden="true" />
              </summary>
              {r && (
                <div className="service-description">
                  <p>{n.description}</p>
                  {detailed && <ul>{n.items.map(item => <li key={item}>{item}</li>)}</ul>}
                  {n.ctaText && <button
                    className="text-link"
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      openContact(n.interest, n.id !== "consultation");
                    }}
                  >
                    <span>{n.ctaText}</span>
                    <span>↗</span>
                  </button>}
                </div>
              )}
            </details>
          );
        })}
        <p className="service-footnote">
          <Link href="/services-work#selected-work" className="text-link">View Work</Link>
        </p>
      </div>
    </div>
  );
}
export default ServiceExplorer;
