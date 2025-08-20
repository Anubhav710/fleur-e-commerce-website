import Image from "next/image";
import { figtree } from "./fonts";

export default function Home() {
  return (
    <div className="flex flex-col bg-black items-center justify-center min-h-screen ">
      <h1
        className={`font-fig ${figtree.variable} text-4xl bg-black text-white`}
      >
        Crafted
      </h1>
    </div>
  );
}
