import Link from "next/link";
import clientPromise from "@/lib/mongodb";
import { notFound } from "next/navigation";
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaGithub,
  FaLinkedinIn,
} from "react-icons/fa";

export default async function Page({ params }) {
  const handle = params.handle;
  const client = await clientPromise;
  const db = client.db("bittree");
  const collection = db.collection("links");

  const item = await collection.findOne({ handle: handle });
  if (!item) {
    return notFound();
  }

  // Extract links for socials
  const socialPlatforms = [
    { name: "facebook", icon: FaFacebookF },
    { name: "instagram", icon: FaInstagram },
    { name: "youtube", icon: FaYoutube },
    { name: "github", icon: FaGithub },
    { name: "linkedin", icon: FaLinkedinIn },
  ];

  const socials = socialPlatforms
    .map((s) => {
      const linkObj = item.links.find((l) =>
        l.link.toLowerCase().includes(s.name)
      );
      return linkObj ? { ...s, link: linkObj.link } : null;
    })
    .filter(Boolean);

  return (
    <div className="flex min-h-screen bg-purple-400 justify-center items-start py-10">
      {item && (
        <div className="photo flex justify-center flex-col items-center gap-4">
          <img
            src={item.pic}
            alt=""
            className="w-24 h-24 rounded-full border-2 border-purple-300 object-cover"
          />
          <span className="font-bold text-xl">@{item.handle}</span>
          <span className="desc w-80 text-center">{item.desc}</span>

          <div className="links">
            {item.links.map((item, index) => (
              <Link key={index} href={item.link} target="_blank">
                <div className="bg-purple-100 hover:bg-purple-200 hover:scale-[1.02] transition-all duration-200 ease-in-out shadow-md px-4 py-4 min-w-96 flex justify-center rounded-lg my-3 font-semibold text-gray-800">
                  {item.linktext}
                </div>
              </Link>
            ))}
          </div>

          {/* Footer with Social Icons */}
          <div className="flex gap-6 mt-6">
            {socials.map(({ name, icon: Icon, link }) => (
              <Link key={name} href={link} target="_blank">
                <Icon className="text-white text-2xl hover:scale-110 transition-transform" />
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
