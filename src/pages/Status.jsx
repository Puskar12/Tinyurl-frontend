import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function Status() {
  const navigate = useNavigate()
  const { code } = useParams();
  const [link, setLink] = useState(null);
  const [loading, setLoading] = useState(true);
  console.log(code)
  const fetchLinkDetails = async () => {
    try {
      const res = await axios.get(`https://tinyurl-backend-wukb.onrender.com/api/links/${code}`);
      setLink(res.data);
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchLinkDetails();
  }, []);

  if (loading) return <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <p className="text-gray-600 text-lg animate-pulse">Loading...</p>
      </div>;

  if (!link) return <p className="p-6 text-center">Link not found</p>;

  const shortUrl = `https://tinyurl-backend-wukb.onrender.com/${link.code}`;

  const handleShortClick = async () => {
  try {
    window.open(`https://tinyurl-backend-wukb.onrender.com/${code}`, "_blank");
    setLink((prev) => ({
    ...prev,
    clicks: prev.clicks + 1,
    lastClicked: new Date().toISOString(),
  }));
  } catch (err) {
    console.error(err);
  }
};

  const formattedCreatedAt = new Date(link.createdAt).toLocaleString();
  const formattedLastClicked = () => { 
    if (link.lastClicked === null){
      return "No one has clicked this link till now."
    }else{
     return  new Date(link.lastClicked).toLocaleString();}
    }

  const formattedLastUpdated = () => { 
    if (link.updatedAt === null){
      return "Link is not updated Yet"
    }else{
     return  new Date(link.updatedAt).toLocaleString();}
    }
  return (
    <div className="p-6 max-w-2xl mx-auto border mt-4 rounded-lg shadow bg-white">
      <h1 className="text-3xl font-bold mb-6">Link Details</h1>

      <div className="mb-4">
        <h2 className="font-semibold text-gray-700">Target URL:</h2>
        <p className="break-all text-blue-600 underline">
          <a href={link.targetUrl} target="_blank">
            {link.targetUrl}
          </a>
        </p>
      </div>

      <div className="mb-4">
        <h2 className="font-semibold text-gray-700">Short URL:</h2>
         <p
    className="break-all text-green-600 underline cursor-pointer"
    onClick={handleShortClick}
  >
    {shortUrl}
  </p>
      </div>

      <div className="mb-4">
        <h2 className="font-semibold text-gray-700">Clicks:</h2>
        <p>{link.clicks}</p>
      </div>

      <div className="mb-4">
        <h2 className="font-semibold text-gray-700">Created At:</h2>
        <p>{formattedCreatedAt}</p>
      </div>

      <div className="mb-4">
        <h2 className="font-semibold text-gray-700">Last Updated:</h2>
        <p>{formattedLastUpdated()}</p>
      </div>

      <div className="mb-4">
        <h2 className="font-semibold text-gray-700">Last Clicked:</h2>
        <p>{formattedLastClicked()}</p>
      </div>

      <button
        className="mt-6 px-4 py-2 hover:bg-gray-500 cursor-pointer transition active:scale-95 duration-150 bg-gray-800 text-white rounded"
        onClick={() => navigate("/Dashboard")}
      >
        Go Back
      </button>
    </div>
  );
}

export default Status;
