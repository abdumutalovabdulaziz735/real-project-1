import { useEffect } from "react";
import Search from "./Search";
import Sort from "./Sort";
import { useGetProductsQuery } from "../../service/Products";
import BasketIcon from "../../assets/images/Basket.svg";
import starIcon from "../../assets/images/star.svg";
import { productStore } from "../../store/ProductStore";
import type { Iproduct } from "../../types";
import Paginated from "./Paginated";
import { BasketStore } from "../../store/BasketStore";

const Product = () => {
    const { select, search, setCount, setOffset, setProducts, products, count, offset } = productStore();
   const { basket, setBasket } = BasketStore();

    const { data } = useGetProductsQuery(select, search, offset);


    useEffect(() => {
    if (data?.data?.results) {
        setCount(data.data.count);
        setProducts(data.data.results);
    }
}, [data]);

    // useEffect(() => {
    //     setCount(data?.data.count);
    //     setProducts(data?.data.results);
    // }, [data]);

    const addProduct = (product: Iproduct) => {
        const find = basket?.find(item =>item.id==product.id )
         if (!find) {
            console.log(product);
        setBasket([...basket, {...product,quantity:1}]); 
    }
    };

    return (
        <div className="product">
            <div className="product_top">
                <div className="product_top_info">
                    <h2 className="product_top_title">Menu</h2>
                    <Sort />
                </div>
                <Search />
            </div>
            <div className="product_box">
                {products?.map((product: Iproduct) => (
                    <div className="product_card" key={product.id}>
                        <div>
                            <img
                                src={product.image}
                                alt={product.title}
                                className="product_card_img"
                                 loading="lazy"  
                            />
                            <p className="product_card_price">
                                {product.price} <span>$</span>
                            </p>
                            <div className="product_card_info">
                                <p className="product_card_info_rating">
                                    {product.rating}
                                    <img
                                     src={starIcon} alt="star" />
                                </p>
                                <h2 className="product_card_info_title">{product.title}</h2>
                                <p className="prudct_card_info_text">{product.description}</p>
                            </div>
                        </div>
                        <button className="product_card_btn" onClick={() => addProduct(product)}>
                            <img src={BasketIcon} alt="basket" />
                        </button>
                    </div>
                ))}
            </div>
          <Paginated
        pageCount={Math.ceil(count / 6)}
         currentPage={Math.floor(offset / 6) + 1}
          onPageChange={(page) => setOffset((page - 1) * 6)}
/>
     </div>
    );
};

export default Product;