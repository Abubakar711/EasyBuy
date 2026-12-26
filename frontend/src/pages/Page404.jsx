import React from "react";

const Page404 = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-center px-6">
      <h1 className="text-8xl font-extrabold text-sky-600 mb-4">404</h1>
      <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-2">
        Page Not Found
      </h2>
      <p className="text-gray-600 max-w-md mb-6">
        Sorry, the page you’re looking for doesn’t exist or has been moved.
      </p>
      <div className="flex gap-4">
        <a
          href="/"
          className="px-6 py-2 bg-sky-600 text-white rounded-md hover:bg-sky-700 transition-colors"
        >
          Go Home
        </a>
        <button
          onClick={() => window.history.back()}
          className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-100 transition-colors"
        >
          Go Back
        </button>
      </div>
    </div>
  );
};

export default Page404;
