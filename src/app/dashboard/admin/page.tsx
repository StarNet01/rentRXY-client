"use client";
import { TopBoxReview } from "@/modules/dashboard/admin/components/TopBoxReview";
import DashboardLayout from "@/modules/dashboard/layouts/DashboardLayout";
import { Divider, Grid2 } from "@mui/material";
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
import { Bar, Line } from "react-chartjs-2";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Filler,
  Tooltip,
  BarElement
);

const page = () => {
  return (
    <>
      <DashboardLayout panelType="admin">
        <Grid2 container rowSpacing={1} columnSpacing={{ xs: 1, sm: 2, md: 3 }}>
          <Grid2 size={3}>
            <TopBoxReview />
          </Grid2>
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
        <div className="flex my-5">
          <div className="w-3/6 mt-5">
            <HorizontalBarChart />
          </div>
        </div>
        <Divider />
        <div className="flex justify-between items-center">
          <div className="w-1/2">
            <MonthlyChart />
          </div>
          <Grid2 container spacing={2} className="w-1/2">
            <Grid2 size={6} textAlign="right">
              <SummeryCar />
            </Grid2>
            <Grid2 size={6}>
              <SummeryCar />
            </Grid2>
            <Grid2 size={6} textAlign="right">
              <SummeryCar />
            </Grid2>
            <Grid2 size={6}>
              <SummeryCar />
            </Grid2>
          </Grid2>
        </div>
        <div>
          <h1>Successful Reserves</h1>
          <div className="relative overflow-x-auto mt-5">
            <table className="w-full text-sm text-left rtl:text-right text-gray-500 ">
              <tbody>
                <RowItem />
                <RowItem />
                <RowItem />
              </tbody>
            </table>
          </div>
        </div>
      </DashboardLayout>
    </>
  );
};

export default page;





const HorizontalBarChart = () => {
  const data = {
    labels: [
      "Standard Package",
      "Premium Package",
      "VIP Package",
      "Yearly",
      "3 Months Free",
    ],
    datasets: [
      {
        label: "Subscription Packages",
        data: [27, 11, 19, 7, 64],
        backgroundColor: [
          "#2BDFD2",
          "#F70008",
          "#66147B",
          "#F98E10",
          "#DCFF4E",
        ],
      },
    ],
  };

  const options = {
    indexAxis: "y" as const,
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        enabled: true,
      },
      datalabels: {
        anchor: "end",
        align: "end",
        formatter: (value: number) => `${value}%`,
        color: "#000",
        font: {
          size: 12,
          weight: "bold",
        },
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          display: false,
        },
      },
      y: {
        grid: {
          display: false,
        },
      },
    },
  };
  return (
    <div style={{ width: "100%", height: "350px" }}>
      <Bar data={data} options={options} />
    </div>
  );
};

const MonthlyChart = () => {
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
  return <Line data={data} options={options} />;
};

const SummeryCar = () => {
  return (
    <>
      <div className="bg-[#F0F2F6] rounded-3xl text-center p-5 max-w-[100px] inline-block">
        <h1 className="font-bold">Business</h1>
        <h1 className="text-[#8313B2] font-bold text-[32px]">81</h1>
        <h1>Total Cars</h1>
      </div>
    </>
  );
};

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
        <td className="px-6 py-4">63 Days</td>
      </tr>
    </>
  );
};
