import { useState } from "react"

export default function ProductCard({ img, name, category, price, addToCart }) {
    const [quantity, setQuantity] = useState(0);

    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
            <div className="h-64 overflow-hidden">
                <img 
                    src={img} 
                    alt="productImage" 
                    className="w-full h-full object-contain"
                />
            </div>
            <div className="p-4">
                <h1 className="text-lg font-semibold mb-1 truncate">{name}</h1>
                <p className="text-gray-600 text-sm mb-4 capitalize">{category}</p>
                <div className="space-y-4">
                    <div className="flex items-center justify-center space-x-2">
                        <button 
                            type="button" 
                            onClick={() => setQuantity(Math.max(0, quantity-1))}
                            className="bg-gray-200 px-3 py-1 rounded-md hover:bg-gray-300 transition-colors"
                        >
                            -
                        </button>
                        <input 
                            type="number" 
                            name="quantity" 
                            id="quantity" 
                            value={quantity} 
                            onChange={(e) => setQuantity(parseInt(e.target.value) || 0)}
                            className="w-16 text-center border rounded-md p-1"
                            min="1"
                        />
                        <button 
                            type="button" 
                            onClick={() => setQuantity(quantity+1)}
                            className="bg-gray-200 px-3 py-1 rounded-md hover:bg-gray-300 transition-colors"
                        >
                            +
                        </button>
                    </div>
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-bold">${(price*quantity).toFixed(2)}</h2>
                        <button 
                            type="button" 
                            onClick={() => addToCart(img, name, quantity, price)}
                            className="bg-yellow-400 text-gray-900 px-4 py-2 rounded-md font-semibold hover:bg-yellow-500 transition-colors disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
                            disabled={quantity === 0}
                        >
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}