
import React from 'react'

export default function Home() {
  return (
    <div><div className="min-h-screen bg-gray-50 flex flex-col">
            <header className="flex flex-col md:flex-row items-center justify-between px-6 md:px-16 py-16 bg-white shadow-md">
        <div className="max-w-xl">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-4">
            Dive Into the World of Books
          </h1>
          <p className="text-lg text-gray-600 mb-6">
            Discover, read, and enjoy thousands of books at your fingertips. Your next favorite story is waiting for you.
          </p>
         
        </div>
        <img
          src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f"
          alt="Books"
          className="w-full md:w-1/2 mt-8 md:mt-0 rounded-xl shadow-lg"
        />
      </header>

      {/* Featured Books Section */}
      <section className="px-6 md:px-16 py-12 bg-gray-100">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">Featured Books</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <img
              src="Library.jpg"
              alt="Book"
              className="w-full h-56 object-cover rounded-md mb-4"
            />
            <h3 className="text-xl font-semibold text-gray-800">The Great Adventure</h3>
            <p className="text-gray-600 mt-2">A thrilling journey through fantasy worlds and unforgettable characters.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <img
              src="https://images.unsplash.com/photo-1512820790803-83ca734da794"
              alt="Book"
              className="w-full h-56 object-cover rounded-md mb-4"
            />
            <h3 className="text-xl font-semibold text-gray-800">Mindful Reading</h3>
            <p className="text-gray-600 mt-2">Discover books that bring peace and wisdom to your everyday life.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <img
              src="https://images.unsplash.com/photo-1473862175333-28d6deef7f87"
              alt="Book"
              className="w-full h-56 object-cover rounded-md mb-4"
            />
            <h3 className="text-xl font-semibold text-gray-800">Stories Untold</h3>
            <p className="text-gray-600 mt-2">Dive into unheard stories that will change your perspective forever.</p>
          </div>
        </div>
      </section>
    </div></div>
  )
}