import Footer from "@/modules/landing/layouts/Footer";
import Header from "@/modules/landing/layouts/Header";
import React from "react";

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <div className="flex flex-1">
        <aside className="w-48 bg-[#97AFDE] p-4">
          <ul className="pl-8 pt-12 space-y-4 text-white">
            <li className="border-l-4 border-[#8313B2] text-[#8313B2] pl-2">
              <a href="#">Profile</a>
            </li>
            <li>
              <a href="">Reservation</a>
            </li>
            <li>
              <a href="">Request</a>
            </li>
            <li>
              <a href="">Messages</a>
            </li>
          </ul>
        </aside>
        <main className="flex-1 p-10">{children}</main>
      </div>
      <Footer />
    </div>
  );
};

export default DashboardLayout;
