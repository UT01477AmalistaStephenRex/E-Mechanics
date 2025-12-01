import React from "react";
import Navbar from "@/components/Navebar";
import Footer from "@/components/footer";
import MyAccount from "@/components/MyAccount";

export default function AccountDashboard() {
  return (
    <div className="flex flex-col w-full min-h-screen">
      <Navbar />
      <MyAccount />
      <Footer />
    </div>
  );
}
