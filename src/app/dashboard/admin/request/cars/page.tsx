import DashboardLayout from "@/modules/dashboard/layouts/DashboardLayout";
import { Dashboard } from "@mui/icons-material";
import React from "react";

const page = () => {
  return (
    <>
      <DashboardLayout panelType="admin">
        <div className="relative overflow-x-auto mt-5">
          <h1>Car Ads</h1>
          <table className="w-full text-sm text-left rtl:text-right text-gray-500 ">
            <thead className="text-xs text-[#A0A0A0] uppercase bg-gray-50 ">
              <tr className="bg-white border-b  border-[#A0A0A0]">
                <th scope="col" className="px-6 py-3">
                  Date
                </th>
                <th scope="col" className="px-6 py-3">
                  Company Name
                </th>
                <th scope="col" className="px-6 py-3">
                  Car model
                </th>
                <th scope="col" className="px-6 py-3">
                  Car type
                </th>
                <th scope="col" className="px-6 py-3">
                  Location
                </th>
                <th scope="col" className="px-6 py-3">
                  Insurance
                </th>
                <th scope="col" className="px-6 py-3"></th>
              </tr>
            </thead>
            <tbody>
              <RowItem />
              <RowItem />
              <RowItem />
            </tbody>
          </table>
        </div>
      </DashboardLayout>
    </>
  );
};

export default page;

const RowItem = () => {
  return (
    <>
      <tr className="bg-white border-b-2  border-[#A0A0A0]">
        <td className="px-6 py-4">02/12/2025</td>
        <td className="px-6 py-4">Dave watson</td>
        <td className="px-6 py-4">Mersedes Gclass</td>
        <td className="px-6 py-4">Supercar</td>
        <td className="px-6 py-4">01, feb, 2025</td>
        <td className="px-6 py-4">21,mar, 2025</td>
        <td className="px-6 py-4 flex gap-3">
            <a href="#" className="text-blue-500 underline">View</a>
        </td>
      </tr>
    </>
  );
};
