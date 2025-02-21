import DashboardLayout from "@/modules/dashboard/layouts/DashboardLayout";
import React from "react";

const page = () => {
  return (
    <DashboardLayout panelType="admin">
      <div className="relative overflow-x-auto">
        <table className="w-full text-sm text-left rtl:text-right text-gray-500 ">
          <thead className="text-xs text-[#A0A0A0] uppercase bg-gray-50 ">
            <tr className="bg-white border-b  border-[#A0A0A0]">
              <th scope="col" className="px-6 py-3">
                Report Date
              </th>
              <th scope="col" className="px-6 py-3">
                Name
              </th>
              <th scope="col" className="px-6 py-3">
                Query
              </th>
              <th scope="col" className="px-6 py-3">
                Message
              </th>
              <th scope="col" className="px-6 py-3">
                Action
              </th>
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
  );
};

export default page;

const RowItem = () => {
  return (
    <>
      <tr className="bg-white border-b-2  border-[#A0A0A0]">
        <td className="px-6 py-4">01/05/2025</td>
        <td className="px-6 py-4">Rental Car 14</td>
        <td className="px-6 py-4">Customer support</td>
        <td className="px-6 py-4">Lorem ipsum dolor ... </td>
        <td className="px-6 py-4 flex gap-3">
          <a href="">
            <svg
              className="w-6 h-6 text-[#79F6A7]"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M5 11.917 9.724 16.5 19 7.5"
              />
            </svg>
          </a>
          <a href="">
            <svg
              className="w-6 h-6 text-[#EB5858]"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18 17.94 6M18 18 6.06 6"
              />
            </svg>
          </a>
        </td>
      </tr>
    </>
  );
};
