import React from "react";
import Chart from "react-apexcharts";
import useDarkMode from "@/hooks/useDarkMode";

const BarChartDepartment = ({ dashboardData }) => {
  const [isDark] = useDarkMode();
  const series = [
    {
      data: [
        dashboardData?.NbrTotalDepartementBO,
        dashboardData?.NbrTotalDepartementCF,
        dashboardData?.NbrTotalDepartementMQHSES,
        dashboardData?.NbrTotalDepartementRH,
        dashboardData?.NbrTotalDepartementSI,
        dashboardData?.NbrTotalDepartementT,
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
      categories: [
        "Back Office",
        "Comptabilité et Finance",
        "MQHSES",
        "Ressources Humaines",
        "Systèmes Informatiques",
        "Technique",
      ],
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

export default BarChartDepartment;
