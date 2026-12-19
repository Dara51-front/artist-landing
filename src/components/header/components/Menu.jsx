import { useEffect, useState } from "react";
import iconclose from "../../../../public/icon-close.png";
import styled from "styled-components";
import data from "../../../../db.json";

const CLOSE_MS = 400; // должно совпадать с menu-close в стилях

const MenuContainer = ({ className, onMenuClick }) => {
  const [closing, setClosing] = useState(false);

  const requestClose = (afterClose) => {
    if (closing) return;
    setClosing(true);
    setTimeout(() => {
      onMenuClick();
      afterClose?.();
    }, CLOSE_MS);
  };

  const goTo = (id) => {
    requestClose(() => {
      setTimeout(() => {
        document
          .getElementById(id)
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 50);
    });
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") requestClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <div className={`${className} ${closing ? "closing" : ""}`}>
      <button
        className="iconclose-button"
        onClick={() => requestClose()}
        aria-label="Закрыть меню"
      >
        <img className="iconclose" src={iconclose} alt="" />
      </button>

      <nav className="menu-list">
        {data.header.menu.map((item, i) => (
          <button
            className="menu-button"
            key={item.id}
            style={{ "--i": i }}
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
          <img
            className="media-button"
            src={data.header.media.email.img}
            alt=""
          />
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
              <img className={`icon-media ${item.id}`} src={item.img} alt="" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export const Menu = styled(MenuContainer)`
  /* точка, из которой растёт круг: центр иконки меню в шапке */
  --ox: calc(100% - clamp(16px, 2vw, 32px) - 22px);
  --oy: calc(var(--header-h, 72px) / 2);

  position: fixed;
  inset: 0;
  z-index: 1000;

  box-sizing: border-box;
  height: 100vh;
  height: 100dvh;

  padding: clamp(16px, 2vw, 32px);
  background-color: #142333;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;

  animation: menu-open 0.6s cubic-bezier(0.77, 0, 0.175, 1) backwards;

  &.closing {
    animation: menu-close ${CLOSE_MS}ms cubic-bezier(0.77, 0, 0.175, 1) both;
  }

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

    /* пункты появляются по очереди после того, как круг раскрылся */
    animation: menu-item 0.5s ease-out backwards;
    animation-delay: calc(0.3s + var(--i, 0) * 0.08s);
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

    animation: menu-item 0.5s ease-out backwards;
    animation-delay: 0.65s;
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

  /* при закрытии содержимое быстро гаснет */
  &.closing .menu-button,
  &.closing .media-list,
  &.closing .iconclose-button {
    animation: menu-fade-out 0.2s ease both;
    animation-delay: 0s;
  }

  @keyframes menu-open {
    from {
      clip-path: circle(0px at var(--ox) var(--oy));
    }
    to {
      clip-path: circle(150vmax at var(--ox) var(--oy));
    }
  }

  @keyframes menu-close {
    from {
      clip-path: circle(150vmax at var(--ox) var(--oy));
    }
    to {
      clip-path: circle(0px at var(--ox) var(--oy));
    }
  }

  @keyframes menu-item {
    from {
      opacity: 0;
      transform: translateY(24px);
    }
    to {
      opacity: 1;
      transform: none;
    }
  }

  @keyframes menu-fade-out {
    from {
      opacity: 1;
    }
    to {
      opacity: 0;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    &,
    &.closing,
    .menu-button,
    .media-list {
      animation-duration: 0.01s !important;
      animation-delay: 0s !important;
    }
  }
`;
