import iconclose from "../../../../public/icon-close.png";
import { P } from "../../P";
import styled from "styled-components";
import data from "../../../../db.json";

const MenuContainer = ({ className, onMenuClick }) => {
  const elementToScroll = (id) => document.querySelector(`#${id}`);

  const goTo = (id) => {
    onMenuClick();

    setTimeout(() => {
      document
        .getElementById(id)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  };

  return (
    <div className={className}>
      <button
        className="iconclose-button"
        onClick={onMenuClick}
        aria-label="Закрыть меню"
      >
        <img className="iconclose" src={iconclose} alt="" />
      </button>

      <nav className="menu-list">
        {data.header.menu.map((item) => (
          <button
            className="menu-button"
            key={item.id}
            onClick={() => goTo(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <div className="media-list">
        <a
          className="email-button"
          href={`mailto:${data.header.media.email.href}`}
        >
          <img className="media-button" src={data.header.media.email.img} />
          <span className="email-text">{data.header.media.email.text}</span>
        </a>

        <div className="social-media-list">
          {data.header.media.social.map((item) => (
            <a
              className="media-button"
              key={item.id}
              href={item.href}
              aria-label={item.label}
              target="_blank"
              rel="noreferrer"
            >
              <img className={`icon-media ${item.id}`} src={item.img} />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export const Menu = styled(MenuContainer)`
  position: fixed;
  inset: 0;
  z-index: 1000;

  height: 100vh;
  height: 100svh;
  padding: clamp(16px, 2vw, 32px);
  background-color: #142333;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;

  button {
    all: unset;
    box-sizing: border-box;
    cursor: pointer;
  }

  button:focus-visible,
  a:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 4px;
  }

  .iconclose-button {
    align-self: flex-end;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .iconclose {
    width: clamp(34px, 2vw, 38px);
    height: clamp(34px, 2vw, 38px);
    transition: transform 0.2s ease;
  }

  .iconclose:hover {
    transform: scale(1.1);
  }

  .menu-list {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    gap: 1rem;
  }

  .menu-button {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    width: 100%;

    font-family: "Poiret One", sans-serif;
    font-size: var(--fs-h3);

    transition: transform 0.2s ease;
  }

  .menu-button:hover {
    transform: scale(1.1);
  }

  .media-list {
    width: 100%;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }

  .email-button {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
  }

  .email-text {
    font-family: "Jost", sans-serif;
    font-weight: 300;
    font-size: var(--fs-lead);
    opacity: 0.8;
    color: #fff;

    @media (max-width: 330px) {
      display: none;
    }
  }

  .media-button {
    width: clamp(38px, 2vw, 44px);
    height: clamp(38px, 2vw, 44px);
  }

  .social-media-list {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
  }
`;
