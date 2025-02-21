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

export const TopBoxReview = () => {
  return (
    <>
      <div className="bg-[#F1F2F3] border rounded-3xl p-5 border-[#A0A0A0] flex flex-col gap-2">
        <span>revenue</span>
        <div className="flex items-end gap-1">
          <span>12</span>
          <ArrowCircleUpIcon color="success" />
          <span className="text-[#20CF10]">25%</span>
          <LineChart />
        </div>
        <span>Compared to last Month</span>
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
