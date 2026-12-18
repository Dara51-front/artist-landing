import styled from "styled-components";

const PContainer = ({ className, children, ...props }) => (
  <h2 className={className} props={props}>
    {children}
  </h2>
);

export const P = styled(PContainer)`
  font-size: ${({ size }) => size};
  text-align: ${({ align }) => align};
  color: ${({ color }) => color};
  margin: ${({ margin }) => margin};
  opacity: ${({ opacity }) => opacity};
  font-family: ${({ font }) => font};
  font-weight: ${({ weight }) => (weight ? weight : "100")};
  text-wrap: balance;
  line-height: 1.5;
  width: 100%;
`;
