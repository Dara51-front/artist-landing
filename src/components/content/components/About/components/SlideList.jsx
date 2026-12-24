import { useState, useEffect, useLayoutEffect, useRef } from "react";
import { P } from "../../../../P";
import styled from "styled-components";

const COLLAPSED_COUNT = 3;

const SlideListConteiner = ({ className, items, isActive }) => {
  const [open, setOpen] = useState(false);
  const [height, setHeight] = useState(undefined);
  const listRef = useRef(null);
  const hasMore = items.length > COLLAPSED_COUNT;

  useEffect(() => {
    if (!isActive) setOpen(false);
  }, [isActive]);

  useLayoutEffect(() => {
    const ul = listRef.current;
    if (!ul || !hasMore) return;

    const update = () => {
      const collapsed = ul.children[COLLAPSED_COUNT].offsetTop;
      setHeight(open ? ul.offsetHeight : collapsed);
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(ul);
    return () => ro.disconnect();
  }, [open, hasMore, items]);

  return (
    <div className={`${className} ${open ? "open" : ""}`}>
      <div className="collapse" style={hasMore ? { height } : undefined}>
        <ul ref={listRef}>
          {items.map((li, i) => {
            const isExtra = i >= COLLAPSED_COUNT;
            return (
              <li
                key={i}
                className={isExtra ? "extra" : undefined}
                style={isExtra ? { "--i": i - COLLAPSED_COUNT } : undefined}
              >
                <P
                  className="P"
                  wrap="balance"
                  color="var(--text)"
                  size="var(--fs-lead)"
                  align="left"
                  margin="0"
                  weight="300"
                >
                  {li}
                </P>
              </li>
            );
          })}
        </ul>
      </div>

      {hasMore && (
        <button
          className="more"
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
        >
          {open ? "Свернуть" : "Показать все"}
        </button>
      )}
    </div>
  );
};

export const SlideList = styled(SlideListConteiner)`
  --ease: cubic-bezier(0.4, 0, 0.2, 1);

  .collapse {
    overflow: hidden;
    transition: height 0.45s var(--ease);
  }

  ul {
    position: relative;
    margin: 0;
  }

  .extra {
    opacity: 0;
    transform: translateY(-8px);
    visibility: hidden;
    transition:
      opacity 0.25s ease,
      transform 0.25s ease,
      visibility 0s linear 0.45s;
  }

  &.open .extra {
    opacity: 1;
    transform: none;
    visibility: visible;
    transition:
      opacity 0.4s ease calc(var(--i) * 60ms + 80ms),
      transform 0.4s var(--ease) calc(var(--i) * 60ms + 80ms),
      visibility 0s;
  }

  .more {
    all: unset;
    font-size: var(--fs-body);
    cursor: pointer;
    color: var(--accent);
    padding: 1rem 0 0 2.5rem;
    transition: transform 0.2s ease;
  }

  .more:hover {
    transform: scale(1.05);
  }

  @media (max-width: 1000px) {
    .P {
      font-size: var(--fs-lead);
    }

    .more {
      font-size: var(--fs-body);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .collapse,
    .extra,
    &.open .extra {
      transition: none;
    }
  }
`;
