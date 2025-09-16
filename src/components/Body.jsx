import react from "react";
import image from "../components/image/blog-bg.png";
const Body = () => {
  return (
    <div>
      {/* <img src={image} alt="" /> */}

      <div className="headerContainer">
        <h1>Create React App</h1>
        <p>Set up a modern web app by running one command.</p>
        <a href="">get started</a>
      </div>
    </div>
  );
};

export default Body;

// FOR SECTIONS//

// const CardItem = ({ image, Text }) => {
//   return (
//     <>
//       <img src={image} alt="" />
//       <p>{Text}</p>
//     </>
//   );
// };
{/* <CardItem image={image} Text={"drink"} />
      <CardItem image={image} Text={"drink"} />
      <CardItem image={image} Text={"drink"} /> */}