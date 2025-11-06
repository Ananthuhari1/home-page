import React, { useState } from "react";

const User = () => {
  const [id, setId] = useState("");
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchUser = () => {
    if (!id) {
      setError("Please enter a Reader ID");
      setUser(null);
      return;
    }

    setLoading(true);
    setError("");

    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((response) => response.json())
      .then((data) => {
        if (!data.id) {
          setError("No user found with this ID");
          setUser(null);
        } else {
          setUser(data);
        }
        setLoading(false);
      })
      .catch(() => {
        setError("Something went wrong. Try again.");
        setLoading(false);
      });
  };

  return (
    <div className="bg-gray-100 min-h-screen flex flex-col items-center justify-start py-10 px-4">
      <h1 className="text-3xl font-bold text-indigo-600 mb-6">
        Search Reader Details
      </h1>

    
      <div className="flex gap-2 mb-6">
        <input
          type="number"
          placeholder="Enter Reader ID"
          value={id}
          onChange={(e) => setId(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <button
          onClick={fetchUser}
          className="bg-indigo-500 text-white px-4 py-2 rounded-lg hover:bg-indigo-600 transition"
        >
          Search
        </button>
      </div>

      
      {loading && <p className="text-gray-600">Loading user data...</p>}

      
      {error && <p className="text-red-500 font-medium mb-4">{error}</p>}

    
      {user && (
        <div className="bg-white shadow-md rounded-lg p-6 max-w-md w-full text-left">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Reader Information
          </h2>
          <p className="mb-2">
            <span className="font-semibold text-gray-700">Name:</span>{" "}
            {user.name}
          </p>
          <p className="mb-2">
            <span className="font-semibold text-gray-700">Email:</span>{" "}
            {user.email}
          </p>
          <p>
            <span className="font-semibold text-gray-700">Phone:</span>{" "}
            {user.phone}
          </p>
        </div>
      )}
    </div>
  );
};

export default User;



