import "./App.css";
import {BrowserRouter, Routes, Route} from "react-router-dom"
import Registration from "./component/Registration";
import Login from "./component/Login";
import Dashboard from "./component/Dashboard";
import Product from "./component/Product";

function App() {
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path="/registration" element={<Registration />} />
      <Route path="/login" element={<Login />} />
      <Route path="/home" element={<Dashboard />} />
      <Route path="/product" element={<Product />} />
    </Routes>
    </BrowserRouter>    
    </>
  );
}

export default App;
