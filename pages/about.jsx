
import React from 'react'

export default function About() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-6 py-12 text-center">

        <h1 className="text-4xl font-bold text-gray-800 mb-6">
          About <span className="text-indigo-600">Readers World</span>
        </h1>


        <p className="text-lg text-gray-600 mb-8">
          Welcome to <span className="font-semibold">Readers World</span>, your
          ultimate destination for book lovers. Our mission is to bring together
          passionate readers and create a space where stories live, ideas
          flourish, and minds expand.
        </p>


        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <div className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-indigo-600 mb-3">
              Discover Books
            </h3>
            <p className="text-gray-600 text-sm">
              Explore thousands of books across genres and find your next
              favorite read.
            </p>
          </div>
          <div className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-indigo-600 mb-3">
              Connect & Share
            </h3>
            <p className="text-gray-600 text-sm">
              Join a community of readers, share reviews, and exchange ideas.
            </p>
          </div>
          <div className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-indigo-600 mb-3">
              Personalized Picks
            </h3>
            <p className="text-gray-600 text-sm">
              Get recommendations tailored to your reading taste and preferences.
            </p>
          </div>
        </div>


        <div className="mt-12">
          <p className="text-gray-700 text-lg">
            At Readers World, books are more than pages—they are journeys,
            friendships, and dreams. Start your adventure today!
          </p>
        </div>
      </div>
    </div>
  )
}