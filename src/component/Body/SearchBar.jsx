import React from "react";
import { useState } from "react";
import { restaurantList } from "../../config";

// const search_text = "KFC" // this is the way of writring in js

function filterData(searchText, restaurants) {
  const filterData = restaurants.filter((restaurants) =>
    restaurants.name.includes(searchText),
  );
  return filterData;
}

const SearchBar = ({ restaurants, setRestaurants }) => {
  const [searchText, setSearchText] = useState(""); // this the way if react using hook
  // const [restaurants, setrestaurants] = useState(restaurantList);
  console.log("render()");
  

  const [searchClicked, setSearchClicked] = useState("false");

  return (
    <div className="search-container">
      <input
        type="text"
        className="search-input"
        placeholder="search"
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
      />

      {/* <button
        className="search-btn"
        onClick={() => {
          // setSearchClicked("true")
          // if (searchClicked == "true"){
          //   setSearchClicked("false")
          // }else{
          //   setSearchClicked("true")
          // }
          const Data = filterData(searchText, restaurants);
          setSearchClicked(Data);
        }}
      > */}
      <button
        className="search-btn"
        onClick={() => {
          const data = filterData(searchText, restaurantList);
          setRestaurants(data);
        }}
      >
        Search
      </button>
    </div>
  );
};

export default SearchBar;
