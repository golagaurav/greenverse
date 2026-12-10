
import { Link } from "react-router-dom";
import { useLang } from "../context/LanguageContext";

function Footer() {
  const { lang } = useLang();

  const currentYear = new Date().getFullYear();

  // Quick navigation links
  const quickLinks = [
    { path: "/", en: "Home", hi: "होम" },
    { path: "/about", en: "About Us", hi: "हमारे बारे में" },
    { path: "/projects", en: "Projects", hi: "परियोजनाएँ" },
    { path: "/gallery", en: "Gallery", hi: "गैलरी" },
    { path: "/contact", en: "Contact", hi: "संपर्क" },
  ];

  // Social media links
  const socialLinks = [
    {
      name: "Instagram",
      url: "https://www.instagram.com/",
    },
    {
      name: "Facebook",
      url: "https://www.facebook.com/",
    },
    {
      name: "YouTube",
      url: "https://www.youtube.com/",
    },
  ];

  // Logo click - scroll to top
  const handleLogoClick = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-gradient-to-br from-green-950 via-green-900 to-green-800 text-white mt-10">

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-14">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* NGO Information */}
          <div>
            <Link
              to="/"
              onClick={handleLogoClick}
              className="inline-block group"
            >
              <h2 className="text-3xl font-extrabold text-green-400 group-hover:text-green-300 transition duration-300">
                🌱 Greenverse NGO
              </h2>
            </Link>

            <p className="mt-5 text-gray-300 leading-relaxed">
              {lang === "en"
                ? "Together we can create a greener, cleaner and healthier Earth for future generations."
                : "मिलकर हम आने वाली पीढ़ियों के लिए धरती को अधिक हरा-भरा, स्वच्छ और स्वस्थ बना सकते हैं।"}
            </p>

            <p className="mt-5 text-green-300 font-semibold">
              {lang === "en"
                ? "Let's make Earth green again! 🌍"
                : "आइए धरती को फिर से हरा-भरा बनाएं! 🌍"}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold text-green-300 mb-6">
              {lang === "en" ? "Quick Links" : "त्वरित लिंक"}
            </h3>

            <ul className="flex flex-col gap-4">
              {quickLinks.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    onClick={item.path === "/" ? handleLogoClick : undefined}
                    className="text-gray-300 hover:text-green-400 hover:translate-x-1 inline-block transition-all duration-300"
                  >
                    <span className="text-green-400 mr-2">›</span>
                    {lang === "en" ? item.en : item.hi}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Us */}
          <div>
            <h3 className="text-xl font-bold text-green-300 mb-6">
              {lang === "en" ? "Support Us" : "हमारा सहयोग करें"}
            </h3>

            <p className="text-gray-300 leading-relaxed mb-6">
              {lang === "en"
                ? "Your support can make a real difference. Join our mission to protect nature and build a better future."
                : "आपका सहयोग वास्तविक बदलाव ला सकता है। प्रकृति की रक्षा और बेहतर भविष्य के निर्माण के हमारे मिशन से जुड़ें।"}
            </p>

            <Link
              to="/donate"
              className="inline-block bg-green-400 text-green-950 font-bold px-6 py-3 rounded-full shadow-lg hover:bg-yellow-300 hover:scale-105 transition-all duration-300"
            >
              {lang === "en"
                ? "Donate Now 💚"
                : "अभी दान करें 💚"}
            </Link>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-xl font-bold text-green-300 mb-6">
              {lang === "en" ? "Follow Us" : "हमसे जुड़ें"}
            </h3>

            <p className="text-gray-300 mb-5 leading-relaxed">
              {lang === "en"
                ? "Stay connected with us and follow our journey towards a greener planet."
                : "हमारे साथ जुड़े रहें और हरित पृथ्वी की दिशा में हमारी यात्रा का हिस्सा बनें।"}
            </p>

            <div className="flex flex-wrap gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="border border-green-600 px-4 py-2 rounded-lg text-gray-200 hover:bg-green-400 hover:text-green-950 hover:border-green-400 transition-all duration-300"
                >
                  {social.name}
                </a>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-green-700/70">

        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row justify-between items-center gap-3 text-center">

          <p className="text-gray-400 text-sm">
            © {currentYear} Greenverse NGO.
            {" "}
            {lang === "en"
              ? "All Rights Reserved 🌍"
              : "सर्वाधिकार सुरक्षित 🌍"}
          </p>

          <p className="text-gray-400 text-sm">
            {lang === "en"
              ? "Made with 💚 for a greener planet."
              : "हरित पृथ्वी के लिए 💚 से बनाया गया।"}
          </p>

        </div>
      </div>

    </footer>
  );
}

export default Footer;
