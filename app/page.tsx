"use client";

import React from "react";
import { Toaster } from "sonner";

import { BackgroundOrbs } from "@/components/landing/BackgroundOrbs";
import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { Features } from "@/components/landing/Features";
import { About } from "@/components/landing/About";
import { Services } from "@/components/landing/Services";
import { Testimonials } from "@/components/landing/Testimonials";
import { Pricing } from "@/components/landing/Pricing";
import { Contact } from "@/components/landing/Contact";
import { Footer } from "@/components/landing/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen text-foreground">
      <BackgroundOrbs />
      <Navbar />
      <main data-testid="landing-main">
        <Hero />
        <Features />
        <About />
        <Services />
        <Testimonials />
        <Pricing />
        <Contact />
      </main>
      <Footer />
      <Toaster position="top-right" richColors closeButton />
    </div>
  );
}
