"use client";
import DashboardLayout from "@/modules/dashboard/layouts/DashboardLayout";
import { Box, Divider, Grid2, Tab, Tabs } from "@mui/material";
import React from "react";
import { Line } from "react-chartjs-2";
import ArrowCircleUpIcon from "@mui/icons-material/ArrowCircleUp";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  BarElement,
  Tooltip,
} from "chart.js";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Filler,
  Tooltip,
  BarElement
);

const events = [
  { date: "03, Jan", description: "Buy package & join us" },
  { date: "03, Jan", description: "Completed profile" },
  { date: "10, Jan", description: "Sharing First Ad" },
  { date: "10, Jan", description: "Sharing Ad" },
  { date: "12, Feb", description: "Replied messages" },
  { date: "Today", description: "Sharing Ads" },
];

const page = () => {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <>
      <DashboardLayout panelType="admin">
        <div className="flex gap-4">
          <div className="overflow-y-scroll h-[900px] flex flex-col gap-5 w-2/6">
            <UserItem />
            <UserItem />
            <UserItem />
            <UserItem />
            <UserItem />
            <UserItem />
            <UserItem />
          </div>
          <div className="border border-[#A0A0A0] rounded-xl p-5 h-fit w-full">
            <div className="flex justify-between">
              <div className="flex gap-3">
                <img
                  src="/test.jpg"
                  alt="profile"
                  className="w-[60px] h-[60px]"
                />
                <div className="flex gap-2 justify-center">
                  <div className="flex flex-col">
                    <h1 className="text-[16px] font-bold">Broker Name</h1>
                    <span className="text-[#A0A0A0]">VAT: ase43857fjkdgh</span>
                    <span>Accept Rate {"65"}%</span>
                  </div>
                  <svg
                    className="w-8 h-8 text-[#47a76a]"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      fillRule="evenodd"
                      d="M11.644 3.066a1 1 0 0 1 .712 0l7 2.666A1 1 0 0 1 20 6.68a17.694 17.694 0 0 1-2.023 7.98 17.406 17.406 0 0 1-5.402 6.158 1 1 0 0 1-1.15 0 17.405 17.405 0 0 1-5.403-6.157A17.695 17.695 0 0 1 4 6.68a1 1 0 0 1 .644-.949l7-2.666Zm4.014 7.187a1 1 0 0 0-1.316-1.506l-3.296 2.884-.839-.838a1 1 0 0 0-1.414 1.414l1.5 1.5a1 1 0 0 0 1.366.046l4-3.5Z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-[#A0A0A0]">(3 Month Free)</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-right">
                  <img
                    src="/phonePC.png"
                    alt="phone"
                    className="inline-block"
                  />
                </div>
                <span className="text-[#A0A0A0]">Remaining Credit:</span>
                <span>265 Days</span>
              </div>
            </div>
            <div className="flex gap-5 my-5">
              <div className="border border-[#A0A0A0] rounded-xl px-10 p-3">
                <div className="flex gap-4">
                  <img src="/money.png" alt="users" />
                  <h1>220.000</h1>
                </div>
                <div className="flex gap-4">
                  <span className="text-[#A0A0A0]">AED</span>
                  <span className="text-[#A0A0A0]">Revenue monthly</span>
                </div>
              </div>
              <div className="border border-[#A0A0A0] rounded-xl px-10 p-3">
                <div className="flex gap-4">
                  <img src="/users.png" alt="users" />
                  <h1>369</h1>
                </div>
                <div className="flex gap-4">
                  <span className="text-[#A0A0A0]">Visit</span>
                  <span className="text-[#A0A0A0]">Monthly</span>
                </div>
              </div>
              <div className="border border-[#A0A0A0] rounded-xl px-10 p-3">
                <div className="flex gap-4">
                  <img src="/booking.png" alt="booking" />
                  <h1>125</h1>
                </div>
                <div className="flex gap-4">
                  <span className="text-[#A0A0A0]">Reserve</span>
                  <span className="text-[#A0A0A0]">Total</span>
                </div>
              </div>
              <div className="border border-[#A0A0A0] rounded-xl px-10 p-3">
                <div className="flex gap-4">
                  <img src="/target.png" alt="target" />
                  <h1>65</h1>
                </div>
                <div className="flex gap-4">
                  <span className="text-[#A0A0A0]">Activity</span>
                  <span className="text-[#A0A0A0]">Hours</span>
                </div>
              </div>
              <div className="border border-[#A0A0A0] rounded-xl px-10 p-3">
                <div className="flex gap-4">
                  <img src="/subs.png" alt="subs" />
                  <h1>13</h1>
                </div>
                <div className="flex gap-4">
                  <span className="text-[#A0A0A0]">Subs</span>
                  <span className="text-[#A0A0A0]">Account</span>
                </div>
              </div>
            </div>

            <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
              <Tabs
                value={value}
                onChange={handleChange}
                TabIndicatorProps={{
                  style: {
                    backgroundColor: "#8313B2",
                  },
                }}
              >
                <Tab
                  label="Overview"
                  {...a11yProps(0)}
                  sx={{
                    "&.Mui-selected": {
                      color: "#8313B2",
                    },
                  }}
                />
                <Tab
                  label="Personal Info"
                  {...a11yProps(1)}
                  sx={{
                    "&.Mui-selected": {
                      color: "#8313B2",
                    },
                  }}
                />
                <Tab
                  label="Ads"
                  {...a11yProps(2)}
                  sx={{
                    "&.Mui-selected": {
                      color: "#8313B2",
                    },
                  }}
                />
              </Tabs>
            </Box>
            <CustomTabPanel value={value} index={0}>
              <div className="flex justify-end gap-4 items-center mb-5">
                <a href="#">Day</a>
                <a
                  href="#"
                  className="bg-[#97AFDE] rounded-xl p-3 px-4 text-white"
                >
                  Week
                </a>
                <a href="#">Month</a>
                <a href="#">Year</a>
              </div>
              <Grid2
                container
                rowSpacing={1}
                columnSpacing={{ xs: 1, sm: 2, md: 3 }}
                justifyContent={"center"}
              >
                <Grid2 size={3}>
                  <TopBoxReview />
                </Grid2>
                <Grid2 size={3}>
                  <TopBoxReview />
                </Grid2>
                <Grid2 size={3}>
                  <TopBoxReview />
                </Grid2>
              </Grid2>

              <div className="flex justify-around mt-8">
                <div className="bg-white border rounded-xl ">
                  <div className="border-b-2 p-4 pb-1">
                    <h2 className="text-xl font-bold mb-4">Activity</h2>
                  </div>
                  <div className="relative p-4">
                    {events.map((event, index) => (
                      <div key={index} className="flex items-start">
                        <span className="text-gray-500 text-sm mb-2 w-[80px]">
                          {event.date}
                        </span>
                        <div className="flex flex-col items-center mr-4">
                          <div className="w-4 h-4 bg-white border-2 border-blue-500 rounded-full"></div>
                          {index < events.length - 1 && (
                            <div className="w-px h-10 bg-gray-300"></div>
                          )}
                        </div>
                        <div className="mt-1">
                          <div className="text-gray-800 font-medium">
                            {event.description}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center mb-1">
                    <p>Rating</p>
                  </div>
                  <div className="gap-8 sm:grid sm:grid-cols-2">
                    <div>
                      <dl>
                        <dt className="text-sm font-medium text-gray-500 ">
                          Staff
                        </dt>
                        <dd className="flex items-center mb-3">
                          <div className="w-full bg-gray-200 rounded-3xl h-2.5  me-2">
                            <div className="bg-[#97AFDE] h-2.5 rounded-3xl"></div>
                          </div>
                          <span className="text-sm font-medium text-gray-500 ">
                            8.8
                          </span>
                        </dd>
                      </dl>
                      <dl>
                        <dt className="text-sm font-medium text-gray-500 ">
                          Comfort
                        </dt>
                        <dd className="flex items-center mb-3">
                          <div className="w-full bg-gray-200 rounded-3xl h-2.5  me-2">
                            <div className="bg-[#97AFDE] h-2.5 rounded-3xl w-[50%] "></div>
                          </div>
                          <span className="text-sm font-medium text-gray-500 ">
                            8.9
                          </span>
                        </dd>
                      </dl>
                      <dl>
                        <dt className="text-sm font-medium text-gray-500 ">
                          Free WiFi
                        </dt>
                        <dd className="flex items-center mb-3">
                          <div className="w-full bg-gray-200 rounded-3xl h-2.5  me-2">
                            <div className="bg-[#97AFDE] h-2.5 rounded-3xl "></div>
                          </div>
                          <span className="text-sm font-medium text-gray-500 ">
                            8.8
                          </span>
                        </dd>
                      </dl>
                    </div>
                    <div>
                      <dl>
                        <dt className="text-sm font-medium text-gray-500 ">
                          Value for money
                        </dt>
                        <dd className="flex items-center mb-3">
                          <div className="w-full bg-gray-200 rounded-3xl h-2.5  me-2">
                            <div className="bg-[#97AFDE] h-2.5 rounded-3xl "></div>
                          </div>
                          <span className="text-sm font-medium text-gray-500 ">
                            8.9
                          </span>
                        </dd>
                      </dl>
                      <dl>
                        <dt className="text-sm font-medium text-gray-500 ">
                          Cleanliness
                        </dt>
                        <dd className="flex items-center mb-3">
                          <div className="w-full bg-gray-200 rounded-3xl h-2.5  me-2">
                            <div className="bg-[#97AFDE] h-2.5 rounded-3xl "></div>
                          </div>
                          <span className="text-sm font-medium text-gray-500 ">
                            7.0
                          </span>
                        </dd>
                      </dl>
                      <dl>
                        <dt className="text-sm font-medium text-gray-500 ">
                          Location
                        </dt>
                        <dd className="flex items-center">
                          <div className="w-full bg-gray-200 rounded-3xl h-2.5  me-2">
                            <div className="bg-[#97AFDE] h-2.5 rounded-3xl "></div>
                          </div>
                          <span className="text-sm font-medium text-gray-500 ">
                            8.9
                          </span>
                        </dd>
                      </dl>
                    </div>
                  </div>
                </div>
              </div>
            </CustomTabPanel>
            <CustomTabPanel value={value} index={1}>
              <div className="flex flex-col gap-5">
                <div className="bg-[#F0F2F6] py-5 px-10 rounded-lg flex gap-10 items-center">
                  <div className="flex flex-col gap-3">
                    <div>
                      <h4 className="text-[#a0a0a0]">Full Name</h4>
                      <p className="text-[#151413]">Jerad Whitt</p>
                    </div>
                    <div>
                      <h4 className="text-[#a0a0a0]">Company Name</h4>
                      <p className="text-[#151413]">Test</p>
                    </div>
                    <div>
                      <h4 className="text-[#a0a0a0]">Email Address</h4>
                      <p className="text-[#151413]">Test@test.com</p>
                    </div>
                    <div className="flex justify-between items-center gap-4">
                      <div>
                        <h4 className="text-[#a0a0a0]">License Number</h4>
                        <p className="text-[#151413]">56465df654</p>
                      </div>
                      <img src="/testLice.jpg" alt="license" />
                    </div>
                  </div>
                  <Divider
                    variant="fullWidth"
                    flexItem
                    orientation="vertical"
                    sx={{ color: "#A0A0A0" }}
                  />
                  <div className="flex flex-col gap-3">
                    <div>
                      <h4 className="text-[#a0a0a0]">Company Address</h4>
                      <p className="text-[#151413]">P.O. Box: 52546 , Dubai </p>
                    </div>
                    <div>
                      <h4 className="text-[#a0a0a0]">Phone Number</h4>
                      <p className="text-[#151413]">+ 971-2823591</p>
                    </div>
                    <div>
                      <h4 className="text-[#a0a0a0]">Categories car</h4>
                      <p className="text-[#151413]">Luxury</p>
                      <p className="text-[#151413]">Economy</p>
                    </div>
                  </div>
                </div>
                <div className="bg-[#F0F2F6] py-5 px-10 rounded-lg flex gap-16 items-start">
                  <div>
                    <h4 className="text-[#a0a0a0] mb-5">Available Hours</h4>
                    <div className="flex gap-5 ">
                      <div className="flex flex-col gap-5">
                        <h4 className="text-[#a0a0a0]">Mon</h4>
                        <h4 className="text-[#a0a0a0]">Tue</h4>
                        <h4 className="text-[#a0a0a0]">Wed</h4>
                        <h4 className="text-[#a0a0a0]">Thu</h4>
                        <h4 className="text-[#a0a0a0]">Fri</h4>
                        <h4 className="text-[#a0a0a0]">Sat</h4>
                        <h4 className="text-[#a0a0a0]">Sun</h4>
                      </div>
                      <Divider
                        variant="fullWidth"
                        flexItem
                        orientation="vertical"
                        sx={{ color: "#A0A0A0" }}
                      />
                      <div className="flex flex-col gap-5">
                        <p className="text-[#151413]">7.30 am - 8.30 pm</p>
                        <p className="text-[#151413]">7.30 am - 8.30 pm</p>
                        <p className="text-[#151413]">7.30 am - 8.30 pm</p>
                        <p className="text-[#151413]">7.30 am - 8.30 pm</p>
                        <p className="text-[#151413]">7.30 am - 8.30 pm</p>
                        <p className="text-[#151413]">Closed</p>
                        <p className="text-[#151413]">Closed</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-3">
                    <h4 className="text-[#a0a0a0] mb-5">Coverage</h4>
                    <div>
                      <p className="text-[#151413]">Dubai</p>
                      <p className="text-[#151413]">Fujairah</p>
                      <p className="text-[#151413]">Sharjah</p>
                    </div>
                  </div>
                </div>
              </div>
            </CustomTabPanel>
            <CustomTabPanel value={value} index={2}>
              <Grid2 container rowSpacing={3}>
                <Grid2 size={6}>
                  <AdItem />
                </Grid2>
                <Grid2 size={6}>
                  <AdItem />
                </Grid2>
                <Grid2 size={6}>
                  <AdItem />
                </Grid2>
                <Grid2 size={6}>
                  <AdItem />
                </Grid2>
                <Grid2 size={6}>
                  <AdItem />
                </Grid2>
                <Grid2 size={6}>
                  <AdItem />
                </Grid2>
              </Grid2>
            </CustomTabPanel>
          </div>
        </div>
      </DashboardLayout>
    </>
  );
};

export default page;

const UserItem = () => {
  return (
    <>
      <div className="flex cursor-pointer bg-[#F0F2F6] p-5 items-center rounded-xl gap-3">
        <div className="bg-[#D9D9D9] rounded-lg h-[35px] w-[35px]"></div>
        <h1>Broker Name</h1>
        <span className="bg-[#79F6A7] text-sm text-white font-medium me-2 px-2.5 py-0.5 rounded-full">
          Active
        </span>
      </div>
    </>
  );
};

export interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

export function CustomTabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

export function a11yProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

const TopBoxReview = () => {
  return (
    <>
      <div className="border rounded-3xl p-5 border-[#A0A0A0] flex flex-col gap-2">
        <span>{"Weekly"} Revenue</span>
        <div className="flex items-end gap-1">
          <ArrowCircleUpIcon color="success" />
          <span className="text-[#20CF10]">25%</span>
          <LineChart />
        </div>
        <span>Compared to last {"Week"}</span>
      </div>
    </>
  );
};

const LineChart = () => {
  const data = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Sales",
        data: [10, 20, 15, 25, 30, 35],
        borderColor: "#20CF10",
        backgroundColor: "#20CF1033",
        fill: "start",
        tension: 0.4,
        borderWidth: 3,
        pointRadius: 0,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      x: {
        display: false,
        grid: {
          display: false,
        },
      },
      y: {
        display: false,
        grid: {
          display: false,
        },
      },
    },
  };

  return (
    <div style={{ width: "100%", height: "40px", overflow: "hidden" }}>
      <Line data={data} options={options} />
    </div>
  );
};

export const AdItem = () => {
  return (
    <div className="max-w-sm bg-white border border-gray-200 rounded-3xl shadow-sm">
      <a href="#" className="block w-full">
        <img className="rounded-t-3xl w-full" src="/testAd.jpg" alt="Img" />
      </a>
      <div className="p-7">
        <a href="#" className="flex items-center gap-4">
          <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900">
            Range Rover Vogue V6
          </h5>
          <span>2023</span>
        </a>
        <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
          1 Street 8A, Za'abeel 2, Dubai, ARE
        </p>
        <Divider />
        <div className="flex items-center justify-between gap-5">
          <div className="text-center">
            <h6 className="text-[#928B83] text-[14px]">View</h6>
            <h6 className="text-[20px]">56</h6>
          </div>
          <div className="text-center">
            <h6 className="text-[#928B83] text-[14px]">Reserve</h6>
            <h6 className="text-[20px]">34</h6>
          </div>
          <div className="text-center">
            <h6 className="text-[#928B83] text-[14px]">Rate</h6>
            <h6 className="text-[20px]">4.5</h6>
          </div>
        </div>
      </div>
      <a
        href="#"
        className="inline-flex items-center justify-center w-full px-3 py-7 text-[16px] text-center text-white bg-[#8313B2] rounded-b-3xl hover:bg-[#9b4bbd] focus:ring-4 focus:outline-none"
      >
        See Details
      </a>
    </div>
  );
};
