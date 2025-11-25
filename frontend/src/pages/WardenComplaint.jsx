import React, { useState, useEffect } from "react";
import { useAuth } from "../utils/Auth";
import { motion, AnimatePresence } from "framer-motion";

const formatTimestamp = (timestamp) => {
  const date = new Date(timestamp);
  return date.toLocaleString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
  });
};

const formatDate = (timestamp) => {
  const date = new Date(timestamp);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

const WardenComplaints = () => {
  const { headers } = useAuth();
  const [complaints, setComplaints] = useState([]);

  const getComplaints = async () => {
    try {
      const response = await fetch("http://localhost:3000/complaints", {
        method: "GET",
        headers,
      });

      const jsonData = await response.json();
      setComplaints(jsonData);
    } catch (err) {
      console.error(err.message);
    }
  };

  const handleApproval = async (id) => {
    try {
      const response = await fetch(`http://localhost:3000/complaints/${id}`, {
        method: "PUT",
        headers,
      });

      if (response.ok) getComplaints();
    } catch (err) {
      console.error(err.message);
    }
  };

  const deleteComplaint = async (id) => {
    try {
      const response = await fetch(`http://localhost:3000/complaints/${id}`, {
        method: "DELETE",
        headers,
      });

      if (response.ok) {
        setComplaints(complaints.filter((c) => c.id !== id));
      }
    } catch (err) {
      console.error(err.message);
    }
  };

  useEffect(() => {
    getComplaints();
  }, []);

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 p-6 pt-24">
      <h1 className="text-3xl font-semibold mb-10 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
        All Complaints
      </h1>

      {complaints.length === 0 ? (
        <p className="text-gray-400 text-lg">No complaints found.</p>
      ) : (
        <div className="grid md:grid-cols-3 sm:grid-cols-1 gap-8">
          <AnimatePresence>
            {complaints.map((c) => (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.02 }}
                className="bg-gray-900/60 backdrop-blur-xl p-6 rounded-xl border border-white/10 shadow-xl flex flex-col"
              >
                <h3 className="text-xl font-semibold text-gray-100 mb-1">
                  {c.name} <span className="text-gray-400 text-sm">(Room {c.room})</span>
                </h3>
                
                <p className="text-gray-400 text-sm mb-1">
                  Created on {formatDate(c.created_at)}
                </p>

                {c.assigned_at && (
                  <p className="text-gray-400 text-sm mb-3">
                    Completed on {formatTimestamp(c.assigned_at)}
                  </p>
                )}

                <p className="text-gray-300 mb-4 line-clamp-4">{c.description}</p>

                <div className="flex gap-3 mt-auto">
                  <motion.button
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleApproval(c.id)}
                    className={`flex-1 py-2 rounded-lg font-bold text-sm shadow-md transition ${
                      c.is_completed ? "bg-green-600" : "bg-red-600"
                    }`}
                  >
                    {c.is_completed ? "Completed" : "Mark Complete"}
                  </motion.button>

                  <motion.button
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => deleteComplaint(c.id)}
                    className="flex-1 py-2 rounded-lg font-bold text-sm shadow-md bg-red-700"
                  >
                    Delete
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};

export default WardenComplaints;