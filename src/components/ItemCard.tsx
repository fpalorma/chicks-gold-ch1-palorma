import { useState, type ReactElement, useContext } from "react";
import { CartContext } from "../context/CartContext";
import "./ItemCard.css";

interface Props {
  name: string;
  price: number;
  description: string;
  image: string;
  isOnSale: boolean;
  stock: number;
  gameIcon: ReactElement;
}

export const ItemCard = ({
  description,
  gameIcon,
  image,
  isOnSale,
  name,
  price,
  stock,
}: Props) => {
  const [quantity, setQuantity] = useState(1);
  const {addToCart} = useContext(CartContext)
  
  const handleOnClick = () => {
    if(quantity <= 0 || quantity > stock){
      setQuantity(1)
      return
    }
 addToCart(quantity);
 setQuantity(1)
  };
  return (
    <div className="card-container">
      <div className="head-container">
        <div>
          {isOnSale ? (
            <div className="on-sale-container">
              <div className="green-dot"></div>
              <p>ON SALE</p>
            </div>
          ) : (
            <p></p>
          )}
          {stock >= 1 ? (
            <p className="stock-label">In stock</p>
          ) : (
            <p>No stock</p>
          )}
        </div>
        <input
          type="number"
          min="1"
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
        />
      </div>
      <div className="img-container">
        <img src={image} alt={name} />
      </div>
      <div className="name-container">
        <p>{name}</p>
        {gameIcon}
      </div>
      <div className="price-container">
        {isOnSale ? (
          <>
            <p>${price.toFixed(2)}</p>
            <p className="former-price">$522.50</p>
          </>
        ) : (
          <p>${price.toFixed(2)}</p>
        )}
      </div>
      <div className="description-container">
        <p>{description}</p>
      </div>
      <div className="btn-container">
        <button className="detail-btn">DETAILS</button>
        <button onClick={handleOnClick} className="add-btn">
          ADD{" "}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
          >
            <path
              fill="#fafafa"
              d="M6 2a1 1 0 0 1 .993.883L7 3v1.068l13.071.935A1 1 0 0 1 21 6.027l-.01.114l-1 7a1 1 0 0 1-.877.853L19 14H7v2h10a3 3 0 1 1-2.995 3.176L14 19l.005-.176q.027-.433.166-.824H8.829a3 3 0 1 1-5.824 1.176L3 19l.005-.176A3 3 0 0 1 5 16.17V4H4a1 1 0 0 1-.993-.883L3 3a1 1 0 0 1 .883-.993L4 2zm0 16a1 1 0 1 0 0 2a1 1 0 0 0 0-2m11 0a1 1 0 1 0 0 2a1 1 0 0 0 0-2"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};
