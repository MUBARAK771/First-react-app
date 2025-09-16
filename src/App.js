import "./App.css";
import React from "react";
import Test from "./components/Test";
import Body from "./components/body";
import Middle from "./components/Middle";
import Footer from "./components/Footer";
function App() {
  return (
    <div className="app">
      <Test/>
      <Body/>
      <Middle/>
      <Footer/>
    </div>
  );
}

export default App;
