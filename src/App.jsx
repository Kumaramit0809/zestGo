import React from "react";
import Header from "./component/Header/Header";
import Layout from "./component/Layout";
import Footer from "./component/Footer/Footer";
import ResturentCard, { restaurantList, resturentCard }from "./component/Body/ResturentCard";
// import restaurantList from "./component/Body/ResturentCard"

const App = () => {
  return (
    <div>
      <Header />
      <div className="resturant-list">
        {
          restaurantList.map((resturent) => {
            return <ResturentCard key = {resturent.id}{...resturent}/>
          })
        
        } 
      </div>
      {/* <ResturentCard /> */}
      <Layout />
      <Footer />
    </div>
  );
};

export default App;
