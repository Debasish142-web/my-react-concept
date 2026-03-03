import { MdDelete } from "react-icons/md"

const Card=({userData,deleteUser})=>{
    return (
        <div className="Home-section">
            {
                        userData.map((user,id)=>(
                <div className="Cards" key={id}>
                        <div className="card-header">
                            <div className="img">
                            <img src={user.avatar_url} width="80" />
                            </div>
                        </div>
                        <div className="card-footer">
                            <h3>Name: {user.login}</h3>
                            <p>ID: {user.id}</p>
                            <p>Type: {user.type}</p>
                        <a href={user.html_url} target="_blank">Visit Profile </a> 
                        <div className="buttons">
                            <div><MdDelete size={20} onClick={()=>{deleteUser(user.id)}}/></div>
                        </div>
                        </div>
                    </div>
                    ))
                }
        </div>
    )
}
export default Card