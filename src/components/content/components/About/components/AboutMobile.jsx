import { H1 } from "../../../../H1";
import { SlideList } from "./SlideList";
import { useState } from "react";
import { Dots } from "../../../../Dots";
import styled from "styled-components";
import { P } from "../../../../P";
import data from "../../../../../../db.json";

const AboutMobileContainer = ({ className }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = (e) => {
    const container = e.target;
    const scrollLeft = container.scrollLeft;

    const card = container.children[0];
    const gap = parseInt(getComputedStyle(container).gap) || 0;

    const cardWidth = card.offsetWidth + gap;
    const index = Math.round(scrollLeft / cardWidth);

    setActiveIndex(index);
  };

  return (
    <div className={className}>
      <div className="img"></div>
      <div className="text-block">
        <div className="cards" onScroll={(e) => handleScroll(e)}>
          {data.about.slides.map((content, index) => (
            <div
              className={`card  ${content.i === activeIndex ? "active" : ""}`}
              id={content.i}
              key={content.id}
            >
              <H1
                as="h2"
                className="cardH"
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
                  wrap="balance"
                  color="#F2EBE4"
                  size="var(--fs-lead)"
                  align="left"
                  margin="0"
                  weight="300"
                  key={i}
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
        <Dots activeIndex={activeIndex} text={data.about.slides} />
      </div>
    </div>
  );
};

export const AboutMobile = styled(AboutMobileContainer)`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;

  .text-block {
    width: 100%;
    align-self: center;
    padding: 1rem clamp(16px, 2vw, 32px) 3rem clamp(16px, 2vw, 32px);
  }

  .cards {
    display: flex;
    gap: 1.5rem;
    width: 100%;
    overflow-x: auto;
    overflow-y: hidden;
    scroll-snap-type: x mandatory;
    scrollbar-width: none;
    -webkit-overflow-scrolling: touch;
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
    aspect-ratio: 5 / 3;

    width: 100%;
    background-image: url("/img-Alexandr.PNG");
    background-size: cover;
    background-position: center top;
  }
`;
