import React from "react";
import Chart from "react-apexcharts";
import useDarkMode from "@/hooks/useDarkMode";

const ContratPieChart = ({ dashboardData }) => {
  const [isDark] = useDarkMode();
  const series = [
    dashboardData?.NbrTotalContratCIVP,
    dashboardData?.NbrTotalContratCIVP2,
    dashboardData?.NbrTotalContratCDI,
    dashboardData?.NbrTotalContratCDD,
    dashboardData?.NbrTotalContratNONDECLARE,
  ];
  const options = {
    chart: {
      toolbar: { show: true },
      animations: { enabled: true, easing: 'easeinout', speed: 800 },
    },
    labels: ["CIVP", "CIVP 2", "CDI", "CDD", "Non Déclaré"],
    dataLabels: {
      enabled: true,
      style: { fontSize: '18px', fontWeight: 700, colors: ['#fff', '#fff', '#fff', '#fff', '#fff'] },
    },
    colors: ['#4669FA', '#50C793', '#4669FA', '#50C793', '#4669FA'],
    legend: {
      position: "bottom",
      fontSize: "16px",
      fontFamily: "Inter",
      fontWeight: 600,
      labels: {
        colors: isDark ? "#CBD5E1" : "#425466",
      },
      markers: {
        width: 10,
        height: 10,
        offsetY: -1,
        offsetX: -5,
        radius: 12,
      },
      itemMargin: {
        horizontal: 16,
        vertical: 4,
      },
    },
    responsive: [
      {
        breakpoint: 480,
        options: {
          legend: {
            position: "bottom",
          },
        },
      },
    ],
  };
  return (
    <div className="min-h-[300px]">
      <Chart options={options} series={series} type="pie" height={350} />
    </div>
  );
};

export default ContratPieChart; 