import { createBrowserRouter } from "react-router";
import Login from "../Authentication/Login/Login";
import Register from "../Authentication/Register/Register";
import BookDetails from "../components/Categories/BookDetails";
import Categoriesbooks from "../components/Categories/Categoriesbooks";
import Drama from "../components/Categories/Drama";
import History from "../components/Categories/History";
import Novel from "../components/Categories/Novel";
import SciFi from "../components/Categories/SciFi";
import Errorpage from "../components/Error/Errorpage";
import Home from "../components/Home/Home";
import Root from "../components/Root/Root";
import AddBooks from "../Pages/AddBooks/AddBooks";
import AllBooks from "../Pages/AllBooks/AllBooks";
import BorrowBooks from "../Pages/BorrowBooks/BorrowBooks";
import PrivateRoute from "../Pages/PrivateRoute/PrivateRoute";
import UpdateData from "../Pages/UpdateData/UpdateData";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <Errorpage></Errorpage>,
    children: [
      {
        index: true,
        Component: Home,
        loader:()=>fetch('https://library-management-system-server-blush.vercel.app/allbooks')
      },
      {
        path: "/categoriesbooks",
        Component: Categoriesbooks,
        loader: () =>
          fetch(
            `https://library-management-system-server-blush.vercel.app/allbooks`
          ),
      },
      {
        path: "/drama",
        Component: Drama,
        loader: () =>
          fetch(
            "https://library-management-system-server-blush.vercel.app/allbooks"
          ),
      },
      {
        path: "/history",
        Component: History,
        loader: () =>
          fetch(
            "https://library-management-system-server-blush.vercel.app/allbooks"
          ),
      },
      {
        path: "/novel",
        Component: Novel,
        loader: () =>
          fetch(
            "https://library-management-system-server-blush.vercel.app/allbooks"
          ),
      },
      
      {
        path: "/scifi",
        Component: SciFi,
        loader: () =>
          fetch(
            "https://library-management-system-server-blush.vercel.app/allbooks"
          ),
      },
      {
        path: "/details/:id",
        Component: BookDetails,
        loader: ({ params }) =>
          fetch(
            `https://library-management-system-server-blush.vercel.app/allbooks/${params.id}`
          ),
      },
      {
        path: "/allbooks",
        element: (
          <PrivateRoute>
            <AllBooks></AllBooks>
          </PrivateRoute>
        ),
        loader: () =>
          fetch(
            "https://library-management-system-server-blush.vercel.app/allbooks"
          ),
      },
      {
        path: "/updatedata/:id",
        element: (
          <PrivateRoute>
            <UpdateData></UpdateData>
          </PrivateRoute>
        ),
        loader: ({ params }) =>
          fetch(
            `https://library-management-system-server-blush.vercel.app/allbooks/${params.id}`
          ),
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
    ],
  },
]);
