import React from "react";
import Chart from "react-apexcharts";
import useDarkMode from "@/hooks/useDarkMode";

const BarChart = ({ dashboardData }) => {
  const [isDark] = useDarkMode();
  const series = [
    {
      data: [
        dashboardData?.NbrTotalNiveauEtudeSupBACplus5,
        dashboardData?.NbrTotalNiveauEtudeBACplus5,
        dashboardData?.NbrTotalNiveauEtudeBACplus3,
        dashboardData?.NbrTotalNiveauEtudeSupBAC,
        dashboardData?.NbrTotalNiveauEtudeBAC,
        dashboardData?.NbrTotalNiveauEtudeInfBAC,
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
        horizontal: true,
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
      categories: ["SUP BAC+5", "BAC+5", "BAC+3", "SUP BAC", "BAC", "INF BAC"],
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
    colors: ['#4669FA'],
  };
  return (
    <div>
      <Chart options={options} series={series} type="bar" height="350" />
    </div>
  );
};

export default BarChart;
