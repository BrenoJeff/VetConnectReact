import React from "react";
import { motion } from "framer-motion";
import { FaPaw, FaUserMd, FaCalendarAlt, FaHome, FaCog } from "react-icons/fa";

const menuItems = [
  { icon: <FaHome />, label: "Início" },
  { icon: <FaPaw />, label: "Pacientes" },
  { icon: <FaUserMd />, label: "Veterinários" },
  { icon: <FaCalendarAlt />, label: "Agendas" },
  { icon: <FaCog />, label: "Configurações" },
];

const Sidebar = () => {
  return (
    <motion.aside
      className="fixed top-0 left-0 h-screen w-20 bg-gradient-to-b from-indigo-600 to-purple-600 flex flex-col items-center py-6 space-y-6 shadow-lg"
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {menuItems.map((item, index) => (
        <motion.div
          key={index}
          className="text-white text-2xl flex flex-col items-center cursor-pointer"
          whileTap={{ scale: 0.9 }}
          whileHover={{ scale: 1.15 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <div>{item.icon}</div>
          <span className="text-xs mt-1 opacity-80">{item.label}</span>
        </motion.div>
      ))}
    </motion.aside>
  );
};

export default Sidebar;
