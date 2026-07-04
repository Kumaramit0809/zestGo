import React from "react";
import { useState } from "react";
import { restaurantList } from "../../config";

const ResturentCard = ({ image, name, cuisines, rating }) => {
  return (
    <div className="card" >
      <img src={image} alt={name} />
      <h2>{name}</h2>
      <h3>{cuisines ? cuisines.join(", ") : "No cuisines available"}</h3>
      <h4>{rating} ⭐</h4>
    </div>
  );
};

export default ResturentCard;
