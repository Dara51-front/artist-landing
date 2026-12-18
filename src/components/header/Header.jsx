import iconmenu from "../../../public/icon-menu.png";
import { Menu } from "./components/Menu";
import styled from "styled-components";
import { useState, useEffect } from "react";

const HeaderContainer = ({ className }) => {
  const [isMenuList, setIsMenuList] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const onMenuClick = () => {
    setIsMenuList((prev) => !prev);
  };

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > window.innerHeight - 120);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuList ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuList]);

  return (
    <div className={`${className} ${isScrolled ? "scrolled" : ""}`}>
      <div className="header">
        {isMenuList ? (
          <Menu onMenuClick={onMenuClick} />
        ) : (
          <button
            className="iconmenu-button"
            onClick={onMenuClick}
            aria-label="Открыть меню"
          >
            <img className="iconmenu" src={iconmenu} alt="" />
          </button>
        )}
      </div>
    </div>
  );
};

export const Header = styled(HeaderContainer)`
  position: fixed;
  top: 0;
  right: 0;
  left: 0;
  z-index: 1000;

  background-color: transparent;
  transition:
    background-color 0.3s ease,
    backdrop-filter 0.3s ease;

  &.scrolled {
    background-color: #14233383;
    backdrop-filter: blur(2px);
    -webkit-backdrop-filter: blur(3px);
  }

  .header {
    height: var(--header-h);
    padding: 0 clamp(16px, 2vw, 32px);
    display: flex;
    align-items: center;
    justify-content: flex-end;
    box-sizing: border-box;
  }

  .iconmenu-button {
    all: unset;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    width: clamp(38px, 2vw, 44px);
    height: clamp(38px, 2vw, 44px);
    transition: transform 0.2s ease;
  }

  .iconmenu-button:hover {
    transform: scale(1.1);
  }

  .iconmenu {
    display: block;
    width: clamp(38px, 2vw, 44px);
    height: clamp(38px, 2vw, 44px);
  }
`;
