
import { useState, useEffect } from "react";
import { motion } from "motion/react";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > window.innerHeight);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: isScrolled ? 0 : -100 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className="fixed top-0 left-0 w-full z-50 bg-black/50 backdrop-blur-lg"
    >
      <div className="container mx-auto px-6 lg:px-12 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold text-white">Abusyed</div>
        <nav className="hidden md:flex gap-8">
          <a href="#" className="text-gray-300 hover:text-orange-400 transition-colors">Home</a>
          <a href="#" className="text-gray-300 hover:text-orange-400 transition-colors">Blog</a>
          <a href="#" className="text-gray-300 hover:text-orange-400 transition-colors">Project</a>
          <a href="#" className="text-gray-300 hover:text-orange-400 transition-colors">Resume</a>
          <a href="#" className="text-gray-300 hover:text-orange-400 transition-colors">Contact</a>
        </nav>
      </div>
    </motion.header>
  );
}
