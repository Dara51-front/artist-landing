import { H1 } from "../../H1";
import styled from "styled-components";
import data from "../../../../db.json";

const HeroContainer = ({ className }) => {
  return (
    <section id="top" className={className}>
      <div className="overlay" />
      <div className="content">
        <H1
          className="heroH"
          wrap="balance"
          color="#FFFFFF"
          size="clamp(3.125rem, 2.11rem + 4.32vw, 6rem)"
          align="left"
          margin="0"
        >
          {data.hero.title}
        </H1>
      </div>
    </section>
  );
};

export const Hero = styled(HeroContainer)`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 1rem clamp(16px, 2vw, 32px) 3rem clamp(16px, 2vw, 32px);

  width: 100%;
  height: 100vh;
  height: 100svh;

  background-image: url("/hero-art-desctop.jpg");

  background-attachment: fixed;
  background-position: center;
  background-size: cover;

  @media (max-width: 600px) {
    background-attachment: scroll;
    background-image: url("/hero-art-mobile.jpg");
  }

  .overlay {
    position: absolute;
    inset: 0;
    background: rgba(5, 0, 0, 0.35);
    z-index: 1;
  }

  .content {
    position: relative;
    z-index: 2;

    height: 100%;

    max-width: 1200px;

    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    gap: 3rem;
  }
`;
