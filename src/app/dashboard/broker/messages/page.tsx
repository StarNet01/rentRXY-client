"use client";
import DashboardLayout from "@/modules/dashboard/layouts/DashboardLayout";
import { useState } from "react";
import {
  List,
  ListItem,
  ListItemText,
  Box,
  Typography,
  AppBar,
  Toolbar,
  ToggleButtonGroup,
  ToggleButton,
} from "@mui/material";

const page = () => {
  const chats = [
    { id: 1, title: "Chat 1", time: "10:00 AM" },
    { id: 2, title: "Chat 2", time: "11:00 AM" },
    { id: 3, title: "Chat 3", time: "12:00 PM" },
  ];

  const messages = [
    { id: 1, text: "Hello!", sender: "user" },
    { id: 2, text: "Hi, how are you?", sender: "other" },
    { id: 3, text: "I'm good, thanks!", sender: "user" },
  ];

  const [selectedChat, setSelectedChat] = useState(chats[0]);
  const [alignment, setAlignment] = useState("all");

  const handleChange = (
    event: React.MouseEvent<HTMLElement>,
    newAlignment: string
  ) => {
    setAlignment(newAlignment);
  };

  return (
    <DashboardLayout>
      <div className="flex h-full">
        <div className="w-1/4 border-r border-gray-200">
          <div className="flex mb-4 gap-5 justify-center">
            <a className="text-[#8313B2] border-b-2 border-[#8313B2] font-bold">
              All Message
            </a>
            <a className="text-[#A0A0A0]">Requests</a>
          </div>
          <ToggleButtonGroup
            color="primary"
            value={alignment}
            onChange={handleChange}
          >
            <ToggleButton value="all">All</ToggleButton>
            <ToggleButton value="read">Read</ToggleButton>
            <ToggleButton value="unread">Unread</ToggleButton>
          </ToggleButtonGroup>
          <div>
            <ul className="w-full text-sm font-medium text-gray-900 bg-white border border-gray-200 rounded-lg">
              <li className="w-full px-4 py-2 border-b border-gray-200 cursor-pointer">
                <div className="flex justify-between items-center">
                  <div>
                    <span className="inline-flex w-6 h-6 me-2 bg-[#79F6A7] rounded-full"></span>
                    <span className="text-2xl font-bold">James Mcwell</span>
                  </div>
                  <span className="font-bold">1:24 PM</span>
                </div>
                <span className="text-[#A0A0A0]">Broker</span>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt ut ....
                </p>
              </li>
              <li className="w-full px-4 py-2 border-b border-gray-200 bg-[#8313B2] text-white">
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold">James Mcwell</span>
                  <span className="font-bold">1:24 PM</span>
                </div>
                <span className="text-[#A0A0A0]">Broker</span>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt ut ....
                </p>
              </li>
              <li className="w-full px-4 py-2 border-b border-gray-200 cursor-pointer">
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold">James Mcwell</span>
                  <span className="font-bold">1:24 PM</span>
                </div>
                <span className="text-[#A0A0A0]">Broker</span>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt ut ....
                </p>
              </li>
            </ul>
          </div>
        </div>
        <div className="w-3/4">
          <div className="w-full flex justify-between">
            <div>
              <img
                src={'/test.jpg'}
                alt="Profile"
                className="w-full rounded-3xl h-full object-cover"
              />
            </div>
          </div>
          <Box className="p-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`mb-2 p-2 rounded ${
                  message.sender === "user"
                    ? "bg-blue-500 text-white self-end"
                    : "bg-gray-200"
                }`}
              >
                {message.text}
              </div>
            ))}
          </Box>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default page;
