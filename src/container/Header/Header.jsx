import React from "react";
import { SubHeading } from "../../components";
import { images } from "../../constants";
import { Link } from "react-scroll"; // ✅ Import
import "./Header.css";

const Header = () => (
  <div className="app__header app__wrapper section__padding" id="home">
    <div className="app__wrapper_info">
      <SubHeading title="Chase the new flavour" />
      <h1 className="app__header-h1">The Key to Fine Dining</h1>
      <p className="p__opensans" style={{ margin: "2rem 0" }}>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Id eaque
        corrupti qui eligendi facilis repudiandae illo mollitia placeat, ab
        alias?
      </p>
      {/* Smooth scroll button */}
      <Link
        to="menu"
        smooth={true}
        duration={500}
        offset={-50} // Optional: adjust scroll position
      >
        <button type="button" className="custom__button">
          Explore Menu
        </button>
      </Link>
    </div>

    <div className="app__wrapper_img">
      <img src={images.welcome} alt="header img" />
    </div>
  </div>
);

export default Header;
