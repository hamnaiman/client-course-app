import React from "react";
import { motion } from "framer-motion";
import Typewriter from "typewriter-effect";
import About from "./About";
import Courses from "./Courses";
import Contact from "./Contact";

const Home = () => {
  return (
    <div className="font-sans bg-gray-100 overflow-x-hidden">
      {/* Hero Section */}
   <section className="flex flex-col-reverse md:flex-row items-center justify-between px-6 md:px-24 py-24 md:h-[90vh] bg-white">
  {/* Left Text Section */}
  <motion.div
    className="md:w-1/2 text-center md:text-left space-y-6"
    initial={{ x: -100, opacity: 0 }}
    animate={{ x: 0, opacity: 1 }}
    transition={{ duration: 1 }}
  >
    <p className="text-yellow-500 text-base uppercase tracking-wider">
      Learn From Experts
    </p>
    <h1 className="text-4xl md:text-6xl font-bold leading-tight min-h-[110px]">
      <span className="text-yellow-500">
        <Typewriter
          options={{
            strings: ["Welcome to CoursePlatform"],
            autoStart: true,
            loop: true,
            delay: 60,
          }}
        />
      </span>
    </h1>
    <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
      Your gateway to learning and growth. Explore a variety of practical and professional courses designed to help you upgrade your skills, grow your career, and boost your confidence.
    </p>
    <div>
      <a
        href="/courses"
        className="inline-block bg-yellow-500 text-black px-7 py-3 rounded-full font-semibold hover:bg-yellow-600 transition duration-300 shadow-lg hover:shadow-xl"
      >
        Explore Courses
      </a>
    </div>
  </motion.div>

  {/* Right Image with Soft Glow */}
  <motion.div
    className="md:w-1/2 mb-10 md:mb-0 flex justify-center relative"
    initial={{ opacity: 0, scale: 0.9, y: 30 }}
    animate={{ opacity: 1, scale: 1, y: 0 }}
    transition={{ duration: 1.2 }}
    whileHover={{ scale: 1.05 }}
  >
    {/* Yellow Glow Behind Image */}
    <div className="absolute w-[280px] h-[280px] bg-yellow-400 rounded-full blur-3xl opacity-30 z-0"></div>

    {/* Main Image */}
    <img
      src="https://i.pinimg.com/736x/95/41/03/954103761f723c8818727adbda94f01b.jpg"
      alt="Main Home"
      className="relative z-10 w-full h-auto max-w-[300px] rounded-2xl shadow-2xl object-cover"
    />
  </motion.div>
</section>






      {/* Animated Sections */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <About />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        viewport={{ once: true }}
      >
        <Courses />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        viewport={{ once: true }}
      >
        <Contact />
      </motion.div>
    </div>
  );
};

export default Home;
