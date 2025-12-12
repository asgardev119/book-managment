import React, { useEffect } from "react";
import axios from "axios";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Spinner from "../components/Spinner";
const API_BASE_URL = import.meta.env.VITE_API_URL;
export const EditBook = () => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [publishedYear, setPublishedYear] = useState("");
  const [price, setPrice] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    // setLoading(true);
    axios
      .get(`${API_BASE_URL}/${id}`)
      .then((res) => {
        setTitle(res.data.title);
        setAuthor(res.data.author);
        setPublishedYear(res.data.publishedYear);
        setPrice(res.data.price);
        setLoading(false);
      })
      .catch((err) => console.error("Error fetching:", err));
  }, [id]);

  const handleEdit = (e) => {
    e.preventDefault();
    setLoading(true);

    const newBook = { title, author, publishedYear, price };

    axios
      .put(`${API_BASE_URL}/edit/${id}`, newBook)
      .then((res) => {
        console.log("Book updated:", res.data);
        setLoading(false);
        navigate("/");
      })
      .catch((err) => console.error("Error updating:", err));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-200 flex justify-center items-center p-6">
      <div className="w-full max-w-xl bg-white shadow-lg rounded-2xl p-8 border border-gray-200">
        <h1 className="text-3xl font-bold text-gray-800 text-center mb-6">
          ✍️ Enter Book Details
        </h1>
        {loading ? (
          <div className="flex justify-center items-center py-10 ">
            <Spinner />
          </div>
        ) : (
          <form className="space-y-5">
            <input
              type="text"
              placeholder="Book Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
            />

            <input
              type="text"
              placeholder="Author Name"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
            />

            <input
              type="number"
              maxLength={4}
              placeholder="Published Year"
              value={publishedYear}
              onChange={(e) => setPublishedYear(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
            />

            <input
              type="number"
              placeholder="Price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
            />

            <button
              onClick={handleEdit}
              type="submit"
              className=" cursor-pointer w-full mt-4 bg-indigo-600 text-white py-3 text-lg rounded-xl shadow hover:bg-indigo-700 transition-all duration-300"
            >
              ➕ Add Book
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
