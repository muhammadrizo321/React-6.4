import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Home from "./pages/Home/Home"
import Mainlayouts from "./layouts/Mainlayouts"
import Cart from "./pages/Cart/Cart"


function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Mainlayouts/>,
      children: [
        {
          index: true,
          element: <Home/>,
        },
        {
          path: "/cart",
          element: <Cart/>
        }
      ]
    }
  ])
  return (
   <RouterProvider router={router}/>
  )
}

export default App
