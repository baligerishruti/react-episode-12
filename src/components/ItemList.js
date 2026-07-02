import { useDispatch } from "react-redux";
import { addItem } from "../utils/cardSlice";

const ItemList = ({items, dummy}) => {
    const dispatch = useDispatch();

    const hanldeAddItem = (item) => {
        console.log("Add Item", item);
        dispatch(addItem('Pizza'));
    };
    
    return (
        <div className="flex flex-wrap gap-2">
            {items.map((item) => (
                <div key={item.id} className="border p-2">
                    <h3>{item.name}</h3>
                    <p>${item.price / 100}</p>
                    <button onClick={() => hanldeAddItem(item)}>Add to Cart</button>
                </div>
            ))}
        </div>
    )
}

export default ItemList