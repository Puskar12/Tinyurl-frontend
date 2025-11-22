import axios from "axios";
import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useState } from "react";

function EditForm() {
  const [targetUrl, setTargetUrl] = useState("");
  const [customCode, setCustomCode] = useState("");
  const {code} = useParams()
  const navigate = useNavigate();
  
 useEffect(()=>{
  const fetchData = async ()=>{
    try{
      const res = await axios.get(`https://tinyurl-backend-wukb.onrender.com/api/links/${code}`);
      setTargetUrl(res.data.targetUrl);
      setCustomCode(res.data.code)
    }
    catch (err) {
      console.error("error in edit form", err)
    }
  }
  fetchData()
 },[])
 
 const handleEdit = async ()=>{
  
   try {
    await axios.put(
      `https://tinyurl-backend-wukb.onrender.com/api/links/${code}`,
      {
        newTargetUrl: targetUrl,
        newCode: customCode,
      }
    );

    navigate("/Dashboard");
  } catch (error) {
    console.error("Failed to edit link:", error);
  }
};

  return (
    <div className="p-6 max-w-2xl mx-auto mt-6 border rounded-2xl shadow-lg bg-white">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">Edit Link</h1>

      <label className="block mb-2 text-gray-700 font-medium" htmlFor="EditLink">
        Target URL
      </label>
      <textarea
        name="EditLink"
        id="EditLink"
        rows={3}
        value={targetUrl}
        onChange={(e)=>(setTargetUrl(e.target.value))}
        placeholder="Enter full target URL"
        className="w-full p-3 mb-5 border rounded-lg bg-gray-50 text-gray-800
                   focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                   transition-all"
      />

      <label className="block mb-2 text-gray-700 font-medium" htmlFor="code">
        Custom Code
      </label>
      <input
        type="text"
        id="code"
        value={customCode}
        onChange={(e)=>(setCustomCode(e.target.value))}
        placeholder="6–8 characters (letters or numbers)"
        className="w-full p-3 mb-6 border rounded-lg bg-gray-50 text-gray-800
                   focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                   transition-all"
      />

      <button
        className="w-full py-3 bg-blue-600 text-white rounded-lg font-semibold
                   hover:bg-blue-700 active:scale-95 transition duration-150"
          onClick={handleEdit}
      >
        Update
      </button>
    </div>
  );
}

export default EditForm;
