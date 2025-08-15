import { Link } from "react-router-dom";

export default function Home() {
    return (
        <div className="min-h-screen bg-gray-100">
            <main>
                <div className="relative h-[500px] bg-gray-900">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1441986300917-64674bd600d8')] bg-cover bg-center opacity-40"></div>
                    <div className="relative z-10 flex flex-col items-center justify-center h-full text-white px-4">
                        <h1 className="text-5xl font-bold mb-4">Welcome to Odin Shop</h1>
                        <p className="text-xl mb-8">Discover our amazing collection of products</p>
                        <Link 
                            to="/shop" 
                            className="bg-yellow-400 text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition-colors"
                        >
                            Shop Now
                        </Link>
                    </div>
                </div>

                <div className="max-w-6xl mx-auto py-16 px-4">
                    <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us?</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="text-center p-6 bg-white rounded-lg shadow-md">
                            <div className="text-4xl mb-4">🚚</div>
                            <h3 className="text-xl font-semibold mb-2">Free Shipping</h3>
                            <p className="text-gray-600">On orders over $50</p>
                        </div>
                        <div className="text-center p-6 bg-white rounded-lg shadow-md">
                            <div className="text-4xl mb-4">⭐</div>
                            <h3 className="text-xl font-semibold mb-2">Quality Products</h3>
                            <p className="text-gray-600">Handpicked items just for you</p>
                        </div>
                        <div className="text-center p-6 bg-white rounded-lg shadow-md">
                            <div className="text-4xl mb-4">🔒</div>
                            <h3 className="text-xl font-semibold mb-2">Secure Payments</h3>
                            <p className="text-gray-600">100% secure transactions</p>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}