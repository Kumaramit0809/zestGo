import React from "react";
export const restaurantList = [
  {
    id: 1,
    name: "Burger King",
    cuisines: ["Burgers", "American"],
    rating: 4.3,
    deliveryTime: "25 mins",
    costForTwo: "₹350 for two",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
  },
  {
    id: 2,
    name: "McDonald's",
    cuisines: ["Burger", "Fast Food"],
    rating: 4.5,
    deliveryTime: "20 mins",
    costForTwo: "₹400 for two",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=600",
  },
  {
    id: 3,
    name: "Pizza Hut",
    cuisines: ["Pizza", "Italian"],
    rating: 4.2,
    deliveryTime: "30 mins",
    costForTwo: "₹500 for two",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600",
  },
  {
    id: 4,
    name: "Domino's Pizza",
    cuisines: ["Pizza"],
    rating: 4.4,
    deliveryTime: "28 mins",
    costForTwo: "₹450 for two",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&crop=entropy",
  },
  {
    id: 5,
    name: "KFC",
    cuisines: ["Chicken", "Fast Food"],
    rating: 4.1,
    deliveryTime: "22 mins",
    costForTwo: "₹500 for two",
    image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=600",
  },
];

export const resturentCard = ({image, name, cuisines, rating}) => {
  console.log(name);
  
  return (
    <div className="card">
      <img src={image} alt={name} />
      <h2>{name}</h2>
      <h3 >{cuisines.join(", ")}</h3>
      <h4>{rating} ⭐</h4>
    </div>
  );
};

export default resturentCard;
