import React from "react"
import { MdDelete } from "react-icons/md"

const Table01 = ({ userData = [], deleteUser }) => {

  if (userData.length === 0) {
    return <h3>No products found</h3>
  }

  return (
    <div className="Home-section">
      {userData.map((item) => (
        <div className="Cards" key={item.id}>

          <div className="card-header">
            <img
              src={item.image}
              alt={item.title}
              width="80"
            />
          </div>

          <div className="card-footer">
            <h3>{item.title}</h3>
            <p>Category: {item.category}</p>
            <p>Price: ₹{item.price}</p>

            <div className="buttons">
              <MdDelete
                size={22}
                color="red"
                style={{ cursor: "pointer" }}
                onClick={() => deleteUser(item.id)}
              />
            </div>
          </div>

        </div>
      ))}
    </div>
  )
}

export default Table01