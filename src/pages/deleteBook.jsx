import React from "react";
import { FaCheckCircle, FaTrash } from "react-icons/fa";

const DeleteBook = () => {
  return (
    <div className="fixed inset-0 bg-black/60 flex justify-center items-center p-4 z-50">
      <div className="bg-white w-full max-w-sm rounded-2xl shadow-xl p-6 animate-popup">
        <div className="flex flex-col items-center text-center space-y-3">
          <FaCheckCircle className="text-green-600" size={60} />

          <h1 className="text-2xl font-semibold text-gray-800">
            Book Deleted Successfully!
          </h1>

          <p className="text-gray-600 text-sm">
            The book has been removed from your collection.
          </p>
        </div>
      </div>
    </div>
  );
};

export default DeleteBook;
