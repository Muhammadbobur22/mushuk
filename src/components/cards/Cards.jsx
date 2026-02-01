import "./Cards.css"
const Cards = ({cards}) => {
  return (
    <div className="cards">
      {
         cards.map((item,index)=>{
            return(
                <div key={index} className="card">
                    <img className="mushuk" src={item.url} alt="" />
                <h3> {item.title}</h3>
                <p>{item.comment}</p>
                <img src={item.profile} alt="" />
         <a href="https://t.me/kas1mov_22">
         <button>Murojat uchun telegram link ustiga bosing</button>
         </a>
                </div>
            )
         })
      }
    </div>
  )
}

export default Cards
