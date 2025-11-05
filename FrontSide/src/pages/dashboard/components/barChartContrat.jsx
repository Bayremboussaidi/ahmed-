import React from "react";
import Chart from "react-apexcharts";
import useDarkMode from "@/hooks/useDarkMode";

const BarChartContrat = ({ dashboardData }) => {
  const [isDark] = useDarkMode();
  const series = [
    {
      data: [
        dashboardData?.NbrTotalContratCIVP,
        dashboardData?.NbrTotalContratCIVP2,
        dashboardData?.NbrTotalContratCDI,
        dashboardData?.NbrTotalContratCDD,
        dashboardData?.NbrTotalContratNONDECLARE,
      ],
    },
  ];
  const options = {
    chart: {
      toolbar: {
        show: true,
      },
    },
    plotOptions: {
      bar: {
        horizontal: false,
      },
    },
    dataLabels: {
      enabled: true,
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
      categories: ["CIVP", "CIVP 2", "CDI", "CDD", "Non Déclaré"],
      labels: {
        style: {
          colors: isDark ? "#CBD5E1" : "#475569",
          fontFamily: "Inter",
        },
      },
      axisBorder: {
        show: true,
      },
      axisTicks: {
        show: true,
      },
    },
    colors: ['#4669FA'],
  };
  return (
    <div>
      <Chart options={options} series={series} type="bar" height="550" />
    </div>
  );
};

export default BarChartContrat;
