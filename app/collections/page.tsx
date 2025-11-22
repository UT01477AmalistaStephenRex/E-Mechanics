import React from "react";
import Navbar from "@/components/Navebar";
import Footer from "@/components/footer";
import Collection from "@/components/Collection";

export default function CollectionsPage() {
  return (
    <div className="flex flex-col w-full">
      <Navbar />
      <Collection />
      <Footer />
    </div>
  );
}
