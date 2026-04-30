import { BrowserRouter, Route, Routes } from "react-router-dom";
import Product from "./pages/Product";
import Cart from "./pages/Cart";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Product />} path="/product" />
        <Route element={<Cart />} path="/cart" />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
