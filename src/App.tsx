
import Demo from "./Demo";
import CounterA from "./CounterA";
import CounterB from "./CounterB";
import Home from "./Home";
import Products from "./Products";

// Router imports
import { BrowserRouter, Routes, Route, Link } from "react-router";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      
      {/* ================= USE EFFECT DEMO ================= */}
      
      {/* <Demo /> */}

      
      {/* ================= CUSTOM HOOK DEMO ================= */}
     
      
      {/* <>
        <h1>Custom Hook Demo</h1>
        <CounterA />
        <CounterB />
      </> */}
     


      {/* ================= REACT ROUTER DEMO ================= */}
      {/* Covers: Link, useNavigate, Nested Routes */}

      <BrowserRouter>

        {/* --- Link: click to change URL without page reload --- */}
        <nav style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <a href="/about">About (using anchor tag)</a>
          <Link to="/products">Products</Link>
        </nav>

        <Routes> 
          {/* Basic route */}
           <Route path="/" element={<h1>Home Page</h1>} />
          <Route path="/about" element={<h1>About Page</h1>} />

          {/* --- useNavigate: replace the simple Home route above with <Home /> --- */}
          <Route path="/" element={<Home />} />

          {/* --- Nested Routes: /products renders Products which has an <Outlet /> --- */}
          <Route path="/products" element={<Products />}>
            <Route path="electronics" element={<h2>Electronics</h2>} />
            <Route path="books" element={<h2>Books</h2>} />
          </Route>

        </Routes>
      </BrowserRouter>


    </div>
  );
}

export default App;