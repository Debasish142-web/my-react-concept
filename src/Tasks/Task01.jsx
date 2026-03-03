import React from 'react'

const Task01 = () => {
    const list=["Dashboard","Forms","Card","Chart","Buttons","Modals","Table","Pages"]
    return( <div className='h-screen w-screen flex items-center justify-center '>
                <div className=' h-[100%] w-[100%] overflow-hidden flex'>

                    <div className='h-[100%] w-[20%] bg-[black]'>
                        <h2 className='text-[white] font-bold text-[25px] pl-[20px] pt-[20px]'>Windmill</h2>
                        {
                            list.map((ele)=>(
                                <p className='text-[#dfdddd] text-[20px] pl-[20px] pt-[15px]'><a href="" className='hover:red'>{ele}</a></p>
                            ))
                        }
                        <button  className='text-[white] rounded-[15px] mt-[150px] ml-[70px] h-[50px] w-[200px] bg-[green]  text-[20px]'>Create account</button>
                        
                    </div>




                    <div className='h-[100%] w-[75%]  bg-[#000000] flex flex-col items-center justify-center gap-6'>

                        <div className='h-[10%] w-[90%]  flex items-center justify-between pl-[17px] pr-[17px] bg-gray-50'>
                             <input
                                type="text"
                                placeholder="Search for projects"
                                className="bg-gray-600 text-sm h-[70%] w-[40%] text-[white] pl-[10px]  outline-none rounded-[10px]"
                                />
                                <div className="flex items-center space-x-4">
                                <span className="cursor-pointer">🔔</span>
                                <span className="cursor-pointer">🔗</span>
                                <div className="w-8 h-8 bg-gray-700 rounded-full"></div>
                     </div>
                        </div>
                        <h3 className='text-[white] font-bold mr-[800px] text-[20px] mt-[-17px] mb-[-17px]'>Dashboard</h3>
                        <div className="bg--600 text-white p-4 rounded-lg flex justify-between items-center  w-[90%] bg-blue-600 ">
                            <p>⭐ Star this project on GitHub👍</p>
                            <button className="bg-white text-blue-600 px-4 py-1 rounded-md text-sm">
                            View more
                            </button>
                        </div>

                        <div className='h-[20%] w-[90%] rounded-[15px] flex items-center justify-evenly gap-5'>
                            <div className='h-[80%] w-[23%] bg-[#5a5a5a] rounded-[10px] flex items-center'>
                                <div className='h-[40px] w-[40px] bg-[orange] rounded-[50%] ml-[6px] '></div>
                                <span>
                                    <p className='pl-[8px] text-center'>Total Credits</p>
                                    <h4 className='text-[white] bold font-bold text-center text-[20px]' >6389</h4>
                                </span>
                            </div>
                            <div className='h-[80%] w-[23%] bg-[#5a5a5a] rounded-[10px] flex items-center'>
                                <div className='h-[40px] w-[40px] bg-[green] rounded-[50%] ml-[6px]'></div>
                                <span>
                                    <p className='pl-[8px] text-center'> Account balance</p>
                                    <h4 className='text-[white] bold font-bold text-center text-[20px]' >$ 46,760.89</h4>
                                </span>
                            </div>
                            <div className='h-[80%] w-[23%] bg-[#5a5a5a] rounded-[10px] flex items-center'>
                                <div className='h-[40px] w-[40px] bg-[blue] rounded-[50%] ml-[6px] '></div>
                                <span>
                                    <p className='pl-[8px] text-center'>New Sales</p>
                                    <h4 className='text-[white] bold font-bold text-center text-[20px]' >378</h4>
                                </span>
                            </div>
                            <div className='h-[80%] w-[23%] bg-[#5a5a5a] rounded-[10px] flex items-center'>
                                <div className='h-[40px] w-[40px] bg-[#09a9a3] rounded-[50%] ml-[6px] '></div>
                                <span>
                                    <p className='pl-[8px] text-center'>Pending Contacts</p>
                                    <h4 className='text-[white] bold font-bold text-center text-[20px]' >36 </h4>
                                </span>
                            </div>
                        </div>


                        {/* TABLE DIVS  */}
                        <div className='h-[45%] w-[90%] rounded-[15px] bg-[#5a5a5a] overflow-hidden'>
                                <table className="w-full text-sm">
                                <thead className="bg-gray-700 text-gray-300">
                                    <tr>
                                    <th className="text-left px-6 py-3">Client</th>
                                    <th className="text-left px-6 py-3">Amount</th>
                                    <th className="text-left px-6 py-3">Status</th>
                                    <th className="text-left px-6 py-3">Date</th>
                                    </tr>
                                </thead>
                               <tbody className="text-gray-800 text-white">
                                    <tr className="border-b">
                                        <td className="px-6 py-3">Hans Burger</td>
                                        <td className="px-6 py-3">$863.45</td>
                                        <td className="px-6 py-3  font-semibold ">
                                            <button className='p-1 bg-[green] text-white text-[12px] rounded-[20px]'>Approved</button>
                                        </td>
                                        <td className="px-6 py-3">Jun 24, 2023</td>
                                    </tr>

                                    <tr className="border-b">
                                        <td className="px-6 py-3">Joan Angela</td>
                                        <td className="px-6 py-3">$369.95</td>
                                        <td className="px-6 py-3  font-semibold">
                                            <button className='p-1 bg-[orange] text-white text-[12px] rounded-[20px]'>Approved</button>
                                        </td>
                                        <td className="px-6 py-3">Jun 20, 2023</td>
                                    </tr>

                                    <tr className="border-b">
                                        <td className="px-6 py-3">Sarah Curry</td>
                                        <td className="px-6 py-3">$86.00</td>
                                        <td className="px-6 py-3 text-red-600 font-semibold">
                                            <button className='p-1 bg-[red] text-white text-[12px] rounded-[20px]'>Approved</button>
                                        </td>
                                        <td className="px-6 py-3">Jun 18, 2023</td>
                                    </tr>

                                    <tr className="border-b">
                                        <td className="px-6 py-3">Billie Jansen</td>
                                        <td className="px-6 py-3">$126.45</td>
                                        <td className="px-6 py-3 text-green-600 font-semibold">
                                            <button className='p-1 bg-[green] text-white text-[12px] rounded-[20px]'>Approved</button>
                                        </td>
                                        <td className="px-6 py-3">Jun 12, 2023</td>
                                    </tr>

                                     <tr >
                                        <td className="px-6 py-3">wezard Washinton</td>
                                        <td className="px-6 py-3">$863.45</td>
                                        <td className="px-6 py-3 text-green-600 font-semibold">
                                            <button className='p-1 bg-[grey] text-white text-[12px] rounded-[20px]'>Approved</button>
                                        </td>
                                        <td className="px-6 py-3">Jan 19, 2025</td>
                                    </tr>
                                    </tbody>
                                </table>
                        </div>


                    </div>

                </div>
        </div>
    )
}

export default Task01