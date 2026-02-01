import { useState } from "react";
import logo from "../../assets/logo.png";
import "./Banner.css";

function Banner({ menu }) {
  const [open, setOpen] = useState(true);

  function Sidebar() {
    setOpen(!open);
  }

  return (
   <div className="container">
     <div className={`sidebar ${open ? "open" : "close"}`}>
      <div className="logo" onClick={Sidebar}>
        <img src={logo} alt="Logo" />
        {open && <h1>EduWave</h1>}
      </div>

      {menu.map((item, index) => (
        <div key={index} className="icon_img">
          <img src={item.img} alt={item.title} />
          {open && <h2>{item.title}</h2>}
        </div>
      ))}
    </div>  
   </div>
  );
}

export default Banner;
