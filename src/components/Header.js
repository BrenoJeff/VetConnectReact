import React from "react";
import { motion } from "framer-motion";
import { FaBell, FaUserCircle } from "react-icons/fa";

const Header = () => {
  return (
    <motion.header
      className="fixed top-0 left-20 right-0 h-16 bg-white shadow-md flex items-center justify-between px-8 z-10"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <motion.h1
        className="text-2xl font-bold text-slate-700"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        Painel VetConnect
      </motion.h1>

      <div className="flex items-center space-x-6 text-slate-600">
        <motion.div
          whileHover={{ rotate: 20 }}
          whileTap={{ scale: 0.9 }}
          transition={{ type: "spring", stiffness: 200 }}
        >
          <FaBell size={22} />
        </motion.div>
        <motion.div
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <FaUserCircle size={28} />
        </motion.div>
      </div>
    </motion.header>
  );
};

export default Header;
