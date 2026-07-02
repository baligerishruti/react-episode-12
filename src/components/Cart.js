import { useDispatch, useSelector } from "react-redux";
import ItemList from "./ItemList";
import { clearCart } from "../utils/cardSlice";

const Cart = () => {
    const cartItems = useSelector(store => store?.cart?.items);
    
    const dispatch = useDispatch();
    const handleClearCart = () => {
        // Dispatch an action to clear the cart
        dispatch(clearCart());
    }

    return (
        <div className="text-center m-4 p-4">
            <h1 className="text-2xl font-bold">Cart</h1>
            <p>Items in your cart: {cartItems?.length}</p>
            <div className="w-6/12 m-auto">
                <button className="p-2 m-2 bg-black rounded-lg text-white" onClick={handleClearCart}>Clear Cart</button>
                <ItemList items={cartItems} />
            </div>
        </div>
    );
}
export default Cart;