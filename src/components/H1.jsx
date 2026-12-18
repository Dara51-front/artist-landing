import styled from "styled-components";

const H1Container = ({ className, children }) => (
  <h2 className={className}>{children}</h2>
);

export const H1 = styled(H1Container)`
  font-size: ${({ size }) => size};
  text-align: ${({ align }) => align};
  color: ${({ color }) => color};
  margin: ${({ margin }) => margin};
  opacity: ${({ opacity }) => opacity};
  font-family: Poiret One;
  font-weight: ${({ weight }) => (weight ? weight : "200")};
  text-wrap: ${({ wrap }) => wrap};
`;
