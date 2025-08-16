import { Outlet } from "react-router-dom";
import Footer from "../components/home/footer/Footer";
import Header from "../components/home/header/Header";

const LayoutHome = () => {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
};

export default LayoutHome;
