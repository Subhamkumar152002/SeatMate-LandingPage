import {
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

import logo from "../../assets/images/logo4.png";

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white pt-14 pb-6">

      <div className="max-w-[1280px] mx-auto px-6 lg:px-12">

        {/* ================= Main Footer ================= */}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 justify-items-center lg:pl-24">

          {/* ================= Left ================= */}

          <div className="max-w-[420px]">

            <div className="flex items-center gap-4">

              <img
                src={logo}
                alt="SeatMate Logo"
                className="w-16 h-16 rounded-full"
              />

              <div>

                <h2 className="text-4xl font-bold leading-none">
                  Seat
                  <span className="text-blue-500">
                    Mate
                  </span>
                </h2>

                <p className="text-gray-400 text-sm mt-2">
                  Travel Together, Travel Better
                </p>

              </div>

            </div>

            <p className="mt-6 text-gray-400 leading-8">

              SeatMate helps train passengers connect with verified
              travellers, share seats and make every journey safer,
              smarter and more comfortable.

            </p>

          </div>

          {/* ================= Right ================= */}

          <div className="w-full max-w-[340px]">

            <h3 className="text-4xl font-bold mb-8">
              Contact
            </h3>

            <div className="space-y-5">

              <div className="flex items-center gap-3">

                <Mail
                  size={20}
                  className="text-blue-400"
                />

                <span className="text-gray-300">
                  seatmatehelp@gmail.com
                </span>

              </div>

              <div className="flex items-center gap-3">

                <Phone
                  size={20}
                  className="text-blue-400"
                />

                <span className="text-gray-300">
                  +91 99398 31478
                </span>

              </div>

              <div className="flex items-center gap-3">

                <MapPin
                  size={20}
                  className="text-blue-400"
                />

                <span className="text-gray-300">
                  Bihar, India
                </span>

              </div>

            </div>

          </div>

        </div>

        

{/* ================= Bottom ================= */}

<div className="mt-14 pb-2">

  <p className="text-center lg:ml-16 text-gray-400 text-sm">
    © 2026 SeatMate. All Rights Reserved.
  </p>

</div>
      </div>

    </footer>
  );
};

export default Footer;