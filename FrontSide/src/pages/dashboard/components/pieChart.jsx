import React from "react";
import { colors } from "@/constant/data";
import Chart from "react-apexcharts";
import useDarkMode from "@/hooks/useDarkMode";

const PieChart = ({ height = 385, dashboardData }) => {
  const [isDark] = useDarkMode();
  const series = [
    dashboardData?.NbrTotalTitreTeamleader,
    dashboardData?.NbrTotalTitreManager,
    dashboardData?.NbrTotalTitreIEE,
    dashboardData?.NbrTotalResponsable,
  ];

  const options = {
    chart: {
      toolbar: {
        show: true,
      },
      animations: { enabled: true, easing: 'easeinout', speed: 800 },
    },
    labels: [
      `${series[0]} Team leaders`,
      `${series[1]} Managers`,
      `${series[2]} Ingénieurs`,
      `${series[3]} Responsables`,
    ],
    dataLabels: {
      enabled: true,
      style: { fontSize: '18px', fontWeight: 700, colors: ['#fff', '#fff', '#fff', '#fff'] },
    },
    colors: ['#4669FA', '#50C793', '#4669FA', '#50C793'],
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
      <Chart options={options} series={series} type="pie" height={height} />
    </div>
  );
};

export default PieChart;
