import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/Home.jsx";
import ProductDetail from "./module/ProductDetail.jsx";
import Like from "./storeContext/Like.jsx";
import Bascet from "./storeContext/Bascet.jsx";
import Signup from "./storeContext/Signup.jsx";
import CategoryPage from "./module/CategoryPage.jsx";
import AllProducts from "./module/AllProducts.jsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
const queryClient = new QueryClient()



const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "product/:id",
        element: <ProductDetail />,
      },
      {
        path: "Like",
        element: <Like />,
      },
      {
        path: "Bascet",
        element: <Bascet />,
      },

      {
        path: "/category/:category_name",
        element: <CategoryPage />,
      },
      {
        path: "/product",
        element: <AllProducts />,
      },
    ],
  },
  {
    path: "Signup",
    element: <Signup />,
  }
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} >
        <App />
      </RouterProvider>
    </QueryClientProvider>
  </StrictMode>
);
