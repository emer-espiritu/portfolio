import { createBrowserRouter, RouterProvider } from "react-router-dom";
import LayoutHome from "./routes/layout";
import HomePage from "./routes/home";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <LayoutHome />,
      children: [
        {
          index: true,
          element: <HomePage />,
        },
      ],
    },
  ]);
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
