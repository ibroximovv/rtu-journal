import { motion } from "framer-motion";
import rtuLogo from '../assets/rtu-logo.svg';
import bgRtu from "../assets/bg-rtu2.jpg";
import { Button } from "@/components/ui/button";

const Header = () => {
    return (
        <header className="relative bg-[#002b6a] text-white overflow-hidden pt-10">
            <img
                src={bgRtu}
                alt="RTU background"
                className="absolute inset-0 w-full h-full object-cover opacity-30"
            />

            {/* Gradient qoplama */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0B1E33]/95 via-[#133654]/80 to-[#1C3F5A]/50"></div>



            {/* Ichki content (container) */}
            <div className="relative z-10 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between py-12 px-6 md:py-20">
                {/* Chap tarafdagi matn */}
                <motion.div
                    initial={{ opacity: 0, x: -60 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center md:text-left max-w-xl"
                >
                    <h1 className="text-4xl md:text-6xl font-bold text-[#f4df8d] mb-4 drop-shadow-lg">
                        Ilmiy Jurnal
                    </h1>
                    <p className="text-[#e6e6e6] text-lg md:text-xl mb-6">
                        RTU talabalari va o‘qituvchilari uchun ilmiy ishlarni nashr qilish
                        platformasi.
                    </p>
                    <div className="flex gap-3">
                        <Button variant={"secondary"} className=" text-black px-6 py-2 rounded-full cursor-pointer">Kirish</Button>
                        <Button variant={"secondary"} className=" text-black px-6 py-2 rounded-full cursor-pointer">Ro'yxatdan o'tish</Button>
                    </div>
                </motion.div>

                {/* O‘ng tarafdagi ikonka */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8, rotate: 10 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{ duration: 0.9, delay: 0.2 }}
                    className="mt-10 md:mt-0 relative flex justify-center items-center"
                >
                    <img className="w-40 h-40 rounded-full border border-[#e6e6e6]" src={rtuLogo} alt="RTU Logo" />
                </motion.div>
            </div>
        </header>
    );
};

export default Header;
