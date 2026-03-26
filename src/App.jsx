import { Card } from "./component/card.jsx";

import images1 from "./assets/1.jpg";
import images2 from "./assets/2.jpg";
import images3 from "./assets/3.jpg";
import images4 from "./assets/4.jpg";
import images5 from "./assets/5.png";
import "./App.css";

let App = () => {
  return (
    <div className="main">
      <div className="mainBox">
        <Card images={images1} />
        <Card images={images2} />
        <Card images={images3} />
        <Card images={images4} />
        <Card images={images5} />
        <Card images={images1} />
        <Card images={images1} />
        <Card images={images2} />
      </div>
    </div>
  );
};
export default App;
