"use client";

import * as React from "react";
import * as content from "./content";
import RequestForm from "./RequestForm";
function StoryDialog() {
  const { activeStoryIndex, openStory, closeStory, openContact, motionPaused } =
      useModal(),
    dialogRef = React.useRef(null),
    videoRef = React.useRef(null),
    [videoPlaying, setVideoPlaying] = React.useState(true),
    isOpen = activeStoryIndex >= 0,
    story =
      content.stories[Math.max(0, activeStoryIndex)] || content.stories[0];
  React.useEffect(() => {
    const dialog = dialogRef.current;
    const video = videoRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) dialog.showModal();
      setVideoPlaying(true);
      if (video && story.video && !motionPaused) {
        video.currentTime = 0;
        video.play().catch(() => {});
      }
    } else {
      if (dialog.open) dialog.close();
      video?.pause();
    }
  }, [isOpen, activeStoryIndex, story, motionPaused]);

  React.useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeStory();
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;

      event.preventDefault();
      const direction = event.key === "ArrowRight" ? 1 : -1;
      const storyCount = content.stories.length;
      dialogRef.current?.focus();
      openStory((activeStoryIndex + direction + storyCount) % storyCount);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, activeStoryIndex, closeStory, openStory]);

  return isOpen ? (
    <dialog
      ref={dialogRef}
      className="story-dialog"
      aria-labelledby="story-title"
      onClick={(e) => {
        e.target === dialogRef.current && closeStory();
      }}
      onClose={closeStory}
    >
      <div className="story-shell">
        <div className="story-top">
          <span>OIKIA / A DIFFERENT WAY OF SEEING</span>
          <button
            className="dialog-close"
            onClick={closeStory}
            aria-label="Close story"
            type="button"
          >
            ×
          </button>
        </div>
        <div className="story-body">
          <div className="story-visual">
            {!story.video && (
              <img id="story-image" src={story.image} alt={story.alt} />
            )}
            {story.video && (
              <>
                <video
                  ref={videoRef}
                  id="story-video"
                  muted
                  playsInline
                  loop
                  poster="/assets/conversation.jpg"
                >
                  <source src="/assets/conversation.mp4" type="video/mp4" />
                </video>
                <button
                  className="story-play"
                  aria-label={videoPlaying ? "Pause video" : "Play video"}
                  onClick={() => {
                    videoRef.current &&
                      (videoRef.current.paused
                        ? videoRef.current
                            .play()
                            .then(() => setVideoPlaying(true))
                            .catch(() => {})
                        : (videoRef.current.pause(), setVideoPlaying(false)));
                  }}
                  type="button"
                >
                  {videoPlaying ? "Ⅱ" : "▶"}
                </button>
              </>
            )}
            <span className="story-media-note">
              VISUAL MOOD / ILLUSTRATIVE MEDIA
            </span>
          </div>
          <div className="story-copy">
            <span className="story-category">{story.category}</span>
            <h2
              id="story-title"
              dangerouslySetInnerHTML={{
                __html: story.title,
              }}
            />
            <p className="story-text">{story.text}</p>
            <button
              className="text-link"
              onClick={() => {
                closeStory();
                openContact();
              }}
              type="button"
            >
              <span>Let’s tell your story</span>
              <span>↗</span>
            </button>
            <div className="story-pagination">
              <button
                className="story-prev"
                aria-label="Previous story"
                onClick={() =>
                  openStory(
                    (activeStoryIndex - 1 + content.stories.length) %
                      content.stories.length,
                  )
                }
                type="button"
              >
                ←
              </button>
              <span className="story-count" aria-live="polite">
                {String(activeStoryIndex + 1).padStart(2, "0")}
                {" / "}
                {String(content.stories.length).padStart(2, "0")}
              </span>
              <button
                className="story-next"
                aria-label="Next story"
                onClick={() =>
                  openStory((activeStoryIndex + 1) % content.stories.length)
                }
                type="button"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    </dialog>
  ) : null;
}
function ContactDialog() {
  const { contactState, closeContact } = useModal(),
    dialogRef = React.useRef(null),
    [activeTab, setActiveTab] = React.useState("enquiry"),
    join = contactState.interest === "PodCreators Africa";
  React.useEffect(()=>{
    if(contactState.isOpen){
      setActiveTab(contactState.isBooking?"booking":"enquiry");
      dialogRef.current?.showModal();
    }
  },[contactState]);
  return contactState.isOpen ? (
    <dialog
      ref={dialogRef}
      className="contact-dialog light-dialog"
      aria-labelledby="contact-dialog-title"
      onClick={(e) => {
        e.target === dialogRef.current && closeContact();
      }}
      onClose={closeContact}
    >
      <button
        className="dialog-close"
        onClick={closeContact}
        aria-label="Close conversation form"
        type="button"
      >
        ×
      </button>
      <span className="dialog-eyebrow">
        GOOD STORIES START WITH A CONVERSATION.
      </span>
      <h2 id="contact-dialog-title">
        {join ? <>Join the <em>mailing list.</em></> : <>Let’s <em>talk.</em></>}
      </h2>
      {!join && <div className="contact-tabs">
        <button aria-selected={activeTab==="enquiry"} onClick={()=>setActiveTab("enquiry")}>Send an enquiry</button>
        <button aria-selected={activeTab==="booking"} onClick={()=>setActiveTab("booking")}>Book a Discovery Call</button>
      </div>}
      <div id={activeTab+"-panel"}>
        <RequestForm key={activeTab} booking={activeTab==="booking"} interest={contactState.interest}/>
      </div>
    </dialog>
  ):null;
}
function InfoDialog() {
  const { infoState, closeInfo } = useModal(),
    dialogRef = React.useRef(null);
  if (
    (React.useEffect(() => {
      var t, i;
      infoState.isOpen
        ? null == (t = dialogRef.current) || t.showModal()
        : null == (i = dialogRef.current) || i.close();
    }, [infoState.isOpen]),
    !infoState.isOpen)
  )
    return null;
  const legalCopy = content.legalContent[infoState.key];
  return (
    <dialog
      ref={dialogRef}
      className="info-dialog light-dialog"
      aria-labelledby="info-title"
      onClick={(e) => {
        e.target === dialogRef.current && closeInfo();
      }}
      onClose={closeInfo}
    >
      <button
        className="dialog-close"
        onClick={closeInfo}
        aria-label="Close details"
        type="button"
      >
        ×
      </button>
      {legalCopy && (
        <>
          <span className="dialog-eyebrow" id="info-eyebrow">
            {legalCopy.eyebrow}
          </span>
          <h2 id="info-title">{legalCopy.title}</h2>
          <div
            className="info-copy"
            dangerouslySetInnerHTML={{
              __html: legalCopy.copy,
            }}
          />
        </>
      )}
    </dialog>
  );
}
function MotionToggle() {
  const { motionPaused, toggleMotion } = useModal(),
    label = motionPaused ? "Resume motion" : "Pause motion";
  return (
    <button
      className="motion-control"
      aria-pressed={motionPaused}
      aria-label={label}
      onClick={toggleMotion}
      type="button"
    >
      <span className="motion-icon" aria-hidden="true">
        {motionPaused ? "▷" : "Ⅱ"}
      </span>
      <span className="motion-label">{label}</span>
    </button>
  );
}
function ScrollProgress() {
  const [progress, setProgress] = React.useState(0);
  React.useEffect(() => {
    let e = null,
      n = () => {
        null === e &&
          (e = requestAnimationFrame(() => {
            const n =
              document.documentElement.scrollHeight - window.innerHeight;
            setProgress(n > 0 ? window.scrollY / n : 0);
            e = null;
          }));
      };
    window.addEventListener("scroll", n, {
      passive: true,
    });
    window.addEventListener("resize", n, {
      passive: true,
    });
    n();
    return () => {
      window.removeEventListener("scroll", n);
      window.removeEventListener("resize", n);
      e && cancelAnimationFrame(e);
    };
  }, []);
  return (
    <div
      className="scroll-progress"
      aria-hidden="true"
      style={{
        transform: "scaleX(".concat(progress, ")"),
      }}
    />
  );
}
const ModalContext = React.createContext(undefined);
function ModalProvider(props) {
  const { children } = props,
    [activeStoryIndex, setActiveStoryIndex] = React.useState(-1),
    [contactState, setContactState] = React.useState({
      isOpen: false,
      interest: "",
      isBooking: false,
    }),
    [infoState, setInfoState] = React.useState({
      isOpen: false,
      key: "",
      isLegal: true,
    }),

    [motionPaused, setMotionPaused] = React.useState(false);
  React.useEffect(() => {
    const e = window.matchMedia("(prefers-reduced-motion: reduce)");
    e.matches &&
      (setMotionPaused(true),
      document.documentElement.classList.add("motion-paused"));
    const t = (e) => {
      setMotionPaused(e.matches);
      document.documentElement.classList.toggle("motion-paused", e.matches);
    };
    e.addEventListener("change", t);
    return () => e.removeEventListener("change", t);
  }, []);
  const toggleMotion = React.useCallback(() => {
      setMotionPaused((e) => {
        const t = !e;
        document.documentElement.classList.toggle("motion-paused", t);
        return t;
      });
    }, []),
    openStory = React.useCallback((e) => {
      setActiveStoryIndex(e);
      document.body.classList.add("modal-open");
    }, []),
    closeStory = React.useCallback(() => {
      setActiveStoryIndex(-1);
      document.body.classList.remove("modal-open");
    }, []),
    openContact = React.useCallback((interest = "", isBooking = false) => {
      setContactState({ isOpen: true, interest, isBooking });
      document.body.classList.add("modal-open");
    }, []),
    closeContact = React.useCallback(() => {
      setContactState({
        isOpen: false,
        interest: "",
        isBooking: false,
      });
      document.body.classList.remove("modal-open");
    }, []),
    openInfo = React.useCallback((key, isLegal = true) => {
      setInfoState({ isOpen: true, key, isLegal });
      document.body.classList.add("modal-open");
    }, []),
    closeInfo = React.useCallback(() => {
      setInfoState({
        isOpen: false,
        key: "",
        isLegal: true,
      });
      document.body.classList.remove("modal-open");
    }, []);
  React.useEffect(() => {
    const e =
      activeStoryIndex >= 0 ||
      contactState.isOpen ||
      infoState.isOpen;
    document.body.classList.toggle("modal-open", e);
  }, [activeStoryIndex, contactState.isOpen, infoState.isOpen]);
  return (
    <ModalContext.Provider
      value={{
        openStory,
        closeStory,
        openContact,
        closeContact,
        openInfo,
        closeInfo,

        motionPaused,
        toggleMotion,
        activeStoryIndex,
        contactState,
        infoState,

      }}
    >
      <ScrollProgress />
      {children}
      <StoryDialog />
      <ContactDialog />
      <InfoDialog />

      <MotionToggle />
    </ModalContext.Provider>
  );
}
function useModal() {
  const modal = React.useContext(ModalContext);
  if (!modal) throw Error("useModal must be used within a ModalProvider");
  return modal;
}
export { ModalProvider, useModal };
