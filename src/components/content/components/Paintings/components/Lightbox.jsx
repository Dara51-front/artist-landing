import { useEffect, useRef } from "react";
import { workTitle, workMeta } from "../../../../../workMeta";
import styled from "styled-components";

const LightboxContainer = ({ className, items, index, onClose, onChange }) => {
  const work = items[index];
  const title = workTitle(work);
  const meta = workMeta(work);
  const touchStart = useRef(null);
  const closeRef = useRef(null);
  const lastFocused = useRef(document.activeElement);

  const prev = () => onChange((index - 1 + items.length) % items.length);
  const next = () => onChange((index + 1) % items.length);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  useEffect(() => {
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const toRestore = lastFocused.current;
    return () => {
      document.body.style.overflow = "";
      toRestore?.focus?.();
    };
  }, []);

  useEffect(() => {
    [index - 1, index + 1].forEach((i) => {
      const item = items[(i + items.length) % items.length];
      if (item) new Image().src = item.src;
    });
  }, [index, items]);

  const onTouchStart = (e) => {
    const t = e.touches[0];
    touchStart.current = { x: t.clientX, y: t.clientY };
  };

  const onTouchEnd = (e) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;

    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;

    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      (dx > 0 ? prev : next)();
    }
  };

  return (
    <div
      className={className}
      role="dialog"
      aria-modal="true"
      aria-label={title || "Просмотр работы"}
      onClick={onClose}
      onTouchStart={(e) => {
        onTouchStart(e);
      }}
      onTouchEnd={onTouchEnd}
      onTouchCancel={() => {
        touchStart.current = null;
      }}
    >
      <button
        ref={closeRef}
        className="close"
        type="button"
        onClick={onClose}
        aria-label="Закрыть"
      >
        <span aria-hidden="true">✕</span>
      </button>

      {items.length > 1 && (
        <button
          className="nav nav-prev"
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            prev();
          }}
          aria-label="Предыдущая работа"
        >
          <img src="/iconleft.png" alt="" />
        </button>
      )}

      <figure className="figure" onClick={(e) => e.stopPropagation()}>
        <img
          className="photo"
          src={work.src}
          alt={work.alt || title || "Картина Александра Королёва"}
        />
        {(title || meta) && (
          <figcaption className="caption">
            {title && <span className="title">{title}</span>}
            {meta && <span className="meta">{meta}</span>}
          </figcaption>
        )}
      </figure>

      {items.length > 1 && (
        <button
          className="nav nav-next"
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            next();
          }}
          aria-label="Следующая работа"
        >
          <img src="/iconright.png" alt="" />
        </button>
      )}
    </div>
  );
};

export const Lightbox = styled(LightboxContainer)`
  position: fixed;
  inset: 0;
  z-index: 2000;
  background: rgba(20, 35, 51, 0.96);

  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  padding: clamp(56px, 6vw, 72px) clamp(8px, 2vw, 24px) clamp(16px, 2vw, 24px);

  touch-action: pan-y pinch-zoom;

  button {
    all: unset;
    box-sizing: border-box;
    cursor: pointer;
  }

  button:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 4px;
  }

  .close {
    position: absolute;
    top: 12px;
    right: 12px;
    width: 44px;
    height: 44px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.5rem;
    color: var(--text);
  }

  .nav {
    flex: 0 0 22px;
    height: 22px;
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0.6;
  }

  .figure {
    flex: 1;
    min-width: 0;
    height: 100%;
    margin: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
  }

  .photo {
    flex: 1;
    min-height: 0; /* без этого картинка не сожмётся по высоте */
    max-width: 100%;
    object-fit: contain; /* картина показывается целиком */
  }

  .caption {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: center;
    gap: 0.25rem 1.25rem;
    text-align: center;
    color: var(--text);
    font-size: var(--fs-small);
  }

  .title {
    font-family: var(--font-display);
    font-size: var(--fs-h3);
    color: var(--accent);
  }

  @media (max-width: 600px) {
    padding-left: 0;
    padding-right: 0;

    .nav {
      display: none;
    }
  }
`;
