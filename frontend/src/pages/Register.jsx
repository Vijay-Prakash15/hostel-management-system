import { useNavigate, Link } from "react-router-dom";
import { Roles } from "../constants";
import { useState } from "react";
import { motion } from "framer-motion";

function Register() {
  const navigate = useNavigate();
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState(Roles.STUDENT);
  const [block_id, setBlock_id] = useState("");
  const [usn, setUsn] = useState("");
  const [room, setRoom] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      let body;
      if (role === Roles.WARDEN) {
        body = { full_name: fullname, email, password, phone, type: role, block_id };
      } else {
        body = { full_name: fullname, email, password, phone, type: role, block_id, usn, room };
      }

      const response = await fetch("http://localhost:3000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await response.json();
      if (response.ok && data.jwtToken) {
        alert("User registered successfully, login to proceed");
        navigate("/login");
      } else {
        alert(data.error || "Registration failed. Please check your input.");
      }
    } catch (err) {
      console.log(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 text-gray-100 p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-xl bg-gray-900/60 backdrop-blur-xl border border-white/10 shadow-xl rounded-2xl p-8"
      >
        <h1 className="text-3xl font-bold mb-2 text-center bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          Signup
        </h1>
        <p className="text-center text-gray-400 mb-8">
          Create your account to continue
        </p>

        <form className="flex flex-col gap-5" onSubmit={onSubmit}>
          <div>
            <label className="text-sm text-gray-300">Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              onChange={(e) => setFullname(e.target.value)}
              className="w-full mt-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-gray-100 focus:border-blue-500 outline-none"
            />
          </div>

          <div className="flex flex-col md:flex-row gap-5">
            <div className="flex-1">
              <label className="text-sm text-gray-300">Email</label>
              <input
                type="text"
                placeholder="Enter your email"
                onChange={(e) => setEmail(e.target.value)}
                className="w-full mt-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-gray-100 focus:border-blue-500 outline-none"
              />
            </div>

            <div className="flex-1">
              <label className="text-sm text-gray-300">Phone Number</label>
              <input
                type="text"
                placeholder="Enter phone number"
                onChange={(e) => setPhone(e.target.value)}
                className="w-full mt-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-gray-100 focus:border-blue-500 outline-none"
              />
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-5">
            <div className="flex-1">
              <label className="text-sm text-gray-300">Block ID</label>
              <input
                type="text"
                placeholder="Enter Block ID"
                onChange={(e) => setBlock_id(e.target.value)}
                className="w-full mt-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-gray-100 focus:border-blue-500 outline-none"
              />
            </div>

            {role === Roles.STUDENT && (
              <div className="flex-1">
                <label className="text-sm text-gray-300">Room</label>
                <input
                  type="text"
                  placeholder="Enter Room No."
                  onChange={(e) => setRoom(e.target.value)}
                  className="w-full mt-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-gray-100 focus:border-blue-500 outline-none"
                />
              </div>
            )}
          </div>

          <div className="flex flex-col md:flex-row gap-5">
            {role === Roles.STUDENT && (
              <div className="flex-1">
                <label className="text-sm text-gray-300">USN</label>
                <input
                  type="text"
                  placeholder="Enter USN"
                  onChange={(e) => setUsn(e.target.value)}
                  className="w-full mt-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-gray-100 focus:border-blue-500 outline-none"
                />
              </div>
            )}

            <div className="flex-1">
              <label className="text-sm text-gray-300">Password</label>
              <input
                type="password"
                placeholder="••••••••••"
                onChange={(e) => setPassword(e.target.value)}
                className="w-full mt-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-gray-100 focus:border-blue-500 outline-none"
              />
            </div>

            <div className="flex-1">
              <label className="text-sm text-gray-300">Role</label>
              <div className="flex gap-3 bg-gray-800 border border-gray-700 rounded-lg p-1 mt-1">
                <button
                  type="button"
                  onClick={() => setRole(Roles.WARDEN)}
                  className={`flex-1 py-2 rounded-md transition ${role === Roles.WARDEN ? "bg-blue-600 text-white" : "text-gray-300"}`}
                >
                  Warden
                </button>
                <button
                  type="button"
                  onClick={() => setRole(Roles.STUDENT)}
                  className={`flex-1 py-2 rounded-md transition ${role === Roles.STUDENT ? "bg-blue-600 text-white" : "text-gray-300"}`}
                >
                  Student
                </button>
              </div>
            </div>
          </div>

          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 py-2.5 rounded-lg font-semibold text-white shadow-lg"
          >
            Sign Up
          </motion.button>
        </form>

        <p className="text-center text-gray-400 mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-blue-400 hover:underline">
            Login
          </Link>
        </p>
      </motion.div>
    </div>
  );
}

export default Register;