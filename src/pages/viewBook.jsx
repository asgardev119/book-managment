import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Spinner from "../components/Spinner";
const API_BASE_URL = import.meta.env.VITE_API_URL;

const ViewBook = () => {
  const [loading, setLoading] = useState(true);
  const [book, setBook] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    axios
      .get(`${API_BASE_URL}/${id}`)
      .then((response) => {
        setBook(response.data);
        console.log("Book data----------------:", response);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-200 flex justify-center items-center p-6">
      <div className="w-full max-w-3xl bg-white shadow-xl rounded-2xl p-8 border border-gray-200">
        <h1 className="text-3xl font-semibold text-gray-800 text-center mb-6">
          📚 Book Details
        </h1>

        {loading ? (
          <div className="flex justify-center items-center py-10 ">
            <Spinner />
          </div>
        ) : (
          <div className="space-y-4">
            <h2 className="text-3xl text-center font-bold text-indigo-600">
              {book.title}
            </h2>

            <p className="text-lg text-gray-700">
              <span className="font-semibold">Author:</span> {book.author}
            </p>

            <p className="text-lg text-gray-700">
              <span className="font-semibold">Published Year:</span>{" "}
              {book.publishedYear}
            </p>

            <p className="text-lg text-gray-700">
              <span className="font-semibold">price:</span> {book.price}
            </p>

            {/* <p className="text-sm text-gray-700 leading-relaxed">
              <span className="text-sm">created:</span>{" "}
              { new Date(book.createdAt).toLocaleString()}
            </p> */}

            {/* Divider Line */}
            <div className="my-6 border-t border-gray-300"></div>

            <button className="mt-4 px-6 py-3 bg-indigo-600 text-white text-lg font-medium rounded-xl shadow hover:bg-indigo-700 transition-all duration-300 w-full">
              Read This Book
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ViewBook;
