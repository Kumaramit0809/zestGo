import React from "react";
// import { useState } from "react";
const Title = () => (
  <a href="/">
    <img className="logo" alt="Logo" src="./src/assets/zestGo.png"></img>
  </a>
);
const Header = () => {
  // const [title, setTitle] = useState("ZestGo")
  // console.log("render()");
  
  return (
    <div className="header">
      <Title />
      {/* <h1>{title}</h1>
      <button onClick={() => setTitle("foodApp")}>Change Title</button> */}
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
