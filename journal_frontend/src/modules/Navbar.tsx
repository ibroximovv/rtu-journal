import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { DashboardHomeNavList } from "@/hooks/paths";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { useState } from "react";
import rtuLogo from "../assets/rtu-logo.svg";

const Navbar = () => {
  const location = useLocation();
  const [open, setOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="bg-white/90 backdrop-blur-md shadow-sm fixed top-0 left-0 w-full z-50"
    >
      <div className="max-w-7xl mx-auto px-5 py-3 flex items-center justify-between">
        {/* Logo yoki nom */}
        <motion.h1
          whileHover={{ scale: 1.05 }}
          className="text-[#002b6a] font-bold text-xl md:text-2xl flex gap-4 items-center"
        >
          <img src={rtuLogo} className="w-14 h-14 rounded-full" alt="" />
          Renessans Ta’lim Universiteti
        </motion.h1>

        {/* Desktop menyu */}
        <ul className="hidden md:flex items-center gap-8">
          {DashboardHomeNavList.map((item) => (
            <motion.li
              key={item.url}
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <Link
                to={item.url}
                className={cn(
                  "relative text-gray-700 font-medium transition-colors duration-300 hover:text-[#002b6a]",
                  location.pathname === item.url && "text-[#002b6a] font-semibold"
                )}
              >
                {item.title}
                {/* Hover underline effekti */}
                {location.pathname === item.url && (
                  <motion.span
                    layoutId="underline"
                    className="absolute left-0 bottom-[-4px] w-full h-[2px] bg-[#042240] rounded"
                  />
                )}
              </Link>
            </motion.li>
          ))}
        </ul>

        {/* Mobil menyu tugmasi */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden text-[#002b6a]"
          onClick={() => setOpen(!open)}
        >
          <Menu size={24} />
        </Button>
      </div>

      {/* Mobil menyu (dropdown) */}
      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="md:hidden bg-white/95 backdrop-blur-sm shadow-inner"
        >
          <ul className="flex flex-col items-center gap-4 py-4">
            {DashboardHomeNavList.map((item) => (
              <li key={item.url}>
                <Link
                  to={item.url}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "text-gray-700 hover:text-[#002b6a] font-medium transition-colors duration-300",
                    location.pathname === item.url && "text-[#002b6a] font-semibold"
                  )}
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
