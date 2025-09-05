import { createBrowserRouter } from "react-router";
import Login from "../Authentication/Login/Login";
import Register from "../Authentication/Register/Register";
import BookDetails from "../components/Categories/BookDetails";
import Categoriesbooks from "../components/Categories/Categoriesbooks";
import Drama from "../components/Categories/Drama";
import History from "../components/Categories/History";
import Novel from "../components/Categories/Novel";
import SciFi from "../components/Categories/SciFi";
import Contact from "../components/Contact/Contact";
import Errorpage from "../components/Error/Errorpage";
import Home from "../components/Home/Home";
import Root from "../components/Root/Root";
import AboutUs from "../Pages/AboutUs/AboutUs";
import AddBooks from "../Pages/AddBooks/AddBooks";
import AllBooks from "../Pages/AllBooks/AllBooks";
import BorrowBooks from "../Pages/BorrowBooks/BorrowBooks";
import AdminRoute from "../Pages/Dashboard/AdminRoute/AdminRoute";
import Allbooks from "../Pages/Dashboard/AllBooks/AllBooks";
import AllUser from "../Pages/Dashboard/AllUser/AllUser";
import Dashboard from "../Pages/Dashboard/Dashboard";
import MyProfile from "../Pages/Dashboard/MyProfile/MyProfile";
import Dashboardhome from "../Pages/DashboardHome/Dashboardhome";
import MyPostedBook from "../Pages/MyPostedBook/MyPostedBook";
import PrivateRoute from "../Pages/PrivateRoute/PrivateRoute";
import UpdateData from "../Pages/UpdateData/UpdateData";
import BorrowStatistics from "../Pages/DashboardHome/BorrowStatistics/BorrowStatistics";
import LibraryDashboardStats from "../Pages/DashboardHome/LibraryDashboardStats/LibraryDashboardStats";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <Errorpage></Errorpage>,
    children: [
      {
        index: true,
        Component: Home,
        loader: () => fetch("http://localhost:3000/allbooks"),
      },
      {
        path: "/categoriesbooks",
        Component: Categoriesbooks,
        loader: () => fetch(`http://localhost:3000/allbooks`),
      },
      {
        path: "/drama",
        Component: Drama,
        loader: () => fetch("http://localhost:3000/allbooks"),
      },
      {
        path: "/history",
        Component: History,
        loader: () => fetch("http://localhost:3000/allbooks"),
      },
      {
        path: "/novel",
        Component: Novel,
        loader: () => fetch("http://localhost:3000/allbooks"),
      },

      {
        path: "/scifi",
        Component: SciFi,
        loader: () => fetch("http://localhost:3000/allbooks"),
      },
      {
        path: "/contact",
        Component: Contact,
      },
      {
        path: "/about",
        Component: AboutUs,
      },
      {
        path: "/details/:id",
        Component: BookDetails,
        loader: ({ params }) =>
          fetch(`http://localhost:3000/allbooks/${params.id}`),
      },
      {
        path: "/allbooks",
        element: <AllBooks></AllBooks>,
        loader: () => fetch("http://localhost:3000/allbooks"),
      },
      {
        path: "/updatedata/:id",
        element: (
          <PrivateRoute>
            <UpdateData></UpdateData>
          </PrivateRoute>
        ),
        loader: ({ params }) =>
          fetch(`http://localhost:3000/allbooks/${params.id}`),
      },
      {
        path: "/borrowbooks",
        element: (
          <PrivateRoute>
            <BorrowBooks></BorrowBooks>
          </PrivateRoute>
        ),
      },

      {
        path: "/register",
        Component: Register,
      },
     
      {
        path: "/login",
        Component: Login,
      },
      {
        path: "/addbooks",
        element: (
          <PrivateRoute>
            <AddBooks></AddBooks>
          </PrivateRoute>
        ),
      },
      {
        path: "/mybooks",
        element: (
          <PrivateRoute>
            <MyPostedBook></MyPostedBook>
          </PrivateRoute>
        ),
      },
    ],
  },
  {
    path: "dashboard",
    element: (
      <PrivateRoute>
        <Dashboard></Dashboard>
      </PrivateRoute>
    ),
    children: [
      { index: true, Component: Dashboardhome },
      {
        path: "profile",
        element: (
          <AdminRoute>
            <MyProfile></MyProfile>
          </AdminRoute>
        ),
      },
      
      {
        path: "alluser",
        element: (
          <AdminRoute>
            <AllUser></AllUser>
          </AdminRoute>
        ),
      },
      {
        path:'borrow',
        element:
          <BorrowStatistics></BorrowStatistics>
      },
      {
        path:'statistics',
        element:<LibraryDashboardStats></LibraryDashboardStats>
      },
      
      {
        path: "allbooks",
        element: (
          <AdminRoute>
            <Allbooks></Allbooks>
          </AdminRoute>
        ),
      },
    ],
  },
]);
