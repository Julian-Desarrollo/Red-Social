import React, { useState } from "react";
import Navbar from "./components/Navbar";
import LeftColumn from "./components/LeftColumn";
import MiddleColumn from "./components/MiddleColumn";
import Public from "./components/Public";
import RightColumn from "./components/RightColumn";
import Footer from "./components/Footer";

function App() {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [accordion, setAccordion] = useState({
    Demo1: false,
    Demo2: false,
    Demo3: false,
  });

  const toggleNav = () => {
    setIsNavOpen(!isNavOpen);
  };

  const toggleAccordion = (id) => {
    setAccordion((prevState) => ({
      ...prevState,
      [id]: !prevState[id],
    }));
  };

  return (
    <>
      <Navbar toggleNav={toggleNav} isNavOpen={isNavOpen} />
      <div
        className="w3-container w3-content"
        style={{ maxWidth: "1400px", marginTop: "80px" }}
      >
        <div className="w3-row">
          <div className="w3-col m3">
            <LeftColumn
              toggleAccordion={toggleAccordion}
              accordionState={accordion}
            />
          </div>
          <div className="w3-col m7">
            <MiddleColumn />
            <Public />
          </div>
          <div className="w3-col m2">
            <RightColumn />
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default App;
