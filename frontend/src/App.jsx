// frontend/src/App.jsx
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import AddDishPage from "./pages/AddDishPage";
import EditDishPage from "./pages/EditDishPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/add" element={<AddDishPage />} />
        <Route path="/edit/:id" element={<EditDishPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
