const Card=(props)=>{
    const {name,age,specialization,team,jerseyNo,profileImg,matches,runs,wickets}=props.data
    return(
          <div className="card">
            <div className="card-header" style={(specialization==="Batsman")?{background:"greenyellow"}:(specialization==="Bowler")?{background:"gold"}:{background:"tomato"}}>
                <div className="card-header01">
                    <h2>{specialization}</h2> <hr />
                    <h2>{jerseyNo}</h2>
                </div>
                <div className="img">
                    <img src={profileImg} alt="" />
                </div>
            </div>
            <div className="card-body">
                <div className="Intro">
                    <h2><i class="fa-solid fa-user"></i>{name}</h2>
                    <h2>Age:{age}</h2>
                </div>
                <h3>Matches:{matches}</h3>
                <h3>Runs:{runs}</h3>
                <h3>Wickets:{wickets}</h3>
            </div>
          </div>
    )
}
export default Card