import Image from "next/image";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <div>
      <Navbar />

      <div className="container text-center mt-5">

        <Image
          src="/myprofil.jpg"
          alt="profile"
          width={150}
          height={150}
          className="rounded-circle border border-primary"
        />

        <h1 className="mt-4">Hi, I'm a Web Developer 👋</h1>

        <p className="text-muted">
          I build apps with React, Next.js and TypeScript.
        </p>

        <button className="btn btn-primary mt-3">
          View My Projects
        </button>

      </div>
    </div>
  );
}