import { useEffect, useState } from "react";
import axios from "axios";
import LinkCard from "../components/LinkCard";

function Dashboard() {
  const [links, setLinks] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchLinks = async () => {
    try {
      const res = await axios.get("https://tinyurl-backend-wukb.onrender.com/api/links");
      setLinks(res.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };
  
  const handleDelete = (code) => {
    setLinks(links.filter((link) => link.code !== code));
  };

  const handleClickUpdate = (code) => {
    setLinks(prev => prev.map(link =>
      link.code === code ? { ...link, clicks: link.clicks + 1, lastClicked: new Date() } : link
    ));
  };

  useEffect(() => {
    fetchLinks();
  }, []);

  if (loading) 
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <p className="text-gray-600 text-lg animate-pulse">Loading...</p>
      </div>
    );

  return (
    <div className="p-6 min-h-screen bg-gray-50">
      <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">Your Shortened Links</h1>

      {links.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">No links created yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {links.map((link) => (
            <LinkCard 
              key={link._id} 
              link={link} 
              onDelete={handleDelete} 
              onClickUpdate={handleClickUpdate} 
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard;
