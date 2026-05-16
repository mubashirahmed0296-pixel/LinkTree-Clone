"use client";
export const dynamic = "force-dynamic";
import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useSearchParams } from "next/navigation";

export default function Generate() {
  const searchParams = useSearchParams();

  const [links, setLinks] = useState([{ link: "", linktext: "" }]);
  const [handle, sethandle] = useState(searchParams.get("handle"));
  const [pic, setpic] = useState("");
  const [desc, setdesc] = useState("");

  const handleChange = (index, link, linktext) => {
    setLinks((initialLinks) =>
      initialLinks.map((item, i) => (i == index ? { link, linktext } : item))
    );
  };

  const addLink = () => {
    setLinks([...links, { link: "", linktext: "" }]);
  };

  const submitLinks = async () => {
    if (!handle || handle.trim() === "") {
      toast.error("Please enter a handle!");
      return;
    }

    // Filter out empty links
    const validLinks = links.filter(
      (l) => l.link.trim() !== "" && l.linktext.trim() !== ""
    );

    const raw = JSON.stringify({
      links: links,
      handle: handle,
      pic: pic,
      desc: desc,
    });

    const r = await fetch("/api/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: raw,
    });
    const result = await r.json();

    if (result.success) {
      toast.success(result.message);
      setLinks([{ link: "", linktext: "" }]);
      setpic("");
      sethandle("");
      setdesc("");
    } else {
      toast.error(result.message);
    }
  };

  return (
    <div className="text-2xl font-bold bg-[#E9C0E9] grid grid-cols-1 md:grid-cols-2 min-h-screen">
      {/* LEFT SECTION */}
      <div className="flex justify-center items-center flex-col gap-5 pt-40 md:pt-40 text-slate-900">
        <h1 className="font-bold text-4xl">Create Your Linktree</h1>
        <div className="flex flex-col gap-6 justify-center items-center pb-10 w-full">
          <h1 className="font-semibold text-xl">Step 1: Claim Your Handle</h1>
          <div className="md:w-2/4 flex flex-col gap-3 items-center justify-center">
            <input
              value={handle || ""}
              onChange={(e) => sethandle(e.target.value)}
              className="pl-[15px] pr-6 py-2 rounded-full bg-white border border-pink-500 focus:outline-pink-800 w-full text-black text-xl font-normal placeholder:text-gray-400 placeholder:text-xl"
              placeholder="Enter your Handle"
              type="text"
            />
          </div>

          <h1 className="font-semibold text-xl">Step 2: Add Your Links</h1>
          {links.map((item, index) => (
            <div
              key={index}
              className="md:w-2/4 flex flex-col gap-3 items-center justify-center"
            >
              <input
                required
                value={item.linktext || ""}
                onChange={(e) => handleChange(index, item.link, e.target.value)}
                className="pl-[15px] pr-6 py-2 rounded-full bg-white border border-pink-500 focus:outline-pink-800 w-full text-black text-xl font-normal placeholder:text-gray-400 placeholder:text-xl"
                placeholder="Enter your Link Text"
                type="text"
              />
              <input
                required
                value={item.link || ""}
                onChange={(e) => handleChange(index, e.target.value, item.linktext)}
                className="pl-[15px] pr-6 py-2 rounded-full bg-white border border-pink-500 focus:outline-pink-800 w-full text-black text-xl font-normal placeholder:text-gray-400 placeholder:text-xl"
                placeholder="Enter your Link URL"
                type="text"
              />
            </div>
          ))}

          <button
            onClick={() => addLink()}
            className="px-3 py-2 mt-2 bg-slate-900 text-white font-bold text-sm rounded-full border border-white hover:border-pink-900 transition"
          >
            + Add Link
          </button>

          <div className="flex flex-col gap-5 w-4/5  mx-auto items-center justify-center">
            <h1 className="font-semibold text-xl text-center">
              Step 3: Add Profile Picture and Description
            </h1>
            <div className="md:w-2/3 flex flex-col gap-3 items-center justify-center">
            <input
              value={pic || ""}
              onChange={(e) => setpic(e.target.value)}
              className="pl-[15px] pr-6 py-2 rounded-full bg-white border border-pink-500 focus:outline-pink-800 w-full text-black text-xl font-normal placeholder:text-gray-400 placeholder:text-xl"
              placeholder="Enter Link to your Picture"
              type="text"
            />
            <input
              value={desc || ""}
              onChange={(e) => setdesc(e.target.value)}
              className="pl-[15px] pr-6 py-2 rounded-full bg-white border border-pink-500 focus:outline-pink-800 w-full text-black text-xl font-normal placeholder:text-gray-400 placeholder:text-xl"
              placeholder="Enter your Description"
              type="text"
            />
            </div>
          </div>

          <button
            disabled={pic == "" || handle == "" || links[0].linktext == ""}
            onClick={() => submitLinks()}
            className="px-3 py-3 mt-3 bg-slate-900 text-white font-bold text-base rounded-full border-2 border-gray-500 shadow-lg hover:scale-105 transition-transform duration-200 hover:border-pink-900 disabled:bg-gray-400 disabled:text-gray-200 disabled:border-gray-300 disabled:shadow-none disabled:scale-100 disabled:opacity-70"
          >
            Create Your BitTree
          </button>
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className="w-full h-[50vh] md:h-[130vh] bg-[#E9C0E9] flex items-center justify-center">
        <img
          className="h-[50vh] md:h-[130vh] object-contain"
          src="/generate.png"
          alt="Generate your links"
        />
        <ToastContainer />
      </div>
    </div>
  );
};


