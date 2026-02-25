import React from "react";
import NavBar from "./NavBar.jsx";

function Header({ mode }) {
  return (
    <header className={`siteHeader ${mode === "dark" ? "siteHeader--dark" : ""}`}>
      <div className="siteHeader__inner">
        <h1 className="siteHeader__title">Henry Hutcheson</h1>
        <NavBar />
      </div>
    </header>
  );
}

export default React.memo(Header);