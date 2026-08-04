import { useState } from "react";
import { Menu, X, Download } from "lucide-react";
import logo from "../../assets/images/logo4.png";

const APK_URL =
  "https://github.com/Subhamkumar152002/SeatMate1.0.0/releases/download/v1.0.0/SeatMate.apk";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">

      <div className="max-w-[1280px] mx-auto h-20 px-5 flex items-center justify-between">

        {/* ================= Logo ================= */}

        <a href="#" className="flex items-center gap-3">

          <img
            src={logo}
            alt="SeatMate Logo"
            className="w-12 h-12 rounded-full object-cover"
          />

          <div>

            <h1 className="text-3xl font-extrabold leading-none text-slate-900">
              Seat<span className="text-blue-600">Mate</span>
            </h1>

            <p className="text-xs text-gray-500 mt-1">
              Travel Together, Travel Better
            </p>

          </div>

        </a>

        {/* ================= Desktop Right ================= */}

        <div className="hidden md:flex items-center ml-auto gap-8">

          <a
            href="#"
            className="font-medium text-slate-700 hover:text-blue-600 transition"
          >
            Home
          </a>

          <a
            href="#features"
            className="font-medium text-slate-700 hover:text-blue-600 transition"
          >
            Features
          </a>

          <a
            href={APK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="
              flex
              items-center
              gap-2
              bg-blue-600
              hover:bg-blue-700
              text-white
              px-6
              h-11
              rounded-xl
              font-semibold
              shadow-md
              transition
            "
          >
            <Download size={18} />
            Download APK
          </a>

        </div>

        {/* ================= Mobile Menu Button ================= */}

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-slate-800"
        >
          {isOpen ? <X size={30} /> : <Menu size={30} />}
        </button>

      </div>

      {/* ================= Mobile Menu ================= */}

      <div
        className={`
          md:hidden
          overflow-hidden
          bg-white
          transition-all
          duration-300
          ${
            isOpen
              ? "max-h-80 border-t border-gray-200"
              : "max-h-0"
          }
        `}
      >

        <div className="px-5 py-5 flex flex-col gap-5">

          <a
            href="#"
            onClick={() => setIsOpen(false)}
            className="font-medium text-slate-700 hover:text-blue-600"
          >
            Home
          </a>

          <a
            href="#features"
            onClick={() => setIsOpen(false)}
            className="font-medium text-slate-700 hover:text-blue-600"
          >
            Features
          </a>

          <a
            href={APK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="
              flex
              items-center
              justify-center
              gap-2
              bg-blue-600
              hover:bg-blue-700
              text-white
              rounded-xl
              h-11
              font-semibold
              transition
            "
          >
            <Download size={18} />
            Download APK
          </a>

        </div>

      </div>

    </header>
  );
};

export default Navbar;