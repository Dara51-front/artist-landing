import { useState, useEffect } from "react";
import { P } from "../../../../P";
import styled from "styled-components";

const COLLAPSED_COUNT = 3;

const SlideListConteiner = ({ className, items, isActive }) => {
  const [open, setOpen] = useState(false);
  const hasMore = items.length > COLLAPSED_COUNT;
  const visible = open ? items : items.slice(0, COLLAPSED_COUNT);

  useEffect(() => {
    if (!isActive) setOpen(false);
  }, [isActive]);

  return (
    <div className={className}>
      <ul>
        {visible.map((li, i) => (
          <li key={i}>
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
        ))}
      </ul>

      {hasMore && (
        <button
          className="more"
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
        >
          {open ? "Свернуть" : `Показать все`}
        </button>
      )}
    </div>
  );
};

export const SlideList = styled(SlideListConteiner)`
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
`;
