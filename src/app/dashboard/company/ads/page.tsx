"use client";
import DashboardLayout from "@/modules/dashboard/layouts/DashboardLayout";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Button, Divider, Grid2 } from "@mui/material";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const data = {
  labels: [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ],
  datasets: [
    {
      label: "Business",
      data: [30, 25, 40, 35, 50, 55, 60, 45, 60, 70, 80, 90],
      borderColor: "#059344",
      tension: 0,
      fill: false,
    },
    {
      label: "Economy",
      data: [40, 45, 50, 55, 45, 60, 75, 85, 95, 80, 70, 60],
      borderColor: "#EC004F",
      tension: 0,
      fill: false,
    },
    {
      label: "Luxury",
      data: [25, 35, 55, 60, 65, 75, 85, 95, 100, 95, 80, 70],
      borderColor: "#14A2F7",
      tension: 0,
      fill: false,
    },
    {
      label: "Supercar",
      data: [60, 50, 40, 30, 20, 30, 50, 70, 90, 110, 130, 150],
      borderColor: "#F98E10",
      tension: 0,
      fill: false,
    },
  ],
};

const options = {
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: "Monthly chart",
    },
    tooltip: {
      mode: "nearest" as const,
      intersect: false,
    },
  },
  scales: {
    x: {
      title: {
        display: true,
        text: "Month",
      },
    },
    y: {
      title: {
        display: true,
        text: "Car Type",
      },
      beginAtZero: true,
    },
  },
};

const page = () => {
  return (
    <DashboardLayout panelType="company">
      <div className="flex justify-between items-center mb-8">
        <div className="flex gap-3 min-w-[600px]">
          <Line data={data} options={options} />
        </div>
        <div>
          <div className="flex gap-3">
            <div className="rounded-3xl border-[#97AFDE] border-[3px] text-center p-5 max-h-[104px]">
              <p>Business</p>
              <h2 className="text-[#8313B2] text-2xl font-bold">55</h2>
              <p className="text-[10px]">Total Cars</p>
            </div>
            <div className="rounded-3xl border-[#97AFDE] border-[3px] text-center p-5 max-h-[104px]">
              <p>Luxury</p>
              <h2 className="text-[#8313B2] text-2xl font-bold">135</h2>
              <p className="text-[10px]">Total Cars</p>
            </div>
            <div className="rounded-3xl border-[#97AFDE] border-[3px] text-center p-5 max-h-[104px]">
              <p>Supercar</p>
              <h2 className="text-[#8313B2] text-2xl font-bold">25</h2>
              <p className="text-[10px]">Total Cars</p>
            </div>
            <div className="rounded-3xl border-[#97AFDE] border-[3px] text-center p-5 max-h-[104px]">
              <p>Economy</p>
              <h2 className="text-[#8313B2] text-2xl font-bold">25</h2>
              <p className="text-[10px]">Total Cars</p>
            </div>
          </div>

          <Button
            variant="contained"
            color="secondary"
            fullWidth
            sx={{ mt: 5 }}
          >
            Create Ad
          </Button>
        </div>
      </div>
      <div>
        <Grid2 container rowSpacing={3}>
          <Grid2 size={4}>
            <AdItem />
          </Grid2>
          <Grid2 size={4}>
            <AdItem />
          </Grid2>
          <Grid2 size={4}>
            <AdItem />
          </Grid2>
          <Grid2 size={4}>
            <AdItem />
          </Grid2>
          <Grid2 size={4}>
            <AdItem />
          </Grid2>
          <Grid2 size={4}>
            <AdItem />
          </Grid2>
        </Grid2>
      </div>
    </DashboardLayout>
  );
};

export default page;

const AdItem = () => {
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
