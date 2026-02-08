import React, { useEffect, useState } from "react";
import axios from "axios"

const Feed = () => {
  const [posts, setPosts] = useState([
    
  ]);

  useEffect(() => {
    axios.get("http://localhost:3000/posts")
    .then((res) => {
        setPosts(res.data.posts) 
    })
  },[])

  return (
    <section className="min-h-screen bg-gray-100 py-6 px-4 flex justify-center">
      <div className="w-full max-w-md flex flex-col gap-6">
        {posts.length > 0 ? (
          posts.map((post) => (
            <div
              key={post._id}
              className="bg-white rounded-2xl shadow-md overflow-hidden"
            >
              {/* Image */}
              <img
                src={post.image}
                alt={post.caption}
                className="w-full h-80 object-cover"
              />

              {/* Content */}
              <div className="p-4">
                <p className="text-gray-800 text-sm">{post.caption}</p>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center text-gray-500 mt-10">
            <h1 className="text-xl font-semibold">No posts available</h1>
          </div>
        )}
      </div>
    </section>
  );
};

export default Feed;
