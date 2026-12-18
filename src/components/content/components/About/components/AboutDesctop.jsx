import { H1 } from "../../../../H1";
import { P } from "../../../../P";
import { SlideList } from "./SlideList";
import { useState, useRef } from "react";
import styled from "styled-components";
import data from "../../../../../../db.json";

const AboutDesktopContainer = ({ className }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const cardsRef = useRef(null);
  const slides = data.about.slides;

  const getStep = () => {
    const el = cardsRef.current;
    const gap = parseInt(getComputedStyle(el).columnGap) || 0;
    return el.clientWidth + gap;
  };

  const goTo = (i) => {
    const next = Math.max(0, Math.min(slides.length - 1, i));
    cardsRef.current.scrollTo({ left: next * getStep(), behavior: "smooth" });
    setActiveIndex(next);
  };

  const handleScroll = (e) => {
    const index = Math.round(e.currentTarget.scrollLeft / getStep());
    setActiveIndex(index);
  };

  return (
    <div className={className}>
      <div className="text-block">
        <div className="slider">
          <button
            className="button"
            type="button"
            onClick={() => goTo(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Предыдущий слайд"
          >
            <img src="/iconleft.png" alt="" />
          </button>

          <div className="cards" ref={cardsRef} onScroll={handleScroll}>
            {slides.map((content, index) => (
              <div className="card" key={content.id}>
                <H1
                  as="h3"
                  className="H"
                  wrap="balance"
                  color="var(--accent)"
                  size="var(--fs-h2)"
                  align="left"
                  margin="0"
                >
                  {content.title}
                </H1>
                {content.paragraphs?.map((p, i) => (
                  <P
                    className="P"
                    key={i}
                    wrap="balance"
                    color="var(--text)"
                    size="var(--fs-lead)"
                    align="left"
                    margin="0"
                    weight="300"
                  >
                    {p}
                  </P>
                ))}

                {content.list && (
                  <SlideList
                    items={content.list}
                    isActive={index === activeIndex}
                  />
                )}
              </div>
            ))}
          </div>

          <button
            className="button"
            type="button"
            onClick={() => goTo(activeIndex + 1)}
            disabled={activeIndex === slides.length - 1}
            aria-label="Следующий слайд"
          >
            <img src="/iconright.png" alt="" />
          </button>
        </div>
      </div>

      <div className="img" />
    </div>
  );
};

export const AboutDesktop = styled(AboutDesktopContainer)`
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: stretch;

  @media (max-width: 1000px) {
    .H {
      font-size: var(--fs-h3);
    }

    .P {
      font-size: var(--fs-body);
    }
  }

  .text-block {
    align-self: center;
    padding: 2rem clamp(8px, 1vw, 16px);
  }

  .slider {
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .button {
    all: unset;
    box-sizing: border-box;
    flex: 0 0 22px;
    height: 22px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: opacity 0.2s ease;
  }

  .button:disabled {
    opacity: 0.3;
    cursor: default;
  }

  .button:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }

  .cards {
    flex: 1;
    min-width: 0;
    display: flex;
    gap: 1.5rem;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    scrollbar-width: none;
  }

  .cards::-webkit-scrollbar {
    display: none;
  }

  .card {
    flex: 0 0 100%;
    scroll-snap-align: start;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .img {
    min-height: 100%;
    background-image: url("/img-Alexandr.PNG");
    background-size: cover;
    background-position: center top;
  }

  ul {
    margin: 0;
  }
`;
