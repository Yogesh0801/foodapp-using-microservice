import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AddRecipe from "./pages/AddRecipe";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import EditRecipe from "./pages/EditRecipe";
import "./App.css";
const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <>
        <Navbar />
        <Home />
      </>
    ),
  },
  {
    path: "/login",
    element: (
      <>
        <Navbar />
        <Login />
      </>
    ),
  },
  {
    path: "/register",
    element: (
      <>
        <Navbar />
        <Register />
      </>
    ),
  },
  {
    path: "/add-recipe",
    element: (
      <>
        <Navbar />
        <ProtectedRoute>
          <AddRecipe />
        </ProtectedRoute>
      </>
    ),
  },
  {
    path: "/edit/:id",
    element: (
      <>
        <Navbar />
        <ProtectedRoute>
          <EditRecipe />
        </ProtectedRoute>
      </>
    ),
  },
]);
function App() {
  return <RouterProvider router={router} />;
}

export default App;
