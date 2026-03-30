import React from "react";
import { motion } from "motion/react"; // libraary for animation
import { FcGoogle } from "react-icons/fc"; // google icon
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../utils/firebase";
import axois from "axios";
import { serverUrl } from "../App";
import { useDispatch } from "react-redux";
import { setUserData } from "../redux/userSlice";

function Auth() {
  const dispatch = useDispatch();
  
  // function to handle google authentication
  const handleGoogleAuth = async () => {
    try {
      const response = await signInWithPopup(auth, provider); // auth comes from firebase
      // console.log(response);
      // take data from firebase response and send it to server
      const User = response.user; // firebase response
      const name = User.displayName;
      const email = User.email; // get email
      // axois req for data send to server
      const result = await axois.post(
        serverUrl + "/api/auth/google",
        { name, email },
        { withCredentials: true },
      );
      // console.log(result.data);
      dispatch(setUserData(result.data)); // set data to store user slice
    } catch (err) {
      console.log(err);
    }
  };
  return (
    <div className="min-h-screen overflow-hidden bg-white text-black px-8">
      {/* header */}
      <motion.header
        initial={{ opacity: 0, y: -25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.0 }}
        className="max-w-7xl mx-auto mt-8 rounded-2xl bg-black/80 backdrop-blur-xl border border-white/10 px-8 py-6 shadow-[0_20px_45px_rgba(0,0,0,0.6)] "
      >
        <h1 className="test-2xl font-bold bg-gradient-to-r from-white via-gray-300 to-white bg-clip-text text-transparent ">
          NotesHub <span className="text-gray-400">AI</span>
        </h1>
        <p className="text-sm text-gray-300 mt-1 ">
          AI-Powered exam-oriented notes & Revision
        </p>
      </motion.header>
      {/* Main div */}
      <main className="max-w-7xl mx-auto py-10 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center ">
        {/* left */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h1 className="text-5xl lg:text-6xl font-extrabold leading-tight bg-gradient-to-br from-black/90 via-black/60 to-black/90 bg-clip-text text-transparent ">
            Unlock Smart <br /> AI Notes
          </h1>
          {/* Button for google authentication */}
          <motion.button
            onClick={handleGoogleAuth}
            whileHover={{ y: -10, rotateX: 5, rotateY: -3, scale: 1.07 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 200, damping: 18 }} // for smoothness
            className="mt-10 px-10 py-3 rounded-xl flex items-center gap-3 bg-gradient-to-br from-black/90 via-black/80 to-black/90 border border-white/10 text-white font-semibold text-lg shadow-[0_25px_60px_rgba(0,0,0,0.7)] "
          >
            <FcGoogle size={22} />
            Continue with Google
          </motion.button>

          <p className="mt-6 max-w-xl text-lg bg-gradient-to-br from-gray-700 via-gray-500/80 to-gray-700 bg-clip-text text-transparent ">
            You get <span className="font-semibold">50 FREE credits</span> to
            create exam notes, project notes , charts , graphs and download
            clean PDFs - instantly using AI.
          </p>
          <p className="mt-4 text-sm text-gray-500 ">
            Start with 50 free credits ● Upgrade anytime for more credits ●
            Instant access
          </p>
        </motion.div>
        {/* Right */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 ">
          <Feature
            icon="🎁"
            title="50 Free Credits"
            des="Start with 50 credits to generate notes without paying."
          />
          <Feature
            icon="📚"
            title="Exam Notes"
            des="High-yield, revision-ready exam-oriented notes. "
          />
          <Feature
            icon="📝"
            title=" Project Notes"
            des="Well-structured documentations for assignments & projects."
          />
          <Feature
            icon="📊"
            title="Charts & Graphs"
            des="Auto-generated diagrams, charts and flow graphs."
          />
          <Feature
            icon="⬇"
            title=" Free PDF Download"
            des="Download clean , printable PDFs instantly."
          />
        </div>
      </main>
    </div>
  );
}
// function for feature
function Feature({ icon, title, des }) {
  return (
    <motion.div
      whileHover={{ y: -12, rotateX: 8, rotateY: -8, scale: 1.05 }}
      transition={{ type: "spring", stiffness: 200, damping: 18 }} // for smoothness
      className="relative rounded-2xl p-4 bg-gradient-to-br from-black/90 via-black/80 to-black/90 background-blur-2xl border border-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.7)] text-white "
      style={{ transformStyle: "preserve-3d" }} // styling to preserve 3d
    >
      {/* <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/10 to-transparent opacity-0 hover:opacity-100 transition-opacity pointer-events-none "/> */}
      <div className="relative z-10" style={{ transform: "translateZ(30px" }}>
        <div className="text-4xl mb-3">{icon}</div>
        <h3 className="text-lg font-semibold mb-2"> {title} </h3>
        <p className="text-gray-300 text-sm leading-relaxed">{des} </p>
      </div>
    </motion.div>
  );
}
export default Auth;
