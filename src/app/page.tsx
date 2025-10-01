import React from "react";
import Image from "next/image";
import { JSX } from "react/jsx-runtime";

export default function Page(): JSX.Element {
  return (
    <main className="min-h-screen bg-white">
      <nav className="flex items-center justify-between max-w-6xl mx-auto p-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gray-700 text-white flex items-center justify-center font-bold">P19</div>
          <div className="font-semibold text-gray-800">Project 19</div>
        </div>
        <div className="hidden md:flex gap-4 text-gray-600">
          <a>Home</a>
          <a>Start</a>
        </div>
      </nav>

      <section className="max-w-6xl mx-auto px-4 py-16 md:flex md:items-center md:gap-12">
        <div className="md:w-1/2">
          <h1 className="text-4xl font-extrabold text-gray-900">Neutral Professional Landing</h1>
          <p className="mt-3 text-gray-700">Neutral palette for corporate or portfolio pages.</p>
          <button className="mt-6 px-4 py-2 rounded border">Get Started</button>
        </div>

        <div className="md:w-1/2 flex justify-center mt-8 md:mt-0">
          <Image src="/anfal.jpg" alt="anfal" width={520} height={360} className="rounded-lg shadow object-cover" />
        </div>
      </section>
    </main>
  );
}
