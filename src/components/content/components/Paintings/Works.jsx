import styled from "styled-components";
import { H1 } from "../../../H1";
import sizes from "../../../../work-sizes.json";
import { workTitle, workMeta } from "../../../../workMeta";
import data from "../../../../../db.json";

const WorksContainer = ({ className, section, number, onOpen }) => {
  const works = data.works.filter((w) => w.section === section);
  if (works.length === 0) return null;

  return (
    <section className={className} id={section}>
      <H1
        as="h2"
        color="var(--accent)"
        size="var(--fs-h2)"
        align="left"
        margin="0"
      >
        {data.sections[section].title}
      </H1>

      <ul className="grid">
        {works.map((w, i) => {
          const title = workTitle(w);
          const meta = workMeta(w);

          return (
            <li className="work" key={w.id}>
              <button
                className="work-btn"
                type="button"
                onClick={() => onOpen?.(works, i)}
                aria-label={[
                  title || "Работа",
                  w.year !== "__" && w.year,
                  "Открыть",
                ]
                  .filter(Boolean)
                  .join(", ")}
              >
                <img
                  src={w.thumb}
                  width={sizes[w.id]?.w}
                  height={sizes[w.id]?.h}
                  alt={w.alt || title || "Картина Александра Королёва"}
                  loading="lazy"
                />
                {(title || meta) && (
                  <span className="caption">
                    {title && <span className="caption-title">{title}</span>}
                    {meta && <span className="caption-meta">{meta}</span>}
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export const Works = styled(WorksContainer)`
  padding: 1rem clamp(16px, 2vw, 32px) 3rem clamp(16px, 2vw, 32px);
  background-color: #ffffff;
  border-bottom: 1px #2f455d8f solid;

  h2 {
    color: var(--bg);
  }

  .grid {
    list-style: none;
    margin: 2rem 0 0;
    padding: 0;
    columns: 4;
    column-gap: clamp(12px, 2vw, 28px);
  }

  @media (max-width: 1200px) {
    .grid {
      columns: 3;
    }
  }

  @media (max-width: 900px) {
    .grid {
      columns: 2;
    }
  }

  .work {
    break-inside: avoid;
    margin-bottom: clamp(12px, 2vw, 28px);
  }

  .work-btn {
    all: unset;
    box-sizing: border-box;
    position: relative;
    display: block;
    width: 100%;
    cursor: pointer;
  }

  .work-btn:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 4px;
  }

  img {
    display: block;
    width: 100%;
    height: auto;
  }

  .caption {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    font-size: var(--fs-small);
    color: var(--text);
  }

  .caption-title {
    font-family: var(--font-display);
    font-size: var(--fs-body);
    color: #baad88;
    font-weight: 300;
  }

  @media (hover: hover) {
    .caption {
      position: absolute;
      inset: 0;
      justify-content: flex-end;
      padding: 1rem;
      background: linear-gradient(
        to top,
        rgba(20, 35, 51, 0.85),
        rgba(20, 35, 51, 0.35)
      );
      opacity: 0;
      transition: opacity 0.25s ease;
    }
    .work-btn:hover .caption,
    .work-btn:focus-visible .caption {
      opacity: 1;
    }
  }

  @media (hover: none) {
    .caption {
      padding-top: 0.5rem;
    }
    .caption-meta {
      display: none;
    }
  }

  @media (max-width: 900px) {
    padding: 1rem clamp(16px, 2vw, 32px) 3rem clamp(16px, 2vw, 32px);
  }
`;

// &#painting {
//     background-color: #ffffff;

//     h2 {
//       color: var(--bg);
//     }
//   }

//  &#sculpture {
//     color: var(--bg);

//     h2 {
//       color: #f2ebe4;
//     }
//   }
