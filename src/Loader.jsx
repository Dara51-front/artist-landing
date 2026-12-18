import styled from "styled-components";
import { H1 } from "./components/H1";

const LoaderContainer = ({ className }) => {
  return (
    <div className={className}>
      <H1
        className="typing"
        wrap="nowrap"
        size="clamp(1.5rem, 3.5vw, 2.5rem)"
        align="center"
        margin="0"
      >
        Загрузка...
      </H1>
    </div>
  );
};

export const Loader = styled(LoaderContainer)`
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #2f455d;

  .typing {
    color: white;
    font-size: 40px;
    overflow: hidden;
    border-right: 3px solid white;
    white-space: nowrap;
    width: 0;
    animation:
      typing 0.6s steps(10) forwards,
      blink 0.6s infinite;
  }

  @keyframes typing {
    to {
      width: 10ch;
    }
  }

  @keyframes blink {
    50% {
      border-color: transparent;
    }
  }
`;
