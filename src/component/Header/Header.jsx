import React from "react";
const Title = () => (
  <a href="/">
    <img className="logo" alt="Logo" src="./src/assets/zestGo.png"></img>
  </a>
);
const Header = () => {
  return (
    <div className="header">
      <Title />
      <div className="nav-list">
        <ul>
          <li>Home</li>
          <li>Contact</li>
          <li>About</li>
          <li>Cart</li>
        </ul>
      </div>
    </div>
  );
};

export default Header;
