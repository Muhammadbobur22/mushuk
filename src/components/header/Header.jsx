import header from "../../assets/himage.png"
import email from "../../assets/email.png"
import "./Header.css"

const Header = () => {
  return (
    <div className='container'>
      <header>
        <h2>Teacherim uchun hammasi tekin !</h2>
        <div className="images_header">
            <img src={header} alt="" />
               <img src={email} alt="" />
        </div>
      </header>
    </div>
  )
}

export default Header
