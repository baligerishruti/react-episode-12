import { useEffect, useState } from "react";

export const useRestaurantMenu = (restaurantId) => {
    const [restaurantInfo, setRestaurantInfo] = useState(null);

    useEffect(() => {
        if (!restaurantId) return;

        let isMounted = true;

        const fetchRestaurantMenu = async () => {
            try {
                const url = `https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=12.9219&lng=77.634071&restaurantId=${restaurantId}`;
                const response = await fetch(url);

                if (!response.ok) {
                    throw new Error(`Request failed with status ${response.status}`);
                }

                const json = await response.json();

                if (isMounted) {
                    setRestaurantInfo(json);
                }
            } catch (error) {
                console.log('Failed to fetch restaurant menu (CORS or network issue):', error);
            }
        };

        fetchRestaurantMenu();

        return () => {
            isMounted = false;
        };
    }, [restaurantId]);

    return restaurantInfo;
}