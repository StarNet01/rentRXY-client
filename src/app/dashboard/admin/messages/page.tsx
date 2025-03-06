"use client";
import DashboardLayout from "@/modules/dashboard/layouts/DashboardLayout";
import { useState } from "react";
import {
  Box,
  ToggleButtonGroup,
  ToggleButton,
  IconButton,
  TextField,
  InputAdornment,
} from "@mui/material";
import {
  AttachFile,
  DeleteOutline,
  PushPin,
  Send,
  Star,
} from "@mui/icons-material";
import useSWR from "swr";
import HttpClient from "@/modules/share/services/httpClient/HttpClient";

// const chats = [
//   { id: 1, title: "Chat 1", time: "10:00 AM" },
//   { id: 2, title: "Chat 2", time: "11:00 AM" },
//   { id: 3, title: "Chat 3", time: "12:00 PM" },
// ];

const page = () => {
  const [alignment, setAlignment] = useState("all");
  const [message, setMessage] = useState(""); //TODO this for test

  const { data: chats, isLoading: isLoading } = useSWR(
    "getchatmessages/1",
    (url: string) => HttpClient.getInstance().fetcher(url)
  );

  const handleChange = (
    event: React.MouseEvent<HTMLElement>,
    newAlignment: string
  ) => {
    setAlignment(newAlignment);
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Handle file upload
      console.log("File uploaded:", file);
    }
  };

  const handleSendMessage = () => {
    if (message.trim()) {
      // Handle sending message
      console.log("Message sent:", message);
      setMessage("");
    }
  };

  return (
    <DashboardLayout panelType="admin">
      <div className="flex h-full lg:pr-5">
        <div className="w-2.5/6 border-r border-gray-200">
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
        <div className="w-3.5/6">
          <div className="w-full flex justify-between items-center px-5 border-b-2 pb-3">
            <div className="pl-5">
              <div className="flex items-center gap-4">
                <img
                  src={"/testprof.jpg"}
                  alt="Profile"
                  className="w-[60px] rounded-full h-[60px] object-cover"
                />
                <div>
                  <span className="font-bold text-[20px]">Rass Miller</span>
                  <span className="text-[#A0A0A0]">(Company)</span>
                  <h6 className="text-[16px]">RentalCar14 Company</h6>
                </div>
              </div>
            </div>
            <div className="flex gap-3 items-center">
              <IconButton sx={{ color: "#A0A0A0" }}>
                <DeleteOutline />
              </IconButton>
              <IconButton sx={{ color: "#A0A0A0" }}>
                <Star />
              </IconButton>
              <IconButton sx={{ color: "#A0A0A0" }}>
                <PushPin />
              </IconButton>
            </div>
          </div>
          <Box className="p-4" sx={{ height: "400px", overflowY: "auto" }}>
            <MessageFromUser
              message={"Hello, How are you?"}
              time="12:30"
              profileImg="/testprof.jpg"
            />
            <MessageFromUser
              message={
                "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor nulla incididunt ut la"
              }
              time="12:30"
              profileImg="/testprof.jpg"
            />

            <MessageFromOther
              message={
                "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor nulla incididunt ut labore et dolore magna aliqua."
              }
              time="12:30"
              profileImg="/testprof.jpg"
            />
            <MessageFromUser
              message={
                "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor nulla incididunt ut la"
              }
              time="12:30"
              profileImg="/testprof.jpg"
            />
            <MessageFromUser
              message={
                "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor nulla incididunt ut la"
              }
              time="12:30"
              profileImg="/testprof.jpg"
            />

            <MessageFromOther
              message={
                "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor nulla incididunt ut labore et dolore magna aliqua."
              }
              time="12:30"
              profileImg="/testprof.jpg"
            />
            <MessageFromUser
              message={
                "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor nulla incididunt ut la"
              }
              time="12:30"
              profileImg="/testprof.jpg"
            />
          </Box>
          <Box display="flex" alignItems="center" p={2}>
            <input
              accept="*"
              style={{ display: "none" }}
              id="file-upload"
              type="file"
              onChange={handleFileUpload}
            />
            <label htmlFor="file-upload">
              <IconButton component="span">
                <AttachFile />
              </IconButton>
            </label>
            <TextField
              fullWidth
              variant="outlined"
              placeholder="Type your message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={handleSendMessage}>
                      <Send />
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
          </Box>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default page;

const MessageFromUser = ({
  message,
  time,
  profileImg,
}: {
  message: string;
  time: string;
  profileImg: string;
}) => {
  return (
    <>
      <div className="flex gap-3 items-start mb-4 justify-end">
        <div className="flex flex-col items-start">
          <div className="p-2 px-5 rounded-xl rounded-tr-none bg-[#D4AFE5] text-[#000] self-end">
            <div>{message}</div>
          </div>
          <div className="text-xs text-gray-300">{time}</div>
        </div>
        <img
          src={profileImg}
          alt="avatar"
          className="w-8 h-8 rounded-full mr-2"
        />
      </div>
    </>
  );
};

const MessageFromOther = ({
  message,
  time,
  profileImg,
}: {
  message: string;
  time: string;
  profileImg: string;
}) => {
  return (
    <div className="flex gap-3 items-start mb-4">
      <img
        src={profileImg}
        alt="avatar"
        className="w-8 h-8 rounded-full mr-2"
      />
      <div className="flex flex-col items-end">
        <div className="p-2 px-5 rounded-xl rounded-tl-none bg-[#F0F2F6] text-[#000] self-end">
          <div>{message}</div>
        </div>
        <div className="text-xs text-gray-300">{time}</div>
      </div>
    </div>
  );
};
