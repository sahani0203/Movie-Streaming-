import React from "react";
import { NavLink } from "react-router-dom";
const Navbar = () => {
  return (
    <>
      <div className="container-fluid">
        <div className="row">
          <div className="col-12">
            <NavLink to="/">
              <img
                src="/assets/moviestreaming-logo-by-pixahive.webp"
                alt="Movie Logo"
                className="logo-size"
              />
            </NavLink>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
