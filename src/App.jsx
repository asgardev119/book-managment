import React from "react";
import Home from "./pages/home";
import { Routes, Route } from "react-router-dom";
import AddBook from "./pages/addBook";
import { EditBook } from "./pages/editBook";
import DeleteBook from "./pages/deleteBook";
import ViewBook from "./pages/viewBook";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/book" element={<Home />} />
        <Route path="/book/view/:id" element={<ViewBook />} />
        <Route path="/book/add-book" element={<AddBook />} />
        <Route path="/book/edit/:id" element={<EditBook />} />
        <Route path="/book/delete/:id" element={<DeleteBook />} />
        <Route path="*" element={<Home />} />
        <Route path="/*" element={<Home />} />
      </Routes>
    </>
  );
}

export default App;
