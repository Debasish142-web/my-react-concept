import axios from "axios";
import React, { useEffect, useState } from "react";
import { MdExplore, MdHome, MdLogout, MdMessage, MdNotifications, MdSettings, MdVideoLibrary } from "react-icons/md";

const Dashboard = () => {
  // !================= PROFILE DATA =================
  const profile_data = [
    {
      app_name: "Instagram",
      profile_img: "https://randomuser.me/api/portraits/men/75.jpg",
      user: "Debasish",
      userId: "@debasish123",
      posts: 50,
      followers: 567,
      following: 638,
    },
  ];

  //! ================= NAV OPTIONS =================
 const nav_option = [
  { name: "Home", icon: <MdHome /> },
  { name: "Explore", icon: <MdExplore /> },
  { name: "Reels", icon: <MdVideoLibrary /> },
  { name: "Message", icon: <MdMessage /> },
  { name: "Notification", icon: <MdNotifications /> },
  { name: "Setting", icon: <MdSettings /> },
  { name: "Logout", icon: <MdLogout /> },
];

  //! ================= STORIES DATA =================
  const[userdata,setUsersdata]=useState([])
      const fdata=async()=>{
          const {data}=await axios.get("https://api.github.com/users")
          setUsersdata(data)
      }
      useEffect(()=>{
          fdata()
      },[])

  // !================= POSTS DATA =================
  const posts = [
    {
      id: 1,
      user: "Jon Clark",
      user_img: "https://randomuser.me/api/portraits/men/45.jpg",
      post_img:
        "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
      likes: 532,
      caption: "Great day in the mountains 🌄",
    },
  ];

  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* !================= LEFT SIDEBAR ================= */}
      <div className="w-[20%] bg-white p-5 hidden md:block">

        {profile_data.map((ele, index) => (
          <div key={index}>

            <h2 className="text-2xl font-bold mb-6">{ele.app_name}</h2>

            <div className="text-center mb-6">
              <img
                src={ele.profile_img}
                alt=""
                className="w-20 h-20 rounded-full mx-auto"
              />
              <h3 className="font-semibold mt-2">{ele.user}</h3>
              <p className="text-gray-500 text-sm">{ele.userId}</p>
            </div>

            <div className="flex justify-around text-center mb-6">
              <div>
                <h3 className="font-semibold">{ele.posts}</h3>
                <p className="text-sm text-gray-500">Posts</p>
              </div>
              |
              <div>
                <h3 className="font-semibold">{ele.followers}</h3>
                <p className="text-sm text-gray-500">Followers</p>
              </div>
              |
              <div>
                <h3 className="font-semibold">{ele.following}</h3>
                <p className="text-sm text-gray-500">Following</p>
              </div>
            </div>
          </div>
        ))}

       <ul className="w-[80%] mt-6 flex flex-col justify-around h-[400px]">
  {nav_option.map((item, index) => (
    <li
      key={index}
      className="flex items-center gap-3 text-gray-700 
                 hover:text-pink-500 cursor-pointer text-lg"
    >
      <span className="text-xl">{item.icon}</span>
      <span>{item.name}</span>
    </li>
  ))}
</ul>
      </div>

      {/*!================= CENTER FEED ================= */}
      <div className="flex-1 p-6 w-[60vw]">

        {/* Stories */}
        <div className="w-full bg-white p-4 rounded-lg flex gap-4 overflow-x-scroll no-scrollbar mb-6">
          {userdata.map((user,id) => (
            <div key={user.id} className="flex flex-col items-center shrink-0 w-20">
              <img
                src={user.avatar_url}
                className="w-16 h-16 rounded-full border-2 border-pink-500"
                alt={user.login}
              />
              <p className="text-sm">{user.login}</p>
            </div>
          ))}
        </div>

        {/* Posts */}
        {posts.map((post) => (
          <div
            key={post.id}
            className="w-full h-[80%] mx-auto bg-white rounded-lg p-3 mb-4"
          >
            <div className="flex items-center gap-3 mb-3">
              <img
                src={post.user_img}
                className="w-10 h-10 rounded-full"
                alt=""
              />
              <h4 className="font-semibold">{post.user}</h4>
            </div>

            <img
              src={post.post_img}
              alt=""
              className="w-full h-[70%] object-cover rounded-lg mb-3"
            />

            <div className="flex gap-4 text-xl">
              ❤️ 💬 ✈️
            </div>

            <p className="font-semibold mt-2">{post.likes} likes</p>
            <p>
              <span className="font-semibold">{post.user}</span>{" "}
              {post.caption}
            </p>
          </div>
        ))}
      </div>

      {/*! ================= RIGHT SIDEBAR ================= */}
      <div className="w-[25%] bg-white p-6 hidden lg:block">

        <button className="w-full bg-pink-500 text-white py-2 rounded-full mb-6">
          + Create Post
        </button>

        <h3 className="font-semibold mb-4">Suggestions</h3>

        {["kateaniston", "john_doe", "emma_watson"].map(
          (user, index) => (
            <div
              key={index}
              className="flex justify-between items-center mb-3"
            >
              <p>{user}</p>
              <button className="text-blue-500 text-sm">
                Follow
              </button>
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default Dashboard;