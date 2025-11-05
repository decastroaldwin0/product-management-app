import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Product from "./Components/product";
import ProductDetails from "./Components/ProductDetails";


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Product />} />
        <Route path="/details/:id" element={<ProductDetails />} />
      </Routes>
    </Router>
  );
}

export default App;
