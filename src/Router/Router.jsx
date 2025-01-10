import { createBrowserRouter } from "react-router-dom";
import Root from "../Root/Root";
import Home from "../Components/Home";
import Login from "../Pages/Login";
import SignUp from "../Pages/signUp";
import Services from "../Pages/Services";
import AddServices from "../Pages/AddServices";
import MyReviews from "../Pages/MyReviews";
import PrivateRoute from "./PrivateRoute";
import ServiceDetails from "../Pages/ServiceDetails";
import MyServices from "../Pages/MyServices";
import ErrorPage from "../Pages/ErrorPage";
import ContactUs from "../Pages/ContactUs";



export const Router = createBrowserRouter([
    {
      path: "/",
      element: <Root></Root>,
      errorElement:<ErrorPage></ErrorPage>,
      children:[
        {
          path:'/',
          element:<Home></Home>
        },
        {
          path:'/login',
          element:<Login></Login>
        },
        {
          path:'/register',
          element:<SignUp></SignUp>
        },
        {
          path:'services',
          element:<Services></Services>
        },
        {
          path:'/add-service',
          element:<PrivateRoute><AddServices></AddServices></PrivateRoute>
        },
        {
          path:'/my-reviews',
          element:<PrivateRoute><MyReviews></MyReviews></PrivateRoute>
        },
        {
          path:'/service-details/:id',
          element:<PrivateRoute><ServiceDetails></ServiceDetails></PrivateRoute>,
          loader:({params})=>fetch(`${import.meta.env.VITE_url}/services/${params.id}`)
        },
        {
          path:'/my-services',
          element:<PrivateRoute><MyServices></MyServices></PrivateRoute>,
        // loader:({params})=>fetch(`${import.meta.env.VITE_url}/services/${params.email}`)
        },
        {
          path:'/contact',
          element:<ContactUs></ContactUs>
        }
      ]
    },
  ]);