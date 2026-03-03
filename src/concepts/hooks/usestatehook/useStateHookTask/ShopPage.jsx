const ShopPage=({itemData})=>{

    return(
        <div className="Shop-section">
            {
                itemData.map((item)=>(
                    <div className="cards" key={item.id}>
                        <div className="header">
                            <div className="img"><img src={item.image} alt="" /></div>
                        </div>
                        <div className="footer">
                            <div className="details">
                                <h3>{item.title}</h3>
                            </div>
                            <div className="buttons"></div>
                        </div>
                    </div>
                ))
            }
        </div>
    )
} 
export default ShopPage