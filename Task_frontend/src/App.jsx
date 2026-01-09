import banner from "../src/assets/section.png";
import { FaDollarSign, FaExchangeAlt, FaLock, FaEthereum, FaBitcoin, FaCcVisa, FaCcMastercard, FaPaypal, FaAmazon, FaGoogle, FaYoutube, FaTelegram } from "react-icons/fa";
import roadmapImage from "../src/assets/image2.png";
import dummyImage from "../src/assets/image3.png";
import dummyImage2 from "../src/assets/image4.png";
import dummyImage3 from "../src/assets/image5.png";
import { FaApple, FaGooglePlay, FaWindows, FaGlobe } from "react-icons/fa";
import { FiPlus, FiX } from "react-icons/fi";
import { useState, useEffect } from "react";

const bonusData = [
  { title: "PRE-SALES", percentage: "25%" },
  { title: "ICO SALES - WEEK 1", percentage: "15%" },
  { title: "ICO SALES - WEEK 2", percentage: "1%" },
];
const faqs = [
  {
    q: "How does blockchain ensure transaction security?",
    a: "Blockchain uses cryptographic hashing and decentralized validation to ensure that once data is recorded, it cannot be altered without consensus from the network."
  },
  {
    q: "How do you store cryptocurrencies securely?",
    a: "You should use hardware wallets, cold storage, and multi-signature wallets to keep your crypto assets safe from hackers."
  },
  {
    q: "What is a smart contract?",
    a: "Smart contracts are self-executing agreements with rules written directly into code and stored on the blockchain."
  },
  {
    q: "Is blockchain transparent?",
    a: "Yes, all blockchain transactions are publicly verifiable and traceable while keeping identities anonymous."
  }
];
function App() {
  const [active, setActive] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const tokenData = [
    { label: "Token Offer", value: "46.000.000" },
    { label: "UTO Bounties", value: "11.500.000" },
    { label: "UTO Community Reserve", value: "423.000.000" },
    { label: "UTO Community Building", value: "23.000.000" },
  ];
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const advisors = [
    {
      role: "FOUNDER",
      name: "Javier C. Emerson",
      img: "https://images.unsplash.com/photo-1603415526960-f7e0328c63b1",
    },
    {
      role: "CEO",
      name: "Diego H. Redmond",
      img: "https://images.unsplash.com/photo-1607746882042-944635dfe10e",
    },
    {
      role: "HEAD ADVISOR",
      name: "Julian T. Beaumont",
      img: "https://images.unsplash.com/photo-1607990281513-2c110a25bd8c",
    },
  ];
  const brandLogos = [
    { icon: <FaEthereum />, name: "Ethereum" },
    { icon: <FaBitcoin />, name: "Bitcoin" },
    { icon: <FaCcVisa />, name: "Visa" },
    { icon: <FaCcMastercard />, name: "Mastercard" },
    { icon: <FaPaypal />, name: "PayPal" },
    { icon: <FaAmazon />, name: "Amazon" },
    { icon: <FaGoogle />, name: "Google" },
  ];
  const handleSubmit = () => {
    if (!form.name || !form.email || !form.message) {
      alert("Please fill all fields");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);

      setForm({
        name: "",
        email: "",
        message: "",
      });
      setTimeout(() => setSuccess(false), 3000);
    }, 1500);
  };
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (isMobileMenuOpen && !e.target.closest('nav')) {
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isMobileMenuOpen]);
  return (
    <div className="w-full font-['Segoe_UI',sans-serif] bg-black text-white overflow-x-hidden">
      <nav className="fixed top-0 left-0 w-full z-50 bg-black/90 backdrop-blur-sm px-4 md:px-8 lg:px-20 py-4 md:py-6">
        <div className="flex items-center justify-between">
          <h1 className="flex items-center gap-2 text-xl font-bold">
            <span className="w-2.5 h-2.5 bg-indigo-500 rounded-full"></span>
            ironic
          </h1>
          <button
            className="md:hidden text-white text-2xl"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? '✕' : '☰'}
          </button>
          <ul className="hidden md:flex gap-4 lg:gap-8 text-sm text-gray-300">
            {["Home", "About", "Features", "Roadmap", "FAQ", "Insights"].map(
              (item) => (
                <li
                  key={item}
                  className="cursor-pointer hover:text-white transition-colors"
                >
                  {item}
                </li>
              )
            )}
          </ul>
          <button className="hidden md:block px-4 py-2 lg:px-5 lg:py-2 rounded-lg text-sm bg-linear-to-r from-indigo-500 to-purple-500 hover:opacity-90 transition-opacity">
            TRY IT NOW
          </button>
        </div>
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-gray-800 pt-4">
            <ul className="flex flex-col gap-4 text-gray-300">
              {["Home", "About", "Features", "Roadmap", "FAQ", "Insights"].map(
                (item) => (
                  <li
                    key={item}
                    className="cursor-pointer hover:text-white transition-colors py-2"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item}
                  </li>
                )
              )}
              <li>
                <button className="w-full px-5 py-2 rounded-lg text-sm bg-linear-to-r from-indigo-500 to-purple-500">
                  TRY IT NOW
                </button>
              </li>
            </ul>
          </div>
        )}
        {success && (
          <div className="absolute top-4 right-4 md:top-6 md:right-6 bg-green-500 text-white px-4 py-2 md:px-6 md:py-3 rounded-xl shadow-lg animate-bounce text-sm md:text-base">
            Message sent successfully 🚀
          </div>
        )}
      </nav>
      <section className="relative w-full min-h-[50vh] md:min-h-[70vh] lg:min-h-[80vh] overflow-hidden mt-16">
        <img
          src={banner}
          alt="banner"
          className="w-full h-full object-cover md:object-center"
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </section>
      <section className="px-4 md:px-8 lg:px-20 py-12 md:py-16 bg-[#0d0d0d]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-[#1a1a1a] p-6 md:p-8 lg:p-10 rounded-2xl">
            <h2 className="text-xl font-bold mb-5">Token sales progress</h2>
            <div className="flex justify-between mb-5">
              <div>
                <p className="text-sm text-gray-400">Total Coin</p>
                <h3 className="font-bold text-lg">3,499,000</h3>
              </div>
              <div>
                <p className="text-sm text-gray-400">Raised</p>
                <h3 className="font-bold text-lg">5,723 COIN</h3>
              </div>
            </div>
            <div className="flex items-center gap-2 mb-5 text-xs text-gray-400">
              <span>57,000</span>
              <div className="flex-1 h-1.5 bg-gray-700 rounded overflow-hidden">
                <div className="w-[30%] h-full bg-indigo-500"></div>
              </div>
              <span>2,500,000</span>
            </div>
            <p className="text-sm mt-5">Token sale ends in:</p>
            <h2 className="text-2xl md:text-3xl font-bold tracking-widest my-4">
              48 : 15 : 57 : 30
            </h2>
            <button className="mt-4 px-6 py-3 md:px-7 md:py-3 rounded-full text-sm bg-linear-to-r from-indigo-500 to-purple-500 hover:opacity-90 transition-opacity">
              REGISTER & BUY TOKEN
            </button>
          </div>
          <div className="bg-[#1a1a1a] p-6 md:p-8 lg:p-10 rounded-2xl">
            <h2 className="text-xl font-bold mb-5">Sales information</h2>
            {[
              ["Public Sales Start In", "January 01, 2025"],
              ["Sale Ends", "December 30, 2026"],
              ["Token Supply", "499,000,000"],
              ["T. Allocated for ICO", "299,000,000"],
              ["Hard Cap", "January 01, 2025"],
              ["Soft Cap", "January 01, 2025"],
              ["Token Value", "January 01, 2025"],
              ["Accepted", "ETH, BTC, SHIV, CRT"],
            ].map(([label, value], i) => (
              <div
                key={i}
                className="flex justify-between py-3 border-b border-gray-700 text-sm"
              >
                <span className="text-gray-400">{label}</span>
                <span className="text-right">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="px-4 md:px-8 lg:px-20 py-12 md:py-16 bg-black text-center">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">
            Most <span className="text-indigo-500">powerful & optimise</span> solutions
          </h2>
          <h3 className="text-lg md:text-xl text-gray-300 mb-8">WHY CHOOSE US</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            <div className="bg-[#1a1a1a] p-6 md:p-8 rounded-2xl text-left">
              <div className="text-indigo-500 text-3xl mb-4">
                <FaDollarSign className="h-10 w-10" />
              </div>
              <h3 className="font-bold text-lg mb-2">Lower transaction fee</h3>
              <p className="text-sm text-gray-400">
                A decentralized platform accessible to consumers & brands with lower transaction fees and operational costs.
              </p>
            </div>
            <div className="bg-[#1a1a1a] p-6 md:p-8 rounded-2xl text-left">
              <div className="text-indigo-500 text-3xl mb-4">
                <FaExchangeAlt className="h-10 w-10" />
              </div>
              <h3 className="font-bold text-lg mb-2">C2C transactions</h3>
              <p className="text-sm text-gray-400">
                C2C transactions involve direct exchanges of goods or services between consumers. We provide secure encryption and flexible options.
              </p>
            </div>
            <div className="bg-[#1a1a1a] p-6 md:p-8 rounded-2xl text-left">
              <div className="text-indigo-500 text-3xl mb-4">
                <FaLock className="h-10 w-10" />
              </div>
              <h3 className="font-bold text-lg mb-2">Secure & flexibility</h3>
              <p className="text-sm text-gray-400">
                Our site provides secure encryption and flexible, customizable options for a safe, personalized experience.
              </p>
            </div>
          </div>
          <p className="text-sm text-gray-400 mb-6">
            SUPPORTED BY GLOBAL BRANDS
          </p>
          <div className="flex flex-wrap justify-center gap-3 md:gap-4 lg:gap-6 text-gray-500">
            {brandLogos.map((brand, index) => (
              <div
                key={index}
                className="px-3 py-2 md:px-4 md:py-2 lg:px-6 lg:py-3 bg-[#1a1a1a] rounded-lg text-xs md:text-sm lg:text-base flex items-center gap-2"
              >
                <span className="text-lg md:text-xl">{brand.icon}</span>
                <span>{brand.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="w-full bg-black py-12 md:py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-20">
          <div className="mb-12 md:mb-16">
            <h4 className="text-sm font-bold tracking-widest text-gray-400 mb-4">
              ROADMAP
            </h4>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
              Timeline about details <br className="hidden md:block" />
              funding & development <br className="hidden md:block" />
              goals.
            </h2>
          </div>
          <div className="flex flex-col lg:flex-row gap-12 md:gap-16 items-start">
            <div className="lg:w-1/2 w-full flex justify-center lg:justify-start">
              <img
                src={roadmapImage}
                alt="Roadmap"
                className="w-full max-w-100 md:max-w-125 lg:max-w-130"
              />
            </div>
            <div className="lg:w-1/2 w-full relative">
              <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-700 md:-translate-x-1/2"></div>
              <div className="absolute left-4 md:left-1/2 top-0 h-55 w-0.5 bg-indigo-500 md:-translate-x-1/2"></div>

              <div className="space-y-12 md:space-y-20 ml-12 md:ml-0">
                {[
                  {
                    side: "left",
                    date: "FEBRUARY 01, 2023",
                    title: "Creation of the idea of iconic project",
                  },
                  {
                    side: "right",
                    date: "JANUARY 01, 2025",
                    title: "Creation of the idea of iconic project",
                  },
                  {
                    side: "left",
                    date: "JANUARY 21, 2025",
                    title: "Launch of crypto converter",
                  },
                  {
                    side: "right",
                    date: "JANUARY 21, 2025",
                    title: "Launch of iconic mobile version (iOS)",
                  },
                ].map((item, index) => {
                  const isActive = index <= 1;
                  return (
                    <div key={index} className="relative flex items-start">
                      <div className="absolute -left-9.5 md:left-1/2 md:-translate-x-1/2 w-4 h-4 rounded-full z-10">
                        <div
                          className={`w-4 h-4 rounded-full ${isActive ? "bg-indigo-500" : "bg-gray-500"
                            }`}
                        ></div>
                      </div>
                      <div className={`${item.side === 'left' ? 'md:pr-12 md:text-right' : 'md:pl-12'} w-full`}>
                        <p className={`text-xs md:text-sm mb-2 ${isActive ? "text-indigo-500" : "text-gray-500"}`}>
                          {item.date}
                        </p>
                        <p className="text-white text-sm md:text-base">{item.title}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="w-full bg-black py-12 md:py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-20 text-center">
          <p className="text-sm text-indigo-500 tracking-widest mb-3">
            OUR ADVISORS
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-12 md:mb-16">
            Meet with our avengers
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {advisors.map((person, index) => (
              <div
                key={index}
                className="bg-[#0f0f0f] rounded-2xl p-6 text-left hover:transform hover:-translate-y-2 transition-transform duration-300"
              >
                <div className="rounded-2xl overflow-hidden mb-6">
                  <img
                    src={person.img}
                    alt={person.name}
                    className="w-full h-62.5 md:h-75 lg:h-80 object-cover"
                  />
                </div>
                <p className="text-xs text-gray-500 mb-1">
                  {person.role}
                </p>
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold">
                    {person.name}
                  </h3>
                  <div className="flex gap-2">
                    <span className="w-8 h-8 rounded-full bg-[#1a1a1a] flex items-center justify-center text-indigo-500 cursor-pointer hover:bg-indigo-500 hover:text-white transition-colors">
                      <FaTelegram />
                    </span>
                    <span className="w-8 h-8 rounded-full bg-[#1a1a1a] flex items-center justify-center text-red-500 cursor-pointer hover:bg-red-500 hover:text-white transition-colors">
                      <FaYoutube />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <div className="px-4 md:px-8 lg:px-20 py-12 md:py-16 bg-black text-white">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-8 md:gap-12">
          <div className="w-full lg:w-1/2 flex justify-center">
            <img
              src={dummyImage}
              alt="Token Allocation"
              className="w-full max-w-100 md:max-w-125 lg:max-w-137.5"
            />
          </div>
          <div className="w-full lg:w-1/2 space-y-6">
            <h3 className="text-sm md:text-md text-gray-400">SUMMARY OF ICO</h3>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">Token allocation summary</h2>
            <div className="space-y-4">
              {tokenData.map((item) => (
                <div key={item.label}>
                  <div className="flex justify-between mb-1 text-sm md:text-base">
                    <span>{item.label}</span>
                    <span className="text-blue-400">{item.value}</span>
                  </div>
                  <div className="w-full h-2 bg-gray-700 rounded-full">
                    <div
                      className="h-2 bg-blue-400 rounded-full"
                      style={{
                        width: `${Math.min(
                          (parseFloat(item.value.replace(/\./g, "")) / 500000000) *
                          100,
                          100
                        )}%`,
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="w-full py-12 md:py-16 bg-black">
        <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-20">
          <div className="grid grid-cols-1 md:grid-cols-3 w-full text-center border border-gray-800 rounded-xl overflow-hidden">
            {bonusData.map((item, index) => (
              <div
                key={index}
                className={`flex flex-col items-center justify-center p-6 md:p-8 ${index !== bonusData.length - 1 ? "border-b md:border-b-0 md:border-r border-gray-800" : ""
                  }`}
              >
                <p className="text-lg md:text-xl lg:text-2xl text-blue-400">{item.title}</p>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white my-2">{item.percentage}</h2>
                <p className="text-gray-400 text-sm md:text-base lg:text-lg">EARLY-BONUS</p>
              </div>
            ))}
          </div>
          <div className="flex justify-center mt-8">
            <button className="bg-linear-to-r from-purple-500 to-blue-500 text-white font-semibold px-6 py-3 rounded-lg hover:scale-105 transition-transform">
              PURCHASE NOW
            </button>
          </div>
        </div>
      </div>
      <div className="w-full bg-black py-12 md:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16">
          <div>
            <p className="text-sm text-blue-400 flex items-center gap-2 mb-3">
              <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
              AVAILABLE PLATFORM
            </p>
            <h2 className="text-3xl md:text-4xl font-bold leading-tight mb-4">
              Our Iconic is available <br /> in multi-device
            </h2>
            <p className="text-gray-400 mb-10 max-w-md">
              Try it now for free on iOS, Android, PC, Web – whatever your flavor,
              we've got you covered.
            </p>
            <div className="flex flex-wrap gap-4 md:gap-6">
              {[
                { Icon: FaApple, label: "iOS" },
                { Icon: FaGooglePlay, label: "Android" },
                { Icon: FaWindows, label: "Windows" },
                { Icon: FaGlobe, label: "Web" }
              ].map(({ Icon, label }, i) => (
                <div
                  key={i}
                  className="flex flex-col items-center gap-2"
                >
                  <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#111] border border-gray-700 flex items-center justify-center hover:border-blue-500 transition">
                    <Icon className="text-xl text-white" />
                  </div>
                  <span className="text-xs text-gray-400">{label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-4">
            <h3 className="text-2xl font-bold mb-6">Frequently Asked Questions</h3>
            {faqs.map((item, i) => (
              <div
                key={i}
                className="border border-gray-800 rounded-lg overflow-hidden"
              >
                <button
                  onClick={() => setActive(active === i ? null : i)}
                  className="w-full flex justify-between items-center px-4 md:px-6 py-4 md:py-5 bg-[#0d0d0d] hover:bg-[#111] transition-colors text-left"
                >
                  <span className="font-medium text-sm md:text-base pr-4">{item.q}</span>
                  <span className="shrink-0 w-8 h-8 rounded-full bg-linear-to-tr from-purple-500 to-blue-500 flex items-center justify-center ">
                    {active === i ? <FiX /> : <FiPlus />}
                  </span>
                </button>
                {active === i && (
                  <div className="px-4 md:px-6 py-4 text-gray-400 bg-black border-t border-gray-800 text-sm md:text-base">
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
      <section className="w-full bg-black py-12 md:py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <div className="relative rounded-3xl bg-linear-to-br from-[#7c3aed] via-[#5b21b6] to-[#1e1b4b] p-6 md:p-10 lg:p-14 overflow-hidden">
            <div className="hidden lg:block absolute -left-10 top-20 w-60 h-60">
              <img
                src={dummyImage2}
                alt="3D Ball"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="hidden lg:block absolute -right-10 bottom-10 w-60 h-60">
              <img
                src={dummyImage3}
                alt="3D Cone"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="relative z-10 text-center mb-8 md:mb-10">
              <p className="text-sm text-white/70 tracking-widest mb-3">
                GET IN TOUCH
              </p>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white">
                Ask anything from anywhere!
              </h2>
            </div>
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <div>
                <label className="text-white text-sm mb-2 block">Full Name</label>
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Eg. Jhon"
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/40 outline-none focus:ring-2 focus:ring-purple-400"
                />
              </div>
              <div>
                <label className="text-white text-sm mb-2 block">
                  Email address
                </label>
                <input
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="info@"
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/40 outline-none focus:ring-2 focus:ring-purple-400"
                />
              </div>
              <div className="md:col-span-2">
                <label className="text-white text-sm mb-2 block">Message</label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Let us know"
                  rows="4"
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/40 outline-none resize-none focus:ring-2 focus:ring-purple-400"
                />
              </div>
            </div>
            <div className="relative z-10 mt-8 flex justify-center">
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="flex items-center gap-3 bg-black px-6 py-3 rounded-xl border border-white/20 text-white hover:bg-white/10 transition shadow-lg disabled:opacity-50"
              >
                <span className="bg-pink-500 w-8 h-8 flex items-center justify-center rounded-lg text-white">
                  ⚡
                </span>
                {loading ? "SENDING..." : "SUBMIT"}
              </button>
            </div>
          </div>
        </div>
      </section>
      <footer className="w-full bg-black border-t border-gray-900 py-8">
        <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-20 text-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Ironic. All rights reserved.
          </p>
          <p className="text-gray-500 text-xs mt-2">
            This is a demo project for educational purposes.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;