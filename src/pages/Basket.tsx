import deleteIcon from "../assets/images/deleteIcon.svg";
import UserLayout from "../layout/USer/UserLayout";
import { BasketStore } from "../store/BasketStore";
const Basket = () => {
  
const totalPrice = () => {
    let total = 0;
    basket?.forEach(product => { 
        total += product.price * product.quantity;
    });
    return total;
};

  const { basket, setBasket } = BasketStore();
  const addCount = (id: number)=>{
    setBasket(basket.map(product=>product.id == id ? { ...product, quantity: product.quantity + 1} : product))
  }
   const delCount = (id: number)=>{
    setBasket(basket.map(product=>product.id == id ? { ...product, quantity: product.quantity - 1} : product)
  .filter(product=>product.quantity)
  )
  }
  const delProduct = (id: number)=>{
    setBasket(basket.filter(product=>product.id != id))
  }
  return (
    <>
      <UserLayout>
        <div className="basket">
          <div className="basket_title">basket</div>
        {basket.length ? 
      
       <>
          <div className="basket_box">
            {basket.map((product) => (
              <div className="basket_card">
                <img className="basket_card_img" src={product.image} alt="" />
                <div className="basket_info">
                  <h2 className="basket_info_title">Аццки острая</h2>
                  <p className="basket_info_price">{product.price} $ </p>
                </div>
                <div className="basket_btns">
                  <button className="basket_btns_minus" onClick={()=>delCount(product.id)}>
                    <span className="span"></span>
                  </button>
                  <p className="basket_btns_amount">{product.quantity}</p>
                  <button className="basket_btns_plus"  onClick={()=>addCount(product.id)}>+</button>
                  <button className="basket_btns_del"  onClick={()=>delProduct(product.id)}>
                    <img src={deleteIcon} alt="" />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="basket_total">
            <div className="basket_total_card">
              <h2 className="basket_total_title">Total</h2>
              <p className="basket_total_title">{totalPrice().toFixed(2)} $</p>
            </div>
            <div className="basket_total_card">
              <h2 className="basket_total_title">Delivery</h2>
              <p className="basket_total_title">5 $</p>
            </div>
            <div className="basket_total_card">
              <h2 className="basket_total_title">OverAll</h2>
              <p className="basket_total_title">{(totalPrice()+5).toFixed(2)} $</p>
            </div>
          </div>
         </>
         : <h2 style={{textAlign:'center', marginTop:'52px'}}>Basket is empty</h2>
      }
        </div>
      </UserLayout>
    </>
  );
};

export default Basket;
