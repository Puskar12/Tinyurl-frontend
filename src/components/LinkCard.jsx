import axios from "axios";
import { useNavigate } from "react-router-dom";

function LinkCard({ link, onDelete, onClickUpdate }) {
  const handleDelete = async () => {
    try {
      await axios.delete(`https://tinyurl-backend-wukb.onrender.com/api/links/${link.code}`);
      onDelete(link.code);
    } catch (err) {
      console.error(err);
    }
  };

  const navigate = useNavigate();
  const checkStatus = async () => {
    try {
      navigate(`/${link.code}`);
    } catch (err) {
      console.error(err);
    }
  };
  
  const handleEdit = async () => {
    try {
      navigate(`/edit/${link.code}`);
    } catch (err) {
      console.error(err);
    }
  };

  const handleShortClick = async () => {
    try {
      onClickUpdate(link.code);
      window.open(`https://tinyurl-backend-wukb.onrender.com/${link.code}`, "_blank");
    } catch (err) {
      console.error(err);
    }
  };

  const clicktime = link.lastClicked ? new Date(link.lastClicked).toLocaleString() : "Never clicked";

  return (
    <div className="p-5 border rounded-xl shadow-lg hover:shadow-2xl transition  flex-row  justify-between items-start gap-4 bg-white">
      <div className="flex-1 w-full">
        <div className="mb-4">
          <h2 className="text-xl font-bold text-gray-800">Target URL</h2>
          <p className="font-medium break-all text-gray-600 mt-1">{link.targetUrl}</p>
        </div>

        <div className="mb-2 flex flex-wrap items-center gap-2">
          <span className="font-semibold text-gray-700">Short Link:</span>
          <p
            className="text-green-600 underline cursor-pointer break-all"
            onClick={handleShortClick}
          >
            https://tinyurl-backend-wukb.onrender.com/{link.code}
          </p>
        </div>

        <div className="mb-2 flex items-center gap-2">
          <span className="font-semibold text-gray-700">Clicks:</span>
          <p className="text-gray-600 text-sm">{link.clicks}</p>
        </div>

        <div className="flex items-center gap-2">
          <span className="font-semibold text-gray-700">Last clicked:</span>
          <p className="text-gray-600 text-sm">{clicktime}</p>
        </div>
      </div>

      <div className="flex-wrap flex-col gap-2 justify-end sm:flex-col sm:justify-end mt-3 sm:mt-4 ">
        <button
          onClick={handleEdit}
          className="px-4 py-2 mr-5 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition transform active:scale-95 cursor-pointer"
        >
          Edit
        </button>
        <button
          onClick={handleDelete}
          className="px-4 py-2 mr-5 bg-red-500 text-white rounded-lg hover:bg-red-600 transition transform active:scale-95 cursor-pointer"
        >
          Delete
        </button>
        <button
          onClick={checkStatus}
          className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition transform active:scale-95 cursor-pointer"
        >
          Status
        </button>
      </div>
    </div>
  );
}

export default LinkCard;
