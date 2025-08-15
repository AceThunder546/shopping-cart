import { NavLink } from "react-router-dom"

export default function Header() {
    return (
        <>
            <div className="flex justify-between py-2 px-14 bg-neutral-700 text-white">
                <h1 className="font-bold text-2xl">Odin Shop</h1>
                <div className="flex items-center gap-3 text-xl">
                    <NavLink 
                        to="/" 
                        className={({ isActive }) => 
                            isActive ? "text-yellow-400 transition-colors duration-300 underline underline-offset-5" : "hover:text-gray-300 transition-colors duration-300"
                        }
                    >
                        Home
                    </NavLink>
                    <NavLink 
                        to="/shop" 
                        className={({ isActive }) => 
                            isActive ? "text-yellow-400 transition-colors duration-300 underline underline-offset-5" : "hover:text-gray-300 transition-colors duration-300"
                        }
                    >
                        Shop
                    </NavLink>
                    <NavLink 
                        to="/cart" 
                        className={({ isActive }) => 
                            isActive ? "text-yellow-400 transition-colors duration-300 underline underline-offset-5" : "hover:text-gray-300 transition-colors duration-300"
                        }
                    >
                        Cart
                    </NavLink>
                </div>
            </div>
        </>
    )
}