"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiMenu, FiX } from "react-icons/fi";

export default function Navbar() {
  const pathname = usePathname();
  const showNavbar = ["/", "/generate"].includes(pathname);

  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const SHOW_THRESHOLD = 100;

  useEffect(() => {
    let ticking = false;

    const controlNavbar = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (window.scrollY < SHOW_THRESHOLD) {
            setIsVisible(true);
          } else if (window.scrollY > lastScrollY) {
            setIsVisible(false);
          } else {
            setIsVisible(true);
          }
          setLastScrollY(window.scrollY);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", controlNavbar);
    return () => window.removeEventListener("scroll", controlNavbar);
  }, [lastScrollY]);

  useEffect(() => {
  if (menuOpen) {
    // Disable scrolling
    document.body.style.overflow = "hidden";
  } else {
    // Enable scrolling
    document.body.style.overflow = "auto";
  }
}, [menuOpen]);


  return (
    <>
      {showNavbar && (
        <header
          className={`fixed left-0 right-0 px-4 sm:px-4 md:px-0 w-full md:w-[90vw] mx-auto z-50 transition-transform duration-700 ${
            isVisible ? "translate-y-0" : "-translate-y-full"
          }`}
        >
          {/* Navbar container */}
          <div className="relative w-full max-w-[1280px] mx-auto flex items-center justify-between bg-white rounded-full md:shadow-sm px-7 py-4 gap-7 mt-8 z-50">
            {/* Logo */}
            <Link href="/" className="flex items-center">
              {/* Desktop Logo */}
              <img
                src="https://cdn.prod.website-files.com/666255f7f2126f4e8cec6f8f/66634daccb34e6d65a41c76d_download.svg"
                alt="Desktop Logo"
                className="h-6 w-auto sm:block hidden"
              />
              {/* Mobile Logo */}
              <img
                src="https://cdn.prod.website-files.com/666255f7f2126f4e8cec6f8f/666b48ad59add9f2777bb76f_download-2.svg" // replace with your mobile logo URL
                alt="Mobile Logo"
                className="h-6 w-auto block sm:hidden"
              />
            </Link>

            {/* Nav Links - hidden on small screens */}
            <nav className="hidden md:flex justify-start items-center mr-auto gap-3">
              {["Products", "Templates", "Marketplace", "Learn", "Pricing"].map(
                (item) => (
                  <Link
                    key={item}
                    href="#"
                    className="text-gray-800 px-3 py-2 rounded-md hover:bg-gray-100"
                  >
                    {item}
                  </Link>
                )
              )}
            </nav>

            {/* Buttons + Hamburger */}
            <div className="flex items-center space-x-1 relative z-50">
              <Link
                href="#"
                className="md:px-5 md:py-4 rounded-sm bg-gray-300 font-bold hover:bg-gray-200 text-sm md:text-base px-3 py-3"
              >
                Log in
              </Link>
              <Link
                href="#"
                className="md:px-6 md:py-4 rounded-full bg-gray-900 text-white hover:bg-black text-sm md:text-base py-3 px-4"
              >
                Sign up free
              </Link>

              {/* Hamburger Button */}
              <button
                className="md:hidden ml-2 text-2xl focus:outline-none"
                onClick={() => setMenuOpen(!menuOpen)}
              >
                {menuOpen ? <FiX /> : <FiMenu />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {menuOpen && (
            <div className={`fixed top-0 left-0 w-full h-[11448px] border-1 bg-white z-40 transform transition-transform duration-300 ${menuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
              <div className="flex flex-col pt-40 px-7 gap-4">
                {[
                  "Products",
                  "Templates",
                  "Marketplace",
                  "Learn",
                  "Pricing",
                ].map((item) => (
                  <Link
                    key={item}
                    href="#"
                    className="py-4 text-lg font-semibold"
                    onClick={() => setMenuOpen(false)}
                  >
                    {item}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </header>
      )}
    </>
  );
}
