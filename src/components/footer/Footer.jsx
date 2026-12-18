import styled from "styled-components";
import { H1 } from "../H1";
import { P } from "../P";
import data from "../../../db.json";

const FooterContainer = ({ className }) => {
  const year = new Date().getFullYear();

  return (
    <footer className={className}>
      <div className="left-footer">
        <P
          wrap="nowrap"
          color="var(--accent)"
          opacity="0.8"
          size="var(--fs-lead)"
          align="left"
          margin="0"
          weight="300"
        >
          {data.footer.text}
          {year}
        </P>
      </div>

      <a className="right-footer" href="#top" aria-label="Наверх">
        <P
          wrap="nowrap"
          color="var(--accent)"
          opacity="0.8"
          size="var(--fs-lead)"
          align="left"
          margin="0"
          weight="300"
        >
          {data.footer.toTop}
        </P>
        <img className="icon-toTop" src={data.footer.img} />
      </a>
    </footer>
  );
};

export const Footer = styled(FooterContainer)`
  height: auto;
  padding: clamp(16px, 2vw, 32px);
  display: flex;
  flex-wrap: nowrap;
  flex-direction: row;
  justify-content: space-between;
  background-color: var(--bg-deep);

  .left-footer,
  .right-footer {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    white-space: nowrap;
  }

  @media (max-width: 600px) {
    padding: 1.25rem 1rem;
  }

  .icon-toTop {
    width: clamp(24px, 3vw, 32px);
    height: clamp(24px, 3vw, 32px);
    opacity: 0.8;
  }
`;
