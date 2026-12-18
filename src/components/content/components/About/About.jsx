import styled from "styled-components";

import { useMediaQuery } from "../../../../hooks/useMediaQuery";
import { AboutMobile } from "./components/AboutMobile";
import { AboutDesktop } from "./components/AboutDesctop";

const AboutContainer = ({ className }) => {
  const isMobile = useMediaQuery("(max-width: 600px)");

  return (
    <div id="about" className={className}>
      {isMobile ? <AboutMobile /> : <AboutDesktop />}
    </div>
  );
};

export const About = styled(AboutContainer)`
  position: relative;
  scroll-margin-top: 60px;
`;
