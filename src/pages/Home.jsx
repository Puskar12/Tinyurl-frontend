import { useState } from "react";
import axios from "axios";

function Home() {
  const [targetUrl, setTargetUrl] = useState("");
  const [code, setCode] = useState("");
  const [response, setResponse] = useState(null);
  const [error, setError] = useState("");

  const createShortLink = async () => {
    try {
      const res = await axios.post("https://tinyurl-backend-wukb.onrender.com/api/links", {
        targetUrl,
        code,
      });
      setResponse(res.data);
      setError("");
    } catch (err) {
      setResponse(null);
      setError(err.response?.data?.error || "Something went wrong");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100 p-6">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8 flex flex-col items-center">
        <h1 className="text-3xl font-bold mb-6 text-gray-800 text-center">
          Create Your Short Link
        </h1>

        <input
          className="border border-gray-300 rounded-lg p-3 w-full mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400 transition duration-200"
          placeholder="Enter long URL"
          value={targetUrl}
          onChange={(e) => setTargetUrl(e.target.value)}
        />

        <input
          className="border border-gray-300 rounded-lg p-3 w-full mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400 transition duration-200"
          placeholder="Custom code (6-8 letters/numbers)"
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />

        <button
          onClick={createShortLink}
          className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-md transition transform hover:scale-105"
        >
          Create
        </button>

        {error && (
          <p className="text-red-600 mt-4 font-medium text-center">{error}</p>
        )}

        {response && (
          <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg w-full text-center animate-fade-in">
            <p className="text-gray-800 font-medium">
              Short URL:{" "}
              <a
                className="text-blue-600 underline hover:text-blue-800"
                href={`https://tinyurl-backend-wukb.onrender.com/${response.code}`}
                target="_blank"
              >
                https://tinyurl-backend-wukb.onrender.com/{response.code}
              </a>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;
