import { useLocation, useParams } from "react-router-dom";
import Shimmer from "./Shimmer";
import { useRestaurantMenu } from "../utils/useRestaurantMenu";
import RestaurantCategory from "./RestaurantCategory";
import { useState } from "react";

const RestraurantMenu = () => {
    const { id } = useParams();
    const location = useLocation();
    const restaurantFromState = location.state?.restaurant;
    const restaurantInfo = useRestaurantMenu(id || restaurantFromState?.id);

    const {showIndex, setShowIndex} = useState(0);

    const restaurantDetails = restaurantInfo?.data?.cards[0]?.card?.card?.info || {};
    const { name, cuisines, avgRating, costForTwoMessage } = restaurantDetails;
    const menuItems = restaurantInfo?.data?.cards[2]?.groupedCard?.cardGroupMap?.REGULAR?.cards?.flatMap(card => card?.card?.card?.itemCards || []) || [];

    const isLoading = restaurantInfo === null && !restaurantFromState;
    console.log('restaurantInfo:', restaurantFromState || restaurantDetails);
    return isLoading ? <Shimmer /> : (
        <div className="p-4 text-center">
            <h1 className="font-bold">{restaurantFromState?.name || name || 'Name Of Restaurant'}</h1>
            <p>{restaurantFromState?.cuisines?.join(', ') || cuisines?.join(', ') || 'Cuisines'}</p>
            <p>Rating: {restaurantFromState?.avgRating || avgRating || 'N/A'}</p>
            <p>{restaurantFromState?.costForTwoMessage || costForTwoMessage}</p>
            <h1>Menu</h1>
            

            <ul>
                {menuItems.length === 0 ? (
                    <div>
                        <li>No menu items available.</li>
                    </div>
                ) : (
                    menuItems.map((menuItem, index) => (
                        <li key={index}>{menuItem.card?.card?.item?.name || 'Item Name'} : {menuItem.card?.card?.item?.price ? `₹${(menuItem.card?.card?.item?.price / 100).toFixed(2)}` : 'Price not available'}</li>
                    ))
                )}
            </ul>

            {menuItems?.map((item, index) => {
                // controlled component
                <RestaurantCategory key={item?.card?.card?.title}
                    data={item?.card?.card}
                    showItems={index === showIndex ? true : false}
                    setShowIndex={() => setShowIndex(index)}
                    />
            })}

        </div>
    );
}

export default RestraurantMenu;