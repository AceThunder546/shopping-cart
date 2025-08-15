import { Outlet } from 'react-router-dom';
import { useState } from 'react';
import Header from './Header';

export default function Root() {
  const [cart, setCart] = useState([]);
  const [orderSuccess, setOrderSuccess] = useState(false);

  const addToCart = (img, name, quantity, price) => {
    setCart([...cart, {img, name, quantity, price}]);
  };

  const removeFromCart = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const placeOrder = () => {
    setOrderSuccess(true);
    setCart([]);
    setTimeout(() => setOrderSuccess(false), 3000);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <Outlet context={[cart, addToCart, removeFromCart, placeOrder, orderSuccess]} />
    </div>
  );
}