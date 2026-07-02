import ItemList from "./ItemList";

const RestaurantCategory = ({data, showItems, setShowIndex, dummy}) => {
    const handleClick = () => {
        setShowIndex();
    }
    return <div>
        {/*Header */}
        Restaurant Category
        <div className="m-auto w-6/12 bg-gray-50 shadow-lg p-4">
            <div className="flex justify-between cursor-pointer"
                onClick={handleClick}>
                <span>{data?.title}
                    ({data?.itemCards.length})
                </span>
            </div>
        {/* Accordion Body */}
            {showItems && <ItemList items={data?.itemCards} dummy={dummy}/>}
        </div>
    </div>
}

export default RestaurantCategory;