"use client";
import React from "react";

const AboutPage: React.FC = () => {
  return (
    <section className="text-center">
      <h2 className="text-3xl font-bold mb-4">About Us</h2>
      <p className="text-gray-700 max-w-2xl mx-auto">
        We created this simple project to demonstrate how to build a website
        using Next.js 15 with TypeScript and Tailwind CSS. The goal is to keep
        everything simple, responsive, and easy to understand.
      </p>
    </section>
  );
};

export default AboutPage;
