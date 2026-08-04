import {
  Download,
  TrainFront,
} from "lucide-react";

import hero from "../../assets/images/hero.png";

const APK_URL =
  "https://github.com/Subhamkumar152002/SeatMate1.0.0/releases/download/v1.0.0/SeatMate.apk";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-blue-50 to-blue-100 min-h-[90vh] flex items-center pt-12 lg:pt-20">

      {/* Background Blur */}

      <div className="absolute -top-32 -left-32 w-80 h-80 rounded-full bg-blue-200 blur-[120px] opacity-40"></div>

      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-sky-200 blur-[150px] opacity-30"></div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 w-full">

        <div className="grid lg:grid-cols-2 gap-14 lg:items-center">

          {/* ================= LEFT ================= */}

          <div className="lg:pl-12 xl:pl-16">

            {/* Badge */}

            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white border border-blue-100 shadow">

              <TrainFront
                size={18}
                className="text-blue-600"
              />

              <span className="font-semibold text-blue-600">
                Travel Together, Travel Better
              </span>

            </div>

            {/* Heading */}

            <h1 className="mt-8 text-5xl lg:text-7xl font-black leading-tight text-slate-900">

              Find Your

              <br />

              <span className="text-blue-600">
                Perfect SeatMate
              </span>

            </h1>

            {/* Description */}

            <p className="mt-7 text-lg leading-8 text-gray-600 max-w-xl">

              Connect with verified passengers travelling on the
              same route, share seats, split travel costs and
              make every train journey safer and smarter.

            </p>

            {/* Spacer */}

            <div className="h-8"></div>

            {/* Download Button */}

            <div className="ml-5 lg:ml-6">

              <a
                href={APK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  inline-flex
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
                  transition-all
                  duration-300
                  hover:shadow-lg
                "
              >

                <Download size={18} />

                Download APK

              </a>

            </div>

          </div>

          {/* ================= RIGHT ================= */}

          <div className="relative flex justify-end w-full overflow-visible">

            <img
              src={hero}
              alt="SeatMate Hero"
              className="
                object-contain
                transition-all
                duration-500

                w-full
                max-w-[420px]

                sm:max-w-[560px]
                md:max-w-[700px]

                lg:w-[120%]
                xl:w-[135%]
                2xl:w-[145%]

                lg:max-w-none

                lg:translate-x-40
                xl:translate-x-52
                2xl:translate-x-64
              "
            />

          </div>

        </div>

      </div>

    </section>
  );
};

export default Hero;