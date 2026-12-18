import styled from "styled-components";

const DotsContainer = ({ className, activeIndex, text }) => {
  return (
    <div className={className}>
      {text.map((card) => (
        <span
          key={card.i}
          className={`dot ${activeIndex === card.i ? "active" : ""}`}
        />
      ))}
    </div>
  );
};

export const Dots = styled(DotsContainer)`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;

  gap: 0.5rem;
  margin: 1rem 0 0 0;

  .dot {
    width: 0.8rem;
    height: 0.8rem;

    border-radius: 50%;
    background: #ffffff27;

    transition: all 0.25s ease;
  }

  .dot.active {
    background: #ffffff8e;
  }
`;
