import { useOutletContext } from 'react-router-dom';

export default function Cart() {
    const [cart, , removeFromCart, placeOrder, orderSuccess] = useOutletContext();
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    return (
        <div className="max-w-7xl mx-auto py-8 px-4">
            {orderSuccess && (
                <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
                    Order placed successfully! Thank you for your purchase.
                </div>
            )}
            
            <h1 className="text-2xl font-bold mb-6">Shopping Cart</h1>
            {cart.map((item, index) => (
                <div key={index} className="bg-white p-4 rounded-lg shadow mb-4 flex justify-between items-center">
                    <div className='flex gap-4 items-center'>
                        <div className="w-24 h-24">
                            <img 
                                src={item.img} 
                                alt="itemImg" 
                                className="w-full h-full object-contain"
                            />
                        </div>
                        <div>
                            <h2 className="font-semibold">{item.name}</h2>
                            <p>Quantity: {item.quantity}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <p className="font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                        <button 
                            onClick={() => removeFromCart(index)}
                            className="text-red-500 hover:text-red-700"
                        >
                            ✕
                        </button>
                    </div>
                </div>
            ))}
            <div className="flex justify-between items-center mt-6">
                <p className="text-xl font-bold">Total: ${total.toFixed(2)}</p>
                <button 
                    onClick={placeOrder}
                    disabled={cart.length === 0}
                    className="bg-yellow-400 text-gray-900 px-8 py-3 rounded-lg font-semibold 
                             hover:bg-yellow-500 transition-colors disabled:opacity-50 
                             disabled:cursor-not-allowed"
                >
                    Place Order
                </button>
            </div>
        </div>
    );
}