import GoogleReviews from "./components/GoogleReviews";
import { FaWhatsapp, FaInstagram } from "react-icons/fa";
import { HiX, HiMenuAlt3 } from "react-icons/hi";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

// Only keeping your logo import; all photos below use online MEP engineering URLs
import logo from "./assets/projects/logo.png";

// Online MEP placeholder images (swap with local imports when your site photos are ready)
const MEP_IMAGES = {
  heroBg: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1920&q=80",
  electricalPanel: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1200&q=80",
  cableTray: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
  hvacDucting: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1200&q=80",
  plumbingPiping: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=1200&q=80",
  pumpRoom: "https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1200&q=80",
  switchgear: "https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?auto=format&fit=crop&w=1200&q=80",
  chillerPlant: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=1400&q=80",
  legacySetup: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80",
};

const FLAGSHIP_PROJECTS = [
  {
    id: "01",
    title: "AIIMS Modern India Site",
    location: "Mahalaxmi, Mumbai",
    sector: "Commercial Electrical Infrastructure",
    image: MEP_IMAGES.electricalPanel,
    scope:
      "Commercial electrical contracting, heavy armored cable laying, distribution board (DB) erection, structured circuit termination, and load testing.",
    deliverable:
      "Executed under strict commercial timelines and safety compliance with complete circuit tagging, Megger insulation verification, and snag-free technical handover.",
  },
  {
    id: "02",
    title: "Parel Hospital",
    location: "Parel, Mumbai",
    sector: "Healthcare & Critical Power",
    image: MEP_IMAGES.switchgear,
    scope:
      "Hospital electrical distribution upgrades, LT panel retrofitting, dedicated critical-load circuit segregation, and comprehensive electrical load audits.",
    deliverable:
      "Zero-downtime execution inside an active healthcare environment with balanced three-phase distribution and uninterrupted backup power integration.",
  },
  {
    id: "03",
    title: "Hanuman & Pragati Industrial Estates",
    location: "Mumbai",
    sector: "Industrial Electrical & Earthing",
    image: MEP_IMAGES.cableTray,
    scope:
      "Industrial LT panel installation, perforated cable tray networks, heavy armored underground cabling, copper/GI earthing grids, and load balancing.",
    deliverable:
      "High-load industrial power infrastructure engineered for continuous duty cycles, thermal safety, and statutory electrical compliance.",
  },
  {
    id: "04",
    title: "Mitre Height & Flora Height",
    location: "Mumbai",
    sector: "High-Rise Electrical & Plumbing",
    image: MEP_IMAGES.plumbingPiping,
    scope:
      "End-to-end new building electrical rising mains, meter room panel dressing, CPVC/UPVC water supply risers, and SWV drainage systems.",
    deliverable:
      "Full-building MEP backbone verified via hydro-static pressure tests and earth-pit resistance checks prior to building commissioning.",
  },
  {
    id: "05",
    title: "Hubtown Seasons & Kanakia Towers",
    location: "Chembur & Powai, Mumbai",
    sector: "Multi-Tower MEP & HVAC Coordination",
    image: MEP_IMAGES.hvacDucting,
    scope:
      "Basement utility pipeline modifications, VRV/ducting routing coordination, riser shaft services, and podium drainage & waterproofing compliance.",
    deliverable:
      "Precision MEP service routing across occupied high-rise residential towers with zero disruption to existing building utilities.",
  },
  {
    id: "06",
    title: "Film City & Amethyst Club",
    location: "Goregaon & Mumbai",
    sector: "Commercial Power, HVAC & Lighting",
    image: MEP_IMAGES.chillerPlant,
    scope:
      "High-capacity commercial electrification, architectural lighting control circuits, concealed conduit networks, and ventilation ducting integration.",
    deliverable:
      "High-load power and climate-control MEP execution delivered under tight commercial launch deadlines.",
  },
];

const TRACK_RECORD = [
  { name: "Mitre Height", location: "Mumbai", sector: "High-Rise Residential", filter: "High-Rise Residential", scope: "New Building Electrical & Rising Mains" },
  { name: "Flora Height", location: "Mumbai", sector: "High-Rise Residential", filter: "High-Rise Residential", scope: "Electrical Risers & CPVC/SWV Plumbing" },
  { name: "K. Ras Residency", location: "Mumbai", sector: "High-Rise Residential", filter: "High-Rise Residential", scope: "Residential Electrification & Meter Panels" },
  { name: "Shanta Durga", location: "Mumbai", sector: "High-Rise Residential", filter: "High-Rise Residential", scope: "Building Mains & Plumbing Infrastructure" },
  { name: "Hubtown Seasons", location: "Chembur, Mumbai", sector: "High-Rise Residential", filter: "High-Rise Residential", scope: "Basement Utility Lines & MEP Coordination" },
  { name: "Kanakia Paris", location: "BKC, Mumbai", sector: "High-Rise Residential", filter: "High-Rise Residential", scope: "Podium Drainage & Ponding Audits" },
  { name: "Kanakia Silicon Valley", location: "Powai, Mumbai", sector: "High-Rise Residential", filter: "High-Rise Residential", scope: "High-Rise MEP & HVAC Coordination" },
  { name: "Oberoi Springs", location: "Andheri (W), Mumbai", sector: "High-Rise Residential", filter: "High-Rise Residential", scope: "Building Utility Operations & MEP Upgrades" },
  { name: "Avighna IX", location: "Lower Parel, Mumbai", sector: "High-Rise Residential", filter: "High-Rise Residential", scope: "Concealed Electrical, HVAC & Utility Works" },
  { name: "Mahindra Splendour", location: "Bhandup, Mumbai", sector: "High-Rise Residential", filter: "High-Rise Residential", scope: "Residential Electrical & Plumbing Execution" },
  { name: "Runwal Greens", location: "Mulund, Mumbai", sector: "High-Rise Residential", filter: "High-Rise Residential", scope: "Residential MEP & Utility Piping" },
  { name: "AIIMS Modern India", location: "Mahalaxmi, Mumbai", sector: "Commercial & Corporate", filter: "Commercial & Corporate", scope: "Commercial Electrical Contracting & DBs" },
  { name: "Film City", location: "Goregaon, Mumbai", sector: "Commercial & Media", filter: "Commercial & Corporate", scope: "Commercial Power & Lighting Circuits" },
  { name: "Manish Market", location: "Dadar, Mumbai", sector: "Commercial & Retail", filter: "Commercial & Corporate", scope: "Retail Electrification & DB Networks" },
  { name: "Amethyst Club", location: "Mumbai", sector: "Hospitality & Lounge", filter: "Commercial & Corporate", scope: "High-Load Power, HVAC & Lighting Controls" },
  { name: "M/s Flagship Biotech", location: "Mumbai", sector: "Commercial & Biotech", filter: "Commercial & Corporate", scope: "Utility Pipeline Modifications & Power" },
  { name: "Hanuman Industrial", location: "Mumbai", sector: "Industrial", filter: "Industrial", scope: "LT Panels, Cable Trays & Armored Cabling" },
  { name: "Pragati Industrial", location: "Mumbai", sector: "Industrial", filter: "Industrial", scope: "Industrial Electrification & Earthing Grids" },
  { name: "Transom", location: "Mumbai", sector: "Industrial", filter: "Industrial", scope: "Commercial/Industrial MEP Execution" },
  { name: "Khandelwal Group", location: "Mumbai", sector: "Industrial & Corporate", filter: "Industrial", scope: "Electrical Infrastructure & Maintenance" },
  { name: "Parel Hospital", location: "Parel, Mumbai", sector: "Healthcare", filter: "Healthcare & Institutional", scope: "Hospital Electrical & Critical Load Audits" },
  { name: "BEST Colony", location: "Parel, Mumbai", sector: "Institutional / Housing", filter: "Healthcare & Institutional", scope: "Colony Electrification & Maintenance" },
];

const FILTER_TABS = [
  "All",
  "High-Rise Residential",
  "Commercial & Corporate",
  "Industrial",
  "Healthcare & Institutional",
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects =
    activeFilter === "All"
      ? TRACK_RECORD
      : TRACK_RECORD.filter((item) => item.filter === activeFilter);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="h-screen bg-black flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center flex flex-col items-center px-6"
        >
          <img
            src={logo}
            alt="KKS Projects"
            className="h-12 object-contain"
          />
          <p className="text-gray-400 mt-6 uppercase tracking-[6px] text-xs md:text-sm">
            Electrical • Plumbing • HVAC Execution
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-[#0f0f0f] text-white overflow-hidden">
      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-black/50 backdrop-blur-2xl border-b border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.5)]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <img
            src={logo}
            alt="KKS Projects"
            className="h-16 w-auto object-contain"
          />

          <div className="hidden md:flex gap-10 text-sm uppercase tracking-wider">
            <a href="#home" className="hover:text-gray-300 transition">Home</a>
            <a href="#services" className="hover:text-gray-300 transition">MEP Services</a>
            <a href="#projects" className="hover:text-gray-300 transition">Case Studies</a>
            <a href="#track-record" className="hover:text-gray-300 transition">22-Site Record</a>
            <a href="#contact" className="hover:text-gray-300 transition">Contact</a>
          </div>

          <div
            className="md:hidden text-3xl cursor-pointer z-[100]"
            onClick={() => setMenuOpen(true)}
          >
            <HiMenuAlt3 />
          </div>
        </div>
      </nav>

      {/* MOBILE MENU */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black z-[99] flex flex-col items-center justify-center gap-10 text-2xl uppercase tracking-[5px]"
        >
          <button
            onClick={() => setMenuOpen(false)}
            className="absolute top-8 right-8 text-5xl"
          >
            ×
          </button>

          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#services" onClick={() => setMenuOpen(false)}>MEP Services</a>
          <a href="#projects" onClick={() => setMenuOpen(false)}>Case Studies</a>
          <a href="#track-record" onClick={() => setMenuOpen(false)}>22-Site Record</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </motion.div>
      )}

      {/* HERO SECTION */}
      <section
        id="home"
        className="h-screen relative flex items-center justify-center"
      >
        <img
          src={MEP_IMAGES.heroBg}
          alt="MEP Engineering & Infrastructure"
          className="absolute inset-0 w-full h-full object-cover scale-105"
        />

        <div className="absolute inset-0 bg-black/80"></div>

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 text-center px-6"
        >
          <p className="uppercase tracking-[6px] text-xs md:text-sm mb-6 text-gray-300">
            Electrical • Plumbing • HVAC Execution
          </p>

          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-white via-gray-200 to-gray-500 bg-clip-text text-transparent leading-tight max-w-4xl mx-auto">
            Turnkey MEP Contracting & Building Services Engineering
          </h1>

          <div className="mt-10 flex justify-center gap-5 flex-wrap">
            <a
              href="#projects"
              className="bg-white text-black px-8 py-4 rounded-full font-semibold hover:scale-105 duration-300"
            >
              Explore MEP Projects
            </a>

            <a
              href="#contact"
              className="border border-white px-8 py-4 rounded-full hover:scale-105 duration-300"
            >
              Submit BOQ / Inquiry
            </a>
          </div>
        </motion.div>
      </section>

      {/* TRUST STRIP */}
      <section className="py-10 border-y border-white/10 bg-black">
        <div className="max-w-7xl mx-auto overflow-hidden">
          <div className="flex gap-16 whitespace-nowrap text-gray-400 uppercase tracking-[5px] text-xs md:text-sm animate-pulse">
            <span>LT PANELS & RISING MAINS</span>
            <span>ARMORED CABLING & CABLE TRAYS</span>
            <span>CPVC / UPVC & SWV PLUMBING</span>
            <span>VRV / VRF & DUCTED HVAC</span>
            <span>LOAD AUDITS & MEGGER TESTING</span>
            <span>HYDRO-STATIC PRESSURE VERIFIED</span>
          </div>
        </div>
      </section>

      {/* CORE MEP SERVICES (ELECTRICAL, PLUMBING, HVAC) */}
      <section id="services" className="py-32 px-6">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto"
        >
          <p className="uppercase tracking-[5px] text-gray-500 mb-4">
            Core Engineering Disciplines
          </p>

          <h2 className="text-4xl md:text-6xl font-bold mb-16">
            MEP Execution Scope
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {/* 01 ELECTRICAL */}
            <div className="bg-white/[0.03] hover:bg-white/[0.06] duration-500 rounded-3xl border border-white/10 overflow-hidden flex flex-col">
              <img
                src={MEP_IMAGES.electricalPanel}
                alt="Electrical Panels & Power Distribution"
                className="w-full h-56 object-cover"
              />
              <div className="p-8 md:p-10 flex-1">
                <span className="text-xs uppercase tracking-[3px] text-gray-400">
                  01 / Power & Distribution
                </span>
                <h3 className="text-2xl font-bold mt-2 mb-5">
                  Electrical Systems
                </h3>
                <p className="text-gray-400 leading-8 text-sm md:text-base">
                  LT panel erection, meter room dressing, rising mains,
                  perforated cable tray networks, heavy armored cabling,
                  copper/GI earthing pits, critical-load segregation, and
                  Megger insulation testing.
                </p>
              </div>
            </div>

            {/* 02 PLUMBING */}
            <div className="bg-white/[0.03] hover:bg-white/[0.06] duration-500 rounded-3xl border border-white/10 overflow-hidden flex flex-col">
              <img
                src={MEP_IMAGES.plumbingPiping}
                alt="Plumbing Risers & Utility Piping"
                className="w-full h-56 object-cover"
              />
              <div className="p-8 md:p-10 flex-1">
                <span className="text-xs uppercase tracking-[3px] text-gray-400">
                  02 / PHE & Utility Piping
                </span>
                <h3 className="text-2xl font-bold mt-2 mb-5">
                  Plumbing & Drainage
                </h3>
                <p className="text-gray-400 leading-8 text-sm md:text-base">
                  CPVC/UPVC water supply risers, SWV soil & waste drainage
                  stacks, hydro-pneumatic pump room piping, basement utility
                  line rerouting, and hydro-static pressure testing.
                </p>
              </div>
            </div>

            {/* 03 HVAC */}
            <div className="bg-white/[0.03] hover:bg-white/[0.06] duration-500 rounded-3xl border border-white/10 overflow-hidden flex flex-col">
              <img
                src={MEP_IMAGES.hvacDucting}
                alt="HVAC Ducting & Climate Control"
                className="w-full h-56 object-cover"
              />
              <div className="p-8 md:p-10 flex-1">
                <span className="text-xs uppercase tracking-[3px] text-gray-400">
                  03 / Climate & Ventilation
                </span>
                <h3 className="text-2xl font-bold mt-2 mb-5">
                  HVAC & Ventilation
                </h3>
                <p className="text-gray-400 leading-8 text-sm md:text-base">
                  VRV/VRF outdoor & indoor unit installations, GI/PI ducting
                  fabrication with acoustic/thermal insulation, chilled water
                  piping, fresh-air exhaust systems, and airflow balancing.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* FLAGSHIP CASE STUDIES */}
      <section id="projects" className="py-32 px-6 bg-[#111111]">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto"
        >
          <div className="flex justify-between items-end mb-16 flex-wrap gap-6">
            <div>
              <p className="uppercase tracking-[5px] text-gray-500 mb-4">
                Flagship Case Studies
              </p>
              <h2 className="text-4xl md:text-6xl font-bold">
                Featured MEP Executions
              </h2>
            </div>

            <p className="max-w-xl text-gray-400 leading-8">
              Commercial, healthcare, industrial, and high-rise MEP
              installations delivered with strict statutory compliance and
              documented testing outcomes.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {FLAGSHIP_PROJECTS.map((project) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="group bg-white/[0.02] border border-white/10 rounded-[30px] overflow-hidden flex flex-col justify-between hover:border-white/25 transition duration-500"
              >
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-black/40 to-transparent" />

                  <div className="absolute top-5 left-5 right-5 flex justify-between items-start gap-3">
                    <span className="bg-black/80 backdrop-blur-md border border-white/15 text-xs uppercase tracking-[2px] px-4 py-2 rounded-full text-gray-200">
                      {project.sector}
                    </span>
                    <span className="bg-white text-black font-bold text-xs px-3.5 py-2 rounded-full">
                      #{project.id}
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-6 right-6">
                    <p className="text-xs uppercase tracking-[3px] text-gray-300 mb-1">
                      {project.location}
                    </p>
                    <h3 className="text-2xl md:text-3xl font-bold text-white">
                      {project.title}
                    </h3>
                  </div>
                </div>

                <div className="p-6 md:p-8 flex-1 flex flex-col justify-between gap-6">
                  <div>
                    <p className="text-xs uppercase tracking-[3px] text-gray-500 mb-2">
                      Scope of Work
                    </p>
                    <p className="text-gray-300 text-sm md:text-base leading-7">
                      {project.scope}
                    </p>
                  </div>

                  <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-5">
                    <p className="text-xs uppercase tracking-[3px] text-emerald-400 font-semibold mb-2">
                      Key Deliverable
                    </p>
                    <p className="text-gray-200 text-sm leading-6">
                      {project.deliverable}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* COMPLETE 22-SITE MUMBAI TRACK RECORD */}
      <section id="track-record" className="py-32 px-6 bg-black border-t border-white/10">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="uppercase tracking-[5px] text-gray-500 mb-4">
                Verified Portfolio Directory
              </p>
              <h2 className="text-4xl md:text-5xl font-bold">
                22-Site Mumbai Track Record
              </h2>
            </div>

            <p className="text-gray-400 text-sm uppercase tracking-[3px]">
              Showing {filteredProjects.length} of {TRACK_RECORD.length} Sites
            </p>
          </div>

          <div className="flex flex-wrap gap-3 mb-12">
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setActiveFilter(tab)}
                  className={`px-6 py-3 rounded-full text-xs md:text-sm uppercase tracking-[2px] font-medium transition duration-300 border ${
                    isActive
                      ? "bg-white text-black border-white font-semibold"
                      : "bg-white/[0.03] text-gray-400 border-white/10 hover:border-white/30 hover:text-white"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          <div className="overflow-x-auto rounded-3xl border border-white/10 bg-[#111111]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-gray-400 text-xs uppercase tracking-[3px] bg-white/[0.02]">
                  <th className="py-5 px-6">#</th>
                  <th className="py-5 px-6">Project / Client Name</th>
                  <th className="py-5 px-6">Location</th>
                  <th className="py-5 px-6">Sector</th>
                  <th className="py-5 px-6">Primary MEP Scope</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-sm md:text-base">
                {filteredProjects.map((site, index) => (
                  <tr
                    key={site.name}
                    className="hover:bg-white/[0.04] transition duration-200"
                  >
                    <td className="py-5 px-6 text-gray-500 font-mono text-xs">
                      {String(index + 1).padStart(2, "0")}
                    </td>
                    <td className="py-5 px-6 font-semibold text-white">
                      {site.name}
                    </td>
                    <td className="py-5 px-6 text-gray-400">
                      {site.location}
                    </td>
                    <td className="py-5 px-6">
                      <span className="inline-block bg-white/[0.06] border border-white/10 text-gray-300 text-xs px-3.5 py-1.5 rounded-full">
                        {site.sector}
                      </span>
                    </td>
                    <td className="py-5 px-6 text-gray-300">
                      {site.scope}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </section>

      {/* STATS */}
      <section className="py-28 px-6 border-t border-white/10">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10"
        >
          <div>
            <h2 className="text-5xl md:text-6xl font-bold mb-4">22+</h2>
            <p className="text-gray-400 uppercase tracking-[3px] text-xs md:text-sm">
              Mumbai Sites Executed
            </p>
          </div>

          <div>
            <h2 className="text-5xl md:text-6xl font-bold mb-4">100%</h2>
            <p className="text-gray-400 uppercase tracking-[3px] text-xs md:text-sm">
              Megger & Hydro-Test Verified
            </p>
          </div>

          <div>
            <h2 className="text-5xl md:text-6xl font-bold mb-4">Zero</h2>
            <p className="text-gray-400 uppercase tracking-[3px] text-xs md:text-sm">
              Downtime Hospital Upgrades
            </p>
          </div>

          <div>
            <h2 className="text-5xl md:text-6xl font-bold mb-4">24/7</h2>
            <p className="text-gray-400 uppercase tracking-[3px] text-xs md:text-sm">
              Site & PMC Coordination
            </p>
          </div>
        </motion.div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-32 px-6 bg-black">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto"
        >
          <p className="uppercase tracking-[5px] text-gray-500 mb-4">
            Engineering Feedback
          </p>

          <h2 className="text-4xl md:text-6xl font-bold mb-16">
            Trusted By Consultants & Clients
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/[0.03] hover:-translate-y-2 hover:bg-white/[0.06] duration-500 p-10 rounded-3xl border border-white/10">
              <p className="text-gray-300 leading-8 mb-8">
                “Seamless electrical panel installation, neat cable tray
                dressing, and on-time testing & commissioning throughout our
                facility project.”
              </p>
              <div>
                <h3 className="font-bold text-lg">Mr. Sameem</h3>
                <p className="text-gray-500 text-sm mt-1">
                  Commercial Office Infrastructure
                </p>
              </div>
            </div>

            <div className="bg-white/[0.03] hover:-translate-y-2 hover:bg-white/[0.06] duration-500 p-10 rounded-3xl border border-white/10">
              <p className="text-gray-300 leading-8 mb-8">
                “Strong technical command over three-phase load balancing,
                rising mains, and statutory compliance. Reliable team for
                complex MEP scopes.”
              </p>
              <div>
                <h3 className="font-bold text-lg">Mr. Vinayak Patade</h3>
                <p className="text-gray-500 text-sm mt-1">
                  MEP & Facility Operations
                </p>
              </div>
            </div>

            <div className="bg-white/[0.03] hover:-translate-y-2 hover:bg-white/[0.06] duration-500 p-10 rounded-3xl border border-white/10">
              <p className="text-gray-300 leading-8 mb-8">
                “Well-coordinated plumbing risers, concealed electrical wiring,
                and zero-snag handover within committed timelines.”
              </p>
              <div>
                <h3 className="font-bold text-lg">Mr. Arun Kamani</h3>
                <p className="text-gray-500 text-sm mt-1">
                  Residential MEP Execution
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* MEP GALLERY */}
      <section className="py-32 px-6 bg-[#111111]">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto"
        >
          <p className="uppercase tracking-[5px] text-gray-500 mb-4">
            MEP Systems Showcase
          </p>

          <h2 className="text-4xl md:text-6xl font-bold mb-16">
            Engineered Installations
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="overflow-hidden rounded-[30px] md:col-span-2 cursor-pointer relative group">
              <img
                src={MEP_IMAGES.electricalPanel}
                alt="LT Switchgear & Distribution Panels"
                onClick={() => setSelectedImage(MEP_IMAGES.electricalPanel)}
                className="w-full h-[500px] object-cover group-hover:scale-105 duration-700"
              />
              <span className="absolute bottom-5 left-6 bg-black/80 px-4 py-2 rounded-full text-xs uppercase tracking-[2px]">
                LT Switchgear & DB Termination
              </span>
            </div>

            <div className="overflow-hidden rounded-[30px] cursor-pointer relative group">
              <img
                src={MEP_IMAGES.cableTray}
                alt="Overhead Cable Trays & Conduits"
                onClick={() => setSelectedImage(MEP_IMAGES.cableTray)}
                className="w-full h-[500px] object-cover group-hover:scale-105 duration-700"
              />
              <span className="absolute bottom-5 left-6 bg-black/80 px-4 py-2 rounded-full text-xs uppercase tracking-[2px]">
                Structured Cable Trays
              </span>
            </div>

            <div className="overflow-hidden rounded-[30px] cursor-pointer relative group">
              <img
                src={MEP_IMAGES.hvacDucting}
                alt="HVAC Ducting & Insulation"
                onClick={() => setSelectedImage(MEP_IMAGES.hvacDucting)}
                className="w-full h-[400px] object-cover group-hover:scale-105 duration-700"
              />
              <span className="absolute bottom-5 left-6 bg-black/80 px-4 py-2 rounded-full text-xs uppercase tracking-[2px]">
                GI Ducting & HVAC Networks
              </span>
            </div>

            <div className="overflow-hidden rounded-[30px] md:col-span-2 cursor-pointer relative group">
              <img
                src={MEP_IMAGES.plumbingPiping}
                alt="Plumbing Risers & Manifolds"
                onClick={() => setSelectedImage(MEP_IMAGES.plumbingPiping)}
                className="w-full h-[400px] object-cover group-hover:scale-105 duration-700"
              />
              <span className="absolute bottom-5 left-6 bg-black/80 px-4 py-2 rounded-full text-xs uppercase tracking-[2px]">
                PHE Water Supply & Riser Piping
              </span>
            </div>

            <div className="overflow-hidden rounded-[30px] md:col-span-3 cursor-pointer relative group">
              <img
                src={MEP_IMAGES.pumpRoom}
                alt="Utility Plant & Pump Room Piping"
                onClick={() => setSelectedImage(MEP_IMAGES.pumpRoom)}
                className="w-full h-[450px] object-cover group-hover:scale-105 duration-700"
              />
              <span className="absolute bottom-5 left-6 bg-black/80 px-4 py-2 rounded-full text-xs uppercase tracking-[2px]">
                Utility Plant & Hydro-Pneumatic Piping
              </span>
            </div>
          </div>
        </motion.div>
      </section>

      <GoogleReviews />

      {/* SYSTEM UPGRADES & RETROFITS */}
      <section className="py-32 px-6 bg-black">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto"
        >
          <p className="uppercase tracking-[5px] text-gray-500 mb-4">
            System Upgrades & Retrofits
          </p>

          <h2 className="text-4xl md:text-6xl font-bold mb-16">
            Legacy vs. Upgraded MEP
          </h2>

          <div className="grid md:grid-cols-2 gap-10">
            <div className="relative overflow-hidden rounded-[30px]">
              <img
                src={MEP_IMAGES.legacySetup}
                alt="Legacy Utility & Wiring Condition"
                className="w-full h-[480px] object-cover"
              />
              <div className="absolute top-6 left-6 bg-black/85 px-5 py-2 rounded-full text-xs md:text-sm uppercase tracking-[3px]">
                Legacy Utility Setup
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[30px]">
              <img
                src={MEP_IMAGES.switchgear}
                alt="Commissioned MEP Infrastructure"
                className="w-full h-[480px] object-cover"
              />
              <div className="absolute top-6 left-6 bg-white text-black px-5 py-2 rounded-full text-xs md:text-sm uppercase tracking-[3px] font-semibold">
                Commissioned & Tested MEP
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-32 px-6 bg-[#111111]">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <p className="uppercase tracking-[5px] text-gray-500 mb-5">
            Project Inquiries & BOQ Requests
          </p>

          <h2 className="text-4xl md:text-6xl font-bold leading-tight mb-10">
            Let’s Engineer Your Next Project
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto leading-8 mb-12">
            Electrical contracting, plumbing risers, and HVAC installations for
            commercial, industrial, healthcare, and high-rise residential
            projects across Mumbai.
          </p>

          <div className="flex justify-center gap-5 flex-wrap">
            <a
              href="https://wa.me/917208201077"
              className="bg-white text-black px-8 py-4 rounded-full font-semibold hover:scale-105 duration-300"
            >
              WhatsApp Technical Team
            </a>

            <a
              href="mailto:info@kksprojects.co.in"
              className="border border-white px-8 py-4 rounded-full hover:scale-105 duration-300"
            >
              Send BOQ / Tender
            </a>
          </div>

          <form
            action="https://formspree.io/f/xojbjvnq"
            method="POST"
            className="grid gap-6 mt-16 text-left"
          >
            <input
              type="text"
              name="name"
              placeholder="Full Name / Organization"
              required
              className="bg-white/5 border border-white/10 rounded-2xl px-6 py-5 outline-none focus:border-white duration-300"
            />

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              required
              className="bg-white/5 border border-white/10 rounded-2xl px-6 py-5 outline-none focus:border-white duration-300"
            />

            <input
              type="text"
              name="project"
              placeholder="MEP Scope (e.g., Electrical, Plumbing, HVAC, Turnkey MEP)"
              className="bg-white/5 border border-white/10 rounded-2xl px-6 py-5 outline-none focus:border-white duration-300"
            />

            <input
              type="text"
              name="location"
              placeholder="Site Location"
              className="bg-white/5 border border-white/10 rounded-2xl px-6 py-5 outline-none focus:border-white duration-300"
            />

            <textarea
              name="message"
              placeholder="Share project specifications, connected load (kW/kVA), tonnage, or SQFT area"
              rows="6"
              required
              className="bg-white/5 border border-white/10 rounded-2xl px-6 py-5 outline-none focus:border-white duration-300"
            ></textarea>

            <button
              type="submit"
              className="bg-white text-black rounded-full py-5 font-semibold hover:scale-105 duration-300"
            >
              Submit MEP Inquiry
            </button>
          </form>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="py-16 px-6 border-t border-white/10">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-10"
        >
          <div>
            <img
              src={logo}
              alt="KKS Projects"
              className="h-14 object-contain mb-4"
            />

            <p className="text-gray-500 max-w-md leading-7">
              Electrical, Plumbing, and HVAC contractors delivering safe,
              tested, and compliant building services across Mumbai.
            </p>
          </div>

          <div className="flex gap-16 flex-wrap">
            <div>
              <h3 className="font-semibold mb-5 uppercase tracking-[3px] text-sm">
                Navigation
              </h3>
              <div className="flex flex-col gap-3 text-gray-400">
                <a href="#home">Home</a>
                <a href="#services">MEP Services</a>
                <a href="#projects">Case Studies</a>
                <a href="#track-record">22-Site Record</a>
                <a href="#contact">Contact</a>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-5 uppercase tracking-[3px] text-sm">
                Contact
              </h3>
              <div className="flex flex-col gap-3 text-gray-400">
                <p>+91 7208201077</p>
                <p>info@kksprojects.co.in</p>
                <p>Parel & Lalbaug, Mumbai, India</p>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="border-t border-white/10 mt-16 pt-8 text-gray-500 text-sm text-center">
          © 2026 KKS Projects. All rights reserved.
        </div>
      </footer>

      {/* IMAGE MODAL */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/95 z-[999] flex items-center justify-center p-6"
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-8 right-8 text-5xl"
          >
            <HiX />
          </button>

          <img
            src={selectedImage}
            alt="Project Preview"
            className="max-w-full max-h-full rounded-[20px]"
          />
        </motion.div>
      )}

      {/* FLOATING SOCIAL / WHATSAPP */}
      <a
        href="https://instagram.com/kks_projects"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-28 right-6 bg-gradient-to-tr from-pink-500 via-red-500 to-yellow-500 w-16 h-16 rounded-full flex items-center justify-center text-3xl shadow-2xl z-50 hover:scale-110 duration-300"
      >
        <FaInstagram />
      </a>

      <a
        href="https://wa.me/917208201077"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 w-16 h-16 rounded-full flex items-center justify-center text-3xl shadow-2xl z-50 hover:scale-110 duration-300"
      >
        <FaWhatsapp />
      </a>
    </div>
  );
}

export default App;