import React from 'react'
import Home from './pages/Home'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Project from './pages/Project'
import Contact from './pages/Contact'
import Mainpage from './component/Mainpage'
import About from './pages/About'
import Login from './pages/Login'
import PrivateRouting from './privaterouting/PrivateRouting'
import Dashboard from './pages/Dashboard'

const RouterLayout = () => {
    const routes=createBrowserRouter(
        [
            {
                path:"/",
                element:<Mainpage/>,
                children:[
                    {
                        path:"/home",
                        element:<Home/>
                    },
                    {
                        path:"/about",
                        element:<About/>
                    },
                    {
                        path:"/project",
                        element:<Project/>
                    },
                    {
                        path:"/contact",
                        element:<Contact/>
                    },
                    {
                        path:"/login",
                        element:<Login/>
                    },
                    {
                        path:"/dashboard",
                        element:<PrivateRouting>
                            <Dashboard/>
                                </PrivateRouting>
                    }
                ]
            }
        ]
    )
  return <RouterProvider router={routes}/>
}

export default RouterLayout