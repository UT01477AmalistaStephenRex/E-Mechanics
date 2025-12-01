import React from "react";
import Navbar from "@/components/Navebar";
import Footer from "@/components/footer";
import LoginForm from "@/components/LoginForm";

export default function LoginPage() {
  return (
    <div className="flex flex-col w-full min-h-screen">
      <Navbar />
      <LoginForm  />
      <Footer />
    </div>
  );
}
