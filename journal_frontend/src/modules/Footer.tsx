import { motion } from "framer-motion";
import { Facebook, Instagram, Mail, Phone, MapPin, Send } from "lucide-react";

const socialLinks = [
    { Icon: Send, url: "https://t.me/renessansedu_uz" },
    { Icon: Instagram, url: "https://www.instagram.com/renessans.edu.uz?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" },
    { Icon: Facebook, url: "https://www.facebook.com/renessans.edu/" },
];

const Footer = () => {
    return (
        <footer className="relative bg-[#002b6a] text-white mt-20">
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1E33]/95 via-[#133654]/80 to-[#1C3F5A]/60 opacity-95"></div>

            {/* Content container */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
                {/* 1️⃣ Logo va tavsif */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-2xl font-bold text-[#f4df8d] mb-3">
                        Renessans Ta’lim Universiteti
                    </h2>
                    <p className="text-sm text-gray-200 leading-relaxed">
                        Ilmiy innovatsiyalar, o‘quv sifatini oshirish va talabalarga
                        zamonaviy bilim berish uchun faoliyat yurituvchi ta’lim maskani.
                    </p>
                </motion.div>

                {/* 2️⃣ Foydali havolalar */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.1 }}
                >
                    <h3 className="text-xl font-semibold mb-3 text-[#f4df8d]">
                        Foydali havolalar
                    </h3>
                    <ul className="space-y-2 text-gray-200">
                        <li><a href="/" className="hover:text-[#f4df8d] transition-colors">Bosh sahifa</a></li>
                        <li><a href="/journal" className="hover:text-[#f4df8d] transition-colors">Jurnallar</a></li>
                        <li><a href="/articles" className="hover:text-[#f4df8d] transition-colors">Maqolalar</a></li>
                        <li><a href="/contact" className="hover:text-[#f4df8d] transition-colors">Aloqa</a></li>
                    </ul>
                </motion.div>

                {/* 3️⃣ Aloqa ma'lumotlari */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <h3 className="text-xl font-semibold mb-3 text-[#f4df8d]">Aloqa</h3>
                    <ul className="space-y-3 text-gray-200">
                        <li className="flex items-center gap-2">
                            <MapPin size={18} /> Toshkent, O‘zbekiston
                        </li>
                        <li className="flex items-center gap-2 ">
                            <Phone size={18} /> +998555067007
                        </li>
                        <li className="flex items-center gap-2">
                            <Mail size={18} /> info@rtu.uz
                        </li>
                    </ul>

                    {/* Social icons */}
                    <div className="flex gap-4 mt-5">
                        {socialLinks.map(({ Icon, url }, i) => (
                            <motion.a
                                key={i}
                                href={url}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.2, rotate: 10 }}
                                transition={{ type: "spring", stiffness: 300 }}
                                className="p-2 bg-[#f4df8d]/20 hover:bg-[#f4df8d]/40 rounded-full transition-colors"
                            >
                                <Icon size={18} className="text-[#f4df8d]" />
                            </motion.a>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Pastki chiziq */}
            <div className="relative z-10 border-t border-[#f4df8d]/30 mt-10 py-4 text-center text-gray-300 text-sm">
                © {new Date().getFullYear()} Renessans Ta’lim Universiteti. Barcha huquqlar himoyalangan.
            </div>
        </footer>
    );
};

export default Footer;
