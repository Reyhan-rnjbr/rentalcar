import React from "react";
import Header from "../components/Header";
import Carts from "../components/carts";
import Banner from "../components/Banner";
import Customers from "../components/Customers";
import Subscribe from "../components/Subscribe";
import PreFooter from "../components/PreFooter";
import Footer from "../components/Footer";
import Login from "../components/Login";
import Luxury_cars from "../components/Luxury_cars";
import Featured_Vehicles_Slice from "../components/Featured_Vehicles_Slice";
import News from "../components/News";
import Customers2 from "../components/Customers2";
const Home = () => {
  return (
    <>
      <Header />
      <Login />
      <Luxury_cars />
      <Featured_Vehicles_Slice />
      <Banner />
      <Customers2/>
      <News />
      <Footer />
    </>
  );
};

export default Home;
