// Dark themed & animated Complaint + ComplaintForm component
// Uses Tailwind + Framer Motion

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

/* ----------------------------- Complaint Form ----------------------------- */

const ComplaintForm = () => {
  const { headers } = useAuth();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [room, setRoom] = useState("");

  const onSubmitForm = async (e) => {
    e.preventDefault();

    if (!name.trim()) return alert("Enter name");
    if (!room.trim()) return alert("Enter room");
    if (!description.trim()) return alert("Enter complaint");

    try {
      const response = await fetch("http://localhost:3000/complaints", {
        method: "POST",
        headers,
        body: JSON.stringify({ name, description, room }),
      });

      if (response.ok) {
        window.location.reload();
      } else {
        const data = await response.json();
        alert(data.error || "Error submitting");
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-16 max-w-xl mx-auto bg-gray-900/70 backdrop-blur-xl p-8 rounded-2xl border border-white/10 shadow-xl"
    >
      <h2 className="text-2xl font-semibold mb-1 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
        Submit Complaint
      </h2>
      <p className="text-gray-400 mb-6">We respond quickly</p>

      <div className="flex flex-col gap-5">
        <input
          type="text"
          placeholder="Complaint Title"
          className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-gray-100 focus:border-blue-500 outline-none"
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Room No."
          className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-gray-100 focus:border-blue-500 outline-none"
          onChange={(e) => setRoom(e.target.value)}
        />
        <textarea
          placeholder="Describe your issue..."
          className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-gray-100 focus:border-blue-500 outline-none h-32"
          onChange={(e) => setDescription(e.target.value)}
        ></textarea>

        <motion.button
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.95 }}
          onClick={onSubmitForm}
          className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 py-2.5 rounded-lg font-semibold text-white shadow-lg"
        >
          Submit
        </motion.button>
      </div>
    </motion.div>
  );
};

/* ------------------------------ Main Component ----------------------------- */

const Complaint = () => {
  const { headers } = useAuth();
  const [complaints, setComplaints] = useState([]);
  const [userType, setUserType] = useState(null);

  const getUserType = async () => {
    try {
      const res = await fetch("http://localhost:3000/userType", {
        headers,
      });
      if (res.ok) {
        const data = await res.json();
        setUserType(data.userType);
      }
    } catch {}
  };

  const getComplaints = async () => {
    try {
      const res = await fetch("http://localhost:3000/complaints", { headers });
      const data = await res.json();
      setComplaints(data);
    } catch {}
  };

  useEffect(() => {
    getUserType();
    getComplaints();
  }, []);

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 p-6 pt-24">
      <h1 className="text-3xl font-semibold mb-10 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
        Complaints
      </h1>

      {complaints.length === 0 ? (
        <p className="text-gray-400 text-lg">No complaints yet.</p>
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
                <h3 className="text-xl font-semibold text-gray-100">
                  {c.name}
                </h3>
                <p className="text-gray-400 text-sm mb-2">
                  {formatDate(c.created_at)}
                </p>

                {c.assigned_at && (
                  <p className="text-gray-400 text-sm mb-3">
                    Completed on {formatTimestamp(c.assigned_at)}
                  </p>
                )}

                <p className="text-gray-300 mb-4 line-clamp-4">{c.description}</p>

                <button
                  className={`mt-auto py-2 rounded-lg font-bold text-sm shadow-md ${
                    c.is_completed
                      ? "bg-green-600 text-white"
                      : "bg-red-600 text-white"
                  }`}
                >
                  {c.is_completed ? "Completed" : "Not Completed"}
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {userType === "student" && <ComplaintForm />}
    </div>
  );
};

export default Complaint;