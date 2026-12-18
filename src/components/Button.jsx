import styled from "styled-components";

const ButtonContainer = ({ className, children, ...props }) => {
  return (
    <button className={className} {...props}>
      {children}
    </button>
  );
};

export const Button = styled(ButtonContainer)`
   all: unset;
   border-radius: 0.8rem;
   border: none;
   cursor: pointer;
   width: fit-content;
   height: fit-content;
   font-family: Jost;
   font-weight: 300;
   text-wrap: nowrap;
   padding: 0.5rem 0.8rem;
   font-size: ${({ size }) => size};
   color: ${({ color }) => color};
   background-color: ${({ background }) => background};
   margin: ${({ margin }) => margin};

   transition:
      transform 0.5s ease,
      background-color 0.2s ease;
   }

    &:hover {
    transform: scale(1.05);
    background-color: ${({ bg_animation }) => bg_animation};
    }

    &:disabled  {
    color: #575757ff;
     background: #cfcfcfff;
        transition: none;
        transform: none;
        cursor: auto;

    }
`;
