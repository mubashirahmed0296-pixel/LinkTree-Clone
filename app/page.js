"use client";
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import localFont from "next/font/local";
// import { Link } from "lucide-react";
import Link from "next/link";
import { FaLinkedinIn, FaGithub, FaInstagram, FaTiktok } from "react-icons/fa";

const poppins = localFont({
  src: "./fonts/Poppins-ExtraBold.ttf",
  variable: "--font-poppins",
  weight: "100 900",
});
const medium = localFont({
  src: "./fonts/Poppins-Medium.ttf",
  variable: "--font-poppins",
  weight: "500",
});

export default function Home() {
  const router = useRouter();
  const [text, setText] = useState("");

  const createTree = () => {
    router.push(`/generate?handle=${text}`);
  };

  return (
    <main className="overflow-x-hidden">
      <section className="bg-[#254f1a] min-h-[70vh] flex items-center justify-center pt-[160px] md:pt-[160px] pb-20">
        <div className="grid md:grid-cols-2 items-center w-full max-w-[1080px] gap-6 md:gap-12 px-7 md:pt-10">
          <div className="flex flex-col gap-1">
            <p
              className={`text-[#d2e823]  font-bold text-4xl md:text-7xl ${poppins.className}`}
            >
              Everything you{" "}
            </p>
            <p
              className={`text-[#d2e823] font-bold text-4xl md:text-7xl ${poppins.className}`}
            >
              are. In one,
            </p>
            <p
              className={`text-[#d2e823] font-bold text-4xl md:text-7xl ${poppins.className}`}
            >
              simple link in bio.
            </p>
            <p
              className={`text-white text-sm text-left my-4 ${medium.className}`}
            >
              Join 70M+ people using Linktree for their link in bio. One link to
              help you share everything you create, curate and sell from your
              Instagram, TikTok, Twitter, YouTube and other social media
              profiles.
            </p>

            <div className="input flex flex-col sm:flex-row gap-3 items-start">
              <div className="relative flex-1">
                <span className="font-bold absolute left-2 top-1/2 -translate-y-1/2 text-gray-500">
                  linktr.ee/
                </span>
                <input
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  className="pl-[74px] pr-2 py-4 rounded-md bg-white border border-gray-300 focus:outline-green-800 w-full font-bold text-gray-500"
                  type="text"
                />
              </div>

              <button
                onClick={createTree}
                className="bg-pink-300 rounded-full px-4 py-4 font-semibold "
              >
                Claim your Bittree
              </button>
            </div>
          </div>

          {/* Right image section */}
          <div className="flex items-center justify-center">
            <img
              src="/home.png"
              alt="homepage image"
              className="w-full h-auto"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#e9c0e9] min-h-[30vh] flex items-center justify-center pt-20 pb-20">
        <div className="grid md:grid-cols-2 items-center w-full max-w-[1080px] gap-12 px-7">
          {/* Left text section */}
          <div className="flex flex-col gap-1">
            <p
              className={`text-[#502274] font-bold text-4xl md:text-5xl ${poppins.className}`}
            >
              Create and{" "}
            </p>
            <p
              className={`text-[#502274] font-bold text-4xl md:text-5xl ${poppins.className}`}
            >
              customize your
            </p>
            <p
              className={`text-[#502274]  font-bold text-4xl md:text-5xl ${poppins.className}`}
            >
              Linktree in minutes
            </p>

            <p className={`text-black text-sm my-5 ${medium.className}`}>
              Connect your TikTok, Instagram, Twitter, website, store, videos,
              music, podcast, events and more. It all comes together in a link
              in bio landing page designed to convert.
            </p>

            <div className="input flex-col gap-2">
              <button
                onClick={createTree}
                className="bg-[#502274] rounded-full px-5 py-5 font-semibold text-white cursor-pointer"
              >
                Get started for free
              </button>
            </div>
          </div>

          {/* Right image section */}
          <div className="flex items-center justify-center">
            <img
              src="/first.png"
              alt="homepage image"
              className="w-full h-auto"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#780016] min-h-[30vh] flex items-center justify-center pt-20 pb-20">
        <div className="grid md:grid-cols-2 items-center w-full max-w-[1080px] gap-12 px-7">
          {/* Left text section */}
          <div className="flex flex-col gap-1">
            <p
              className={`text-[#e9c0e9] font-bold text-4xl md:text-5xl ${poppins.className}`}
            >
              Share your Linktree{" "}
            </p>
            <p
              className={`text-[#e9c0e9] font-bold text-4xl md:text-5xl ${poppins.className}`}
            >
              from your Instagram,
            </p>
            <p
              className={`text-[#e9c0e9]  font-bold text-4xl md:text-5xl ${poppins.className}`}
            >
              TikTok, Twitter and other bios
            </p>

            <p className={`text-white text-sm my-5 ${medium.className}`}>
              Connect your TikTok, Instagram, Twitter, website, store, videos,
              music, podcast, events and more. It all comes together in a link
              in bio landing page designed to convert.
            </p>

            <div className="input flex-col gap-2">
              <button
                onClick={createTree}
                className="bg-[#e9c0e9] rounded-full px-5 py-5 font-semibold text-black cursor-pointer"
              >
                Get started for free
              </button>
            </div>
          </div>

          {/* Right image section */}
          <div className="flex items-center justify-center">
            <img
              src="/fourth.png"
              alt="homepage image"
              className="w-full h-auto"
            />
          </div>
        </div>
      </section>
      <section className="bg-[#e8efd6] min-h-[30vh] flex items-center justify-center pt-20 pb-20">
        <div className="grid md:grid-cols-2 items-center w-full max-w-[1080px] gap-12 px-7">
          {/* Left text section */}
          <div className="flex flex-col gap-1">
            <p
              className={`text-black font-bold text-4xl md:text-5xl ${poppins.className}`}
            >
              Analyze your{" "}
            </p>
            <p
              className={`text-black font-bold text-4xl md:text-5xl ${poppins.className}`}
            >
              audience and keep
            </p>
            <p
              className={`text-black  font-bold text-4xl md:text-5xl ${poppins.className}`}
            >
              your followers engaged
            </p>

            <p className={`text-black text-sm my-5 ${medium.className}`}>
              Track your engagement over time, monitor revenue and learn what’s
              converting your audience. Make informed updates on the fly to keep
              them coming back.
            </p>

            <div className="input flex-col gap-2">
              <button
                onClick={createTree}
                className="bg-[#e9c0e9] rounded-full px-5 py-5 font-semibold text-black cursor-pointer"
              >
                Get started for free
              </button>
            </div>
          </div>

          {/* Right image section */}
          <div className="flex items-center justify-center">
            <img
              src="/fourth.png"
              alt="homepage image"
              className="w-full h-auto"
            />
          </div>
        </div>
      </section>

      <footer className="relative bg-[#502274] py-14 pt-14 pb-4 flex flex-col justify-center items-center overflow-hidden">
        {/* Decorative Image behind both purple and white */}
        <img
          src="/banda.svg"
          alt=""
          className="absolute z-0 rotate-[20.42deg] top-3 left-4 w-[410px] pointer-events-none opacity-50"
        />

        {/* Purple Section */}
        <div className="flex flex-col items-center gap-6 mt-10 z-20">
          <p
            className={`text-[#e9c0e9] font-bold text-4xl sm:text-5xl text-center leading-tight ${poppins.className}`}
          >
            Jumpstart your corner of the <br /> internet today
          </p>

          <div className="input flex flex-col sm:flex-row gap-3 items-center">
              <div className="relative flex-1">
                <span className="font-bold absolute left-2 top-1/2 -translate-y-1/2 text-gray-500">
                  linktr.ee/
                </span>
                <input
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  className="pl-[74px] pr-2 py-4 rounded-md bg-white border border-gray-300 w-full font-bold text-gray-500"
                  type="text"
                />
              </div>

              <button
                onClick={createTree}
                className="bg-[#d2e823] rounded-full px-4 py-4 font-semibold "
              >
                Claim your Bittree
              </button>
            </div>
        </div>

        {/* White Box Container */}
        <div className="bg-white rounded-3xl shadow-lg w-[90%] max-w-7xl px-12 py-14 mt-12 relative z-20">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-gray-700">
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>
                  <Link href="/">The Linktree Blog</Link>
                </li>
                <li>
                  <Link href="/">Engineering Blog</Link>
                </li>
                <li>
                  <Link href="/">Marketplace</Link>
                </li>
                <li>
                  <Link href="/">What&apos;s New</Link>
                </li>
                <li>
                  <Link href="/">About</Link>
                </li>
                <li>
                  <Link href="/">Press</Link>
                </li>
                <li>
                  <Link href="/">Careers</Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Community</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>
                  <Link href="/">Link in Bio</Link>
                </li>
                <li>
                  <Link href="/">Social Good</Link>
                </li>
                <li>
                  <Link href="/">Contact</Link>
                </li>
                <li>
                  <Link href="/">Linktree for Enterprise</Link>
                </li>
                <li>
                  <Link href="/">2023 Creator Report</Link>
                </li>
                <li>
                  <Link href="/">Charities</Link>
                </li>
                <li>
                  <Link href="/">Explore Templates</Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>
                  <Link href="/">Help Topics</Link>
                </li>
                <li>
                  <Link href="/">Getting Started</Link>
                </li>
                <li>
                  <Link href="/">Features & How-Tos</Link>
                </li>
                <li>
                  <Link href="/">FAQs</Link>
                </li>
                <li>
                  <Link href="/">Report a Violation</Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Trust & Legal</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>
                  <Link href="/">Terms & Conditions</Link>
                </li>
                <li>
                  <Link href="/">Privacy Notice</Link>
                </li>
                <li>
                  <Link href="/">Cookie Notice</Link>
                </li>
                <li>
                  <Link href="/">Trust Center</Link>
                </li>
                <li>
                  <Link href="/">Transparency Report</Link>
                </li>
                <li>
                  <Link href="/">Law Enforcement Access Policy</Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-md content-between pt-12">
            <Link
              href="/login"
              className="px-5 py-4 rounded-sm bg-gray-300 font-bold hover:bg-gray-200"
            >
              Log in
            </Link>
            <Link
              href="/generate"
              className="px-7 py-4 rounded-full font-bold bg-[#d2e823] text-black hover:bg-[#c2d33f]"
            >
              Get started for free
            </Link>

            <div className="flex gap-3 ml-auto">
              <Link href="#" className="bg-black p-3 rounded-full">
                <FaLinkedinIn className="text-white" size={30} />
              </Link>
              <Link href="#" className="bg-black p-3 rounded-full">
                <FaGithub className="text-white" size={30} />
              </Link>
              <Link href="#" className="bg-black p-3 rounded-full">
                <FaInstagram className="text-white" size={30} />
              </Link>
              <Link href="#" className="bg-black p-3 rounded-full">
                <FaTiktok className="text-white" size={30} />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="mt-8 text-gray-300 text-xs text-center opacity-80 z-20">
          © {new Date().getFullYear()} All rights reserved • Made by Huzaifa •
          Built with ❤️ using Curious Mind
        </div>
      </footer>
    </main>
  );
}
