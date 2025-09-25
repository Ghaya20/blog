import React from "react";

const PostList = () => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header & Navbar */}
      <header>
        <nav className="bg-gray-900 text-white">
          <div className="container mx-auto px-4 flex items-center justify-between h-16">
            <a href="#" className="text-xl font-semibold">
              My Blog
            </a>
            <button
              className="lg:hidden focus:outline-none"
              aria-label="Toggle navigation"
              onClick={() => {
                const nav = document.getElementById("navbarNav");
                if (nav) nav.classList.toggle("hidden");
              }}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
            <ul
              id="navbarNav"
              className="hidden lg:flex space-x-6 text-gray-300 text-lg font-medium"
            >
              <li>
                <a
                  href="#"
                  className="text-white border-b-2 border-white pb-1"
                  aria-current="page"
                >
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Posts
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </nav>
      </header>

      {/* Main content */}
      <main className="container mx-auto px-4 mt-6 flex flex-grow gap-8">
        {/* Main Posts Section */}
        <section className="lg:w-2/3">
          <h1 className="text-3xl font-bold mb-6">Latest Posts</h1>

          {/* Post 1 */}
          <article className="mb-6 border rounded shadow flex flex-col md:flex-row">
            <img
              src="https://via.placeholder.com/800x400"
              alt="Post 1"
              className="h-48 md:h-auto md:w-1/3 object-cover rounded-t md:rounded-l md:rounded-t-none"
            />
            <div className="p-4 md:w-2/3 flex flex-col justify-between">
              <div>
                <h2 className="text-xl font-semibold mb-2">Post Title 1</h2>
                <p className="text-gray-700 mb-4">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </p>
              </div>
              <a
                href="#"
                className="self-start bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded"
              >
                Read More
              </a>
            </div>
          </article>

          {/* Post 2 */}
          <article className="mb-6 border rounded shadow flex flex-col md:flex-row">
            <img
              src="https://via.placeholder.com/800x400"
              alt="Post 2"
              className="h-48 md:h-auto md:w-1/3 object-cover rounded-t md:rounded-l md:rounded-t-none"
            />
            <div className="p-4 md:w-2/3 flex flex-col justify-between">
              <div>
                <h2 className="text-xl font-semibold mb-2">Post Title 2</h2>
                <p className="text-gray-700 mb-4">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </p>
              </div>
              <a
                href="#"
                className="self-start bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded"
              >
                Read More
              </a>
            </div>
          </article>
        </section>

        {/* Sidebar */}
        <aside className="lg:w-1/3 space-y-6">
          {/* About Me Card */}
          <div className="border rounded shadow p-4">
            <h3 className="text-lg font-semibold mb-2">About Me</h3>
            <p className="text-gray-700">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </p>
          </div>

          {/* Categories Card */}
          <div className="border rounded shadow p-4">
            <h3 className="text-lg font-semibold mb-3">Categories</h3>
            <ul>
              <li className="mb-2">
                <a href="#" className="text-gray-900 hover:underline">
                  Category 1
                </a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-gray-900 hover:underline">
                  Category 2
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-900 hover:underline">
                  Category 3
                </a>
              </li>
            </ul>
          </div>
        </aside>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white text-center py-3 mt-auto">
        <div className="container mx-auto px-4">
          <p>&copy; 2024 My Blog. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default PostList;
