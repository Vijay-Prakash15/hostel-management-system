import Navbar from "./Navbar";
import { useState, useEffect } from "react";
import { useAuth } from "../utils/Auth";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

function AccountPage() {
  const { headers } = useAuth();
  const [userName, setUserName] = useState("");
  const [useremail, setemail] = useState("");
  const [userphone, setphone] = useState("");
  const [userUsn, setUsn] = useState("");
  const [userRoom, setRoom] = useState("");
  const [userblockID, setblockID] = useState("");
  const [userblockname, setblockname] = useState("");
  const [userType, setUserType] = useState(null);

  useEffect(() => {
    const fetchUserType = async () => {
      try {
        const response = await fetch("http://localhost:3000/userType", {
          method: "GET",
          headers: headers,
        });

        if (response.ok) {
          const data = await response.json();
          setUserType(data.userType);
          console.log(data.userType);
        } else {
          console.error("Failed to fetch user type");
        }
      } catch (error) {
        console.error(error.message);
      }
    };

    fetchUserType();
  }, []);

  const getuserDetails = async () => {
    try {
      const response = await fetch(`http://localhost:3000/userDetails`, {
        method: "GET",
        headers: headers,
      });
      if (response.ok) {
        const data = await response.json();
        console.log(data);
        setUserName(data.full_name);
        setemail(data.email);
        setphone(data.phone);
        if (data.usn) {
          setUsn(data.usn);
        }
        if (data.room) {
          setRoom(data.room);
        }
        if (data.block_id) {
          setblockID(data.block_id);
        }
        if (data.block_name) {
          setblockname(data.block_name);
        }
      } else {
        console.error("Failed to fetch user details");
      }
    } catch (err) {
      console.error(err.message);
    }
  };

  useEffect(() => {
    getuserDetails();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0, y: 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: "easeOut", when: "beforeChildren", staggerChildren: 0.06 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 8 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.25 } },
    hover: { y: -2, scale: 1.01, transition: { duration: 0.15 } },
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 text-gray-100">
      <Navbar />

      <main className="max-w-3xl mx-auto px-4 pt-24 pb-12">
        <motion.header
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mb-6"
        >
          <h2 className="text-3xl font-semibold tracking-tight">
            <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 bg-clip-text text-transparent">
              Profile
            </span>
          </h2>
          <p className="mt-1 text-sm text-gray-400">Your account details and hostel information</p>
        </motion.header>

        <motion.section
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="bg-gray-900/70 backdrop-blur rounded-2xl border border-white/10 shadow-2xl"
        >
          <ul className="divide-y divide-white/10">
            <AnimatePresence>
              <motion.li
                variants={itemVariants}
                whileHover="hover"
                className="px-5 py-4 grid grid-cols-2 items-center"
              >
                <span className="text-gray-400">Name</span>
                <span className="text-right font-medium text-gray-100">{userName}</span>
              </motion.li>

              <motion.li variants={itemVariants} whileHover="hover" className="px-5 py-4 grid grid-cols-2 items-center">
                <span className="text-gray-400">Email</span>
                <span className="text-right font-medium text-gray-100 break-all">{useremail}</span>
              </motion.li>

              <motion.li variants={itemVariants} whileHover="hover" className="px-5 py-4 grid grid-cols-2 items-center">
                <span className="text-gray-400">Phone</span>
                <span className="text-right font-medium text-gray-100">{userphone}</span>
              </motion.li>

              {userType !== "warden" && (
                <>
                  <motion.li variants={itemVariants} whileHover="hover" className="px-5 py-4 grid grid-cols-2 items-center">
                    <span className="text-gray-400">USN</span>
                    <span className="text-right font-medium text-gray-100">{userUsn}</span>
                  </motion.li>
                  <motion.li variants={itemVariants} whileHover="hover" className="px-5 py-4 grid grid-cols-2 items-center">
                    <span className="text-gray-400">Block ID</span>
                    <span className="text-right font-medium text-gray-100">{userblockID}</span>
                  </motion.li>
                  <motion.li variants={itemVariants} whileHover="hover" className="px-5 py-4 grid grid-cols-2 items-center">
                    <span className="text-gray-400">Block Name</span>
                    <span className="text-right font-medium text-gray-100">{userblockname}</span>
                  </motion.li>
                  <motion.li variants={itemVariants} whileHover="hover" className="px-5 py-4 grid grid-cols-2 items-center">
                    <span className="text-gray-400">Room</span>
                    <span className="text-right font-medium text-gray-100">{userRoom}</span>
                  </motion.li>
                </>
              )}
            </AnimatePresence>
          </ul>
        </motion.section>

        <div className="mt-6">
          <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
            <Link
              to="/"
              className="relative inline-flex items-center justify-center p-0.5 overflow-hidden text-sm font-medium rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-400/40"
            >
              <span className="absolute inset-0 rounded-xl bg-gradient-to-br from-cyan-500 via-sky-500 to-blue-600 opacity-90" />
              <span className="relative px-5 py-2.5 rounded-[10px] bg-gray-950/80 backdrop-blur border border-white/10 text-gray-100">
                Back
              </span>
            </Link>
          </motion.div>
        </div>
      </main>
    </div>
  );
}

export default AccountPage;