import React from "react";
import Header from "./component/Header/Header";
import Layout from "./component/Layout";
import Footer from "./component/Footer/Footer";
import ResturentCard from "./component/Body/ResturentCard";
import { restaurantList } from "./config";
import SearchBar from "./component/Body/SearchBar";
import { useState } from "react";

const App = () => {
  const [restaurants, setRestaurants] = useState(restaurantList);
  return (
    <div>
      <Header />
      <SearchBar restaurants={restaurants} setRestaurants={setRestaurants} />
      <div className="resturant-list">
        {restaurants.map((restaurant) => (
          <ResturentCard key={restaurant.id} {...restaurant} />
        ))}
      </div>
      <Layout />
      <Footer />
    </div>
  );
};

export default App;
