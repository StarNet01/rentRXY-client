// TODO handle status and open modal

"use client";
import DashboardLayout from "@/modules/dashboard/layouts/DashboardLayout";
import {
  Button,
  Dialog,
  DialogContent,
  IconButton,
  styled,
} from "@mui/material";
import React from "react";
import CloseIcon from "@mui/icons-material/Close";
import useSWR from "swr";
import HttpClient from "@/modules/share/services/httpClient/HttpClient";

const page = () => {
  const { data: Reports } = useSWR("user_reports", (url) =>
    HttpClient.getInstance().fetcher(url)
  );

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
            {Reports &&
              Reports.map((item: any, i: number) => (
                <RowItem key={i} data={item} />
              ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
};

export default page;

const RowItem = ({ data }: any) => {
  const [open, setOpen] = React.useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };

  console.log(data);
  return (
    <>
      <tr className="bg-white border-b-2  border-[#A0A0A0]">
        <td className="px-6 py-4">{data.report_date}</td>
        <td className="px-6 py-4">{data.name}</td>
        <td className="px-6 py-4">{data.query}</td>
        <td className="px-6 py-4">{data.message}</td>
        <td className="px-6 py-4 flex gap-3">
          <a
            href="#"
            onClick={(e: any) => {
              e.preventDefault();
              handleClickOpen();
            }}
          >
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

      <BootstrapDialog
        onClose={handleClose}
        open={open}
        maxWidth={"md"}
        fullWidth
      >
        <IconButton
          aria-label="close"
          onClick={handleClose}
          sx={(theme) => ({
            position: "absolute",
            right: 8,
            top: 8,
            color: theme.palette.grey[500],
          })}
        >
          <CloseIcon />
        </IconButton>
        <DialogContent sx={{ mt: 4 }}>
          <div className="flex gap-5">
            <div className="flex flex-col gap-5 justify-between w-full">
              <div>
                <span>Report Date</span>
                <p className="bg-[#F0F2F6] p-3 w-full rounded-lg">06/08/2025</p>
              </div>
              <div>
                <span>Name</span>
                <p className="bg-[#F0F2F6] p-3 w-full rounded-lg">
                  This is test
                </p>
              </div>
              <div>
                <span>Query</span>
                <p className="bg-[#F0F2F6] p-3 w-full rounded-lg">
                  this istest
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-5 justify-between w-full">
              <div>
                <span>Message</span>
                <p className="bg-[#F0F2F6] p-3 w-full rounded-lg">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempo rquis laboreincididunt ut labore et dolore
                  magna aliqua. Ut enim ad minim veniam, quis nostrud
                  exercitation ullamco laboris nisi ut aliquip ex ea commodo
                  consequat. Duis aute irure dolor in reprehenderit in voluptate
                  velit esse cillum dolore eu fugiat nulla pariatur.
                </p>
              </div>
            </div>
          </div>
          <div className="flex justify-end gap-4 mt-5">
            <Button variant="contained" color="primary" onClick={handleClose}>
              Reviewed
            </Button>
          </div>
        </DialogContent>
      </BootstrapDialog>
    </>
  );
};

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialogContent-root": {
    padding: theme.spacing(2),
  },
  "& .MuiDialogActions-root": {
    padding: theme.spacing(1),
  },
}));
