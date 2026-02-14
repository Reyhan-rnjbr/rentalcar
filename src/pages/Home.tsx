;
import Header from "../components/Header";

import Banner from "../components/Banner";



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
