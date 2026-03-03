const Card=()=>{
    //javascript
    let obj={
        username:"Debasish",
        bio:"front-end developer",
        age:"22",
        gender:"Male",
        imageurl:"./images/My photo01.jpg",
        phone:"993882001",
        Email:"parida@1023",
        eduaction:{
            state:"odisha",
            city:"Bhubaneswar"
        }
    }
    const{username,bio,age,gender,imageurl,phone,Email,education}=obj;
    return(
        <div className="container">
            <div className="card">
            <div className="profile"><img src={imageurl} alt="" /></div>
            <div className="Profile_details">
                <div className="profile_details01">
                    <h2 className="Username">{username}</h2>
                        <i class="fa-solid fa-mars">{gender}</i>
                        <i class="fa-solid fa-user">{age}</i>
                </div>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Neque, est.</p>
                <div className="options">
                    <i class="fa-solid fa-phone">{phone}</i>
                    <i class="fa-solid fa-envelope">{Email}</i>
                    <i class="fa-solid fa-school">{education}</i>
                </div>
            </div>
            </div>
            <div className="card">
            <div className="profile02"><img src={imageurl} alt="" /></div>
            <div className="Profile_details">
                <div className="profile_details01">
                    <h2 className="Username">{username}</h2>
                        <i class="fa-solid fa-mars">{gender}</i>
                        <i class="fa-solid fa-user">{age}</i>
                </div>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Neque, est.</p>
                <div className="options">
                    <i class="fa-solid fa-phone">{phone}</i>
                    <i class="fa-solid fa-envelope">{Email}</i>
                    <i class="fa-solid fa-school">{education}</i>
                </div>
            </div>
            </div>
        </div>
    )
}
export default Card