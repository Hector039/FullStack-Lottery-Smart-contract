import "antd/dist/reset.css";
import { Home } from "./components/Home.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Balances from "./components/Balances.jsx";

const router = createBrowserRouter([
	{
		path: "/",
		element: <Home />,
	},
	{
		path: "/balances",
		element: <Balances />,
	},
]);

function App() {
	return <RouterProvider router={router} />;
}

export default App;
