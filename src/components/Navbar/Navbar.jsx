import React, { useRef, useState } from "react";
import "./Navbar.css";
// import logo from '../../assets/'
import underline from "../../assets/nav_underline.svg";
import AnchorLink from "react-anchor-link-smooth-scroll";
import menu_open from "../../assets/menu_open.svg";
import menu_close from "../../assets/menu_close.svg";
import toggle_light from "../../assets/day.png";
import toggle_dark from "../../assets/night.png";

import menu_dark from "../../assets/menu_dark.svg";
import close_dark from "../../assets/close_dark.svg"

const Navbar = ({ theme, setTheme }) => {
  const [menu, setMenu] = useState("home");
  const menuRef = useRef();

  let name = "<Amantii/>";

  const openMenu = () => {
    menuRef.current.style.right = "0";
  };

  const closeMenu = () => {
    menuRef.current.style.right = "-350px";
  };

  const toggleMode = () => {
    theme == "light" ? setTheme("dark") : setTheme("light");
  };

  return (
    <div className="navbar">
      <AnchorLink href="#home" className="logo-link"><h2 className="logo"><span >{name}</span></h2></AnchorLink>



      <img
          onClick={() => {
            toggleMode();
          }}
          src={theme == "light" ? toggle_dark : toggle_light}
          alt=""
          className="dark-mode"
        />

      {/* LOGO */}

      

      {/* LOGO */}

      <img src={theme==='dark' ? menu_open: menu_dark} alt="" className="nav-mob-open" onClick={openMenu} />

      <ul className={`nav-menu ${theme}`} ref={menuRef} >
        <img
          src={theme==='dark'? menu_close:close_dark}
          alt=""
          className="nav-mob-close"
          onClick={closeMenu}
        />

        <li>
          <AnchorLink className={`anchor-link ${theme}`} href="#home">
            <p
              onClick={() => {
                setMenu("home");
              }}
            >
              Home
            </p>
          </AnchorLink>
        </li>
        <li>
          <AnchorLink
            className={`anchor-link ${theme}`}
            offset={50}
            href="#about"
          >
            <p
              // onClick={() => {
              //   setMenu("about");
              // }}
            >
              About Me
            </p>
          </AnchorLink>
        </li>
        <li>
          <AnchorLink
            className={`anchor-link ${theme}`}
            offset={50}
            href="#services"
          >
            <p>
              Services
            </p>
          </AnchorLink>
        </li>
        <li>
          <AnchorLink
            className={`anchor-link ${theme}`}
            offset={50}
            href="#work"
          >
            <p
              onClick={() => {
                setMenu("work");
              }}
            >
              Portfolio
            </p>
          </AnchorLink>
        </li>
        <li>
          <AnchorLink
            className={`anchor-link ${theme}`}
            offset={50}
            href="#contact"
          >
            <p
              onClick={() => {
                setMenu("contact");
              }}
            >
              Contact
            </p>
          </AnchorLink>
        </li>

        {/* <img
          onClick={() => {
            toggleMode();
          }}
          src={theme == "light" ? toggle_dark : toggle_light}
          alt=""
          className="dark-mode"
        /> */}
      </ul>

      
    </div>
  );
};

export default Navbar;
