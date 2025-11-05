import React from "react";
import Chart from "react-apexcharts";
import useDarkMode from "@/hooks/useDarkMode";

const BarChartAge = ({ dashboardData }) => {
  const [isDark] = useDarkMode();
  const series = [
    {
      data: [
        dashboardData?.age50Plus,
        dashboardData?.age46_50,
        dashboardData?.age41_45,
        dashboardData?.age36_40,
        dashboardData?.age31_35,
        dashboardData?.age26_30,
        dashboardData?.age21_25,
      ],
    },
  ];
  const options = {
    chart: {
      toolbar: {
        show: false,
      },
    },
    plotOptions: {
      bar: {
        horizontal: true,
      },
    },
    dataLabels: {
      enabled: false,
    },
    yaxis: {
      labels: {
        style: {
          colors: isDark ? "#CBD5E1" : "#475569",
          fontFamily: "Inter",
        },
      },
    },
    grid: {
      show: true,
      borderColor: isDark ? "#334155" : "#e2e8f0",
      strokeDashArray: 10,
      position: "back",
    },
    xaxis: {
      categories: [
        "50 +",
        "46 - 50",
        "41 - 45",
        "36 - 40",
        "31 - 35",
        "26 - 30",
        "21 - 25",
      ],
      labels: {
        style: {
          colors: isDark ? "#CBD5E1" : "#475569",
          fontFamily: "Inter",
        },
      },
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
    },
    colors: ["#1960a9"],
  };
  return (
    <div>
      <Chart options={options} series={series} type="bar" height="350" />
    </div>
  );
};

export default BarChartAge;
