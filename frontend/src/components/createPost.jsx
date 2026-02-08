import React from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const CreatePost = () => {
  const Navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()

    const formData = new FormData(e.target)

    axios.post("http://localhost:3000/create-post", formData)
    .then((res) => {
      Navigate("/feed")
    })
    .catch((err) => {
      console.log(err)
      alert("error catching post")
    })

  }

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-blue-200 p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6">
        {/* Title */}
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Create New Post
        </h1>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Image */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-600">
              Upload Image
            </label>
            <input
              type="file"
              name="image"
              accept="image/*"
              className="block w-full text-sm text-gray-500
              file:mr-4 file:py-2 file:px-4
              file:rounded-lg file:border-0
              file:text-sm file:font-semibold
              file:bg-blue-100 file:text-blue-700
              hover:file:bg-blue-200"
            />
          </div>

          {/* Caption */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-600">Caption</label>
            <input
              type="text"
              name="caption"
              placeholder="Write a caption..."
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-2
              focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="mt-4 w-full bg-blue-500 text-white py-2 rounded-xl
            font-semibold hover:bg-blue-600 transition duration-200"
          >
            Post
          </button>
        </form>
      </div>
    </section>
  );
};

export default CreatePost;
