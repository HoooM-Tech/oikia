"use client";

import * as React from "react";
import * as modals from "./ModalProvider";
function AboutStatement(props) {
  const { id = "about-heading" } = props,
    headingRef = React.useRef(null),
    { motionPaused } = modals.useModal(),
    [progress, setProgress] = React.useState(0),
    words = "Growing podcasts, and the industry behind them.".split(" ").map((text,i) => ({text, em:i>=4}));
  React.useEffect(() => {
    let e = null,
      s = () => {
        null === e &&
          (e = requestAnimationFrame(() => {
            if (!headingRef.current) return;
            if (motionPaused) {
              setProgress(1);
              e = null;
              return;
            }
            const s = headingRef.current.getBoundingClientRect();
            setProgress(
              Math.min(
                1,
                Math.max(
                  0,
                  (0.85 * window.innerHeight - s.top) /
                    (s.height + 0.24 * window.innerHeight),
                ),
              ),
            );
            e = null;
          }));
      };
    window.addEventListener("scroll", s, {
      passive: true,
    });
    window.addEventListener("resize", s, {
      passive: true,
    });
    s();
    return () => {
      window.removeEventListener("scroll", s);
      window.removeEventListener("resize", s);
      e && cancelAnimationFrame(e);
    };
  }, [motionPaused]);
  return (
    <h2 id={id} className="reading-text" ref={headingRef}>
      {words.map((e, s) => {
        const a = motionPaused || progress > s / words.length;
        return e.em ? (
          <React.Fragment key={s}>
            <em>
              <span className={"word ".concat(a ? "is-read" : "")}>
                {e.text}
              </span>
            </em>{" "}
          </React.Fragment>
        ) : (
          <React.Fragment key={s}>
            <span className={"word ".concat(a ? "is-read" : "")}>
              {e.text}
            </span>{" "}
          </React.Fragment>
        );
      })}
    </h2>
  );
}
export default AboutStatement;
