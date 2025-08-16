import About from "../components/home/about/About";
import Contact from "../components/home/contact/Contact";
import Porfolio from "../components/home/portfolio/Portfolio";
import Profile from "../components/home/profile/Profile";
import Skill from "../components/home/skill/Skill";

const HomePage = () => {
  return (
    <>
      <Profile />
      <About />
      <Skill />
      <Porfolio />
      <Contact />
    </>
  );
};

export default HomePage;
