import { useEffect, useState } from "react";
import Spinner from "../components/Spinner";
import { FaBeer, FaEye, FaPencilAlt, FaTrash } from "react-icons/fa";
import { Link } from "react-router-dom";
import axios from "axios";
import DeleteBook from "./deleteBook";

const API_BASE_URL = import.meta.env.VITE_API_URL;

export default function BooksPage() {
  
  const [loading, setLoading] = useState(true);
  const [books, setBooks] = useState([]);
  const [deleteSuccess, setDeleteSuccess] = useState(false);

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      axios.get(`${API_BASE_URL}`).then((response) => {
        setBooks(response.data.books);
        setLoading(false);
        // console.log("data------------>",response.data);
      });
    }, 500);
  }, []);

  const handleDelete = async (id) => {
    try {
      const response = await axios.delete(`${API_BASE_URL}/delete/${id}`);
      console.log("Book deleted:", response.data);

      setBooks((prev) => prev.filter((book) => book._id !== id));

      setDeleteSuccess(true);

      setTimeout(() => setDeleteSuccess(false), 2000);
    } catch (error) {
      console.error("Delete error:", error);
    }
    // console.log("id------------", id);
  };

  return (
    <div className="min-h-screen px-6 py-10 bg-blue-100">
      {/* // Delete Success Modal */}
      {deleteSuccess && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50">
          <DeleteBook />
        </div>
      )}
      <h1 className=" text-4xl font-extrabold text-center text-transparent bg-clip-text bg-gradient-to-r from-purple-700 to-indigo-700 drop-shadow-md mb-10">
        📚 Premium Library – “Books That Build a Better You”
      </h1>
      <Link
        to={"/book/add-book"}
        className="font-bold bg-blue-300 text-center justify-center p-5 flex border-2-black-800 rounded-2xl m-auto hover:bg-blue-400"
      >
        add new book{" "}
      </Link>
      {loading && <Spinner />}
      {!loading && (
        <div className="w-full flex flex-wrap justify-center items-start gap-[10px] m-auto p-4">
          {books.map((book, i) => (
            <div
              key={i}
              className="cursor-pointer w-50 p-6 bg-white/70 shadow-xl rounded-2xl backdrop-blur-lg  border border-white/30
              hover:shadow-2xl hover:scale-[1.03] transition-all duration-300 "
            >
              <h2 className="text-2xl font-bold text-gray-800 drop-shadow-sm">
                {book.title.length > 15
                  ? book.title.substring(0, 15) + "..."
                  : book.title}
              </h2>
              <p className="text-gray-500 font-medium mt-4">{book.author}</p>
              <p className="text-gray-500 text-grey-700 text-bold text-sm ">
                price: {book.price}
              </p>
              <p className="text-gray-500 text-grey-700 text-bold text-sm ">
                year: {book.publishedYear}
              </p>

              {/* Options */}
              <div className="flex justify-around items-center mt-6 pt-4 border-t border-gray-200">
                <Link
                  to={`/book/edit/${book._id}`}
                  className="flex items-center gap-1 text-purple-600 hover:text-purple-800 font-semibold transition"
                >
                  <FaPencilAlt />
                </Link>

                <button
                  onClick={() => handleDelete(book._id)}
                  className=" cursor-pointer flex items-center gap-1 text-red-600 hover:text-red-800 font-semibold transition"
                >
                  <FaTrash />
                </button>

                <Link
                  to={`/book/view/${book._id}`}
                  className="flex items-center gap-1 text-blue-600 hover:text-blue-800 font-semibold transition"
                >
                  <FaEye />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
