"use client";
import React from "react";

const HomePage: React.FC = () => {
  return (
    <section className="text-center">
      <img
        src="group.jpg"
        alt="Welcome"
        className="rounded-xl shadow-lg mx-auto mb-6 max-w-3xl"
      />
      <h2 className="text-4xl font-bold mb-3">Welcome to My Website</h2>
      <p className="text-lg text-gray-700 max-w-2xl mx-auto">
        This is a clean and simple Next.js 15 project made with TypeScript and
        Tailwind CSS. Explore the About and Contact pages to learn more!
      </p>
    </section>
  );
};

export default HomePage;
