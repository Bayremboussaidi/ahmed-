import React from "react";
import { colors } from "@/constant/data";
import Chart from "react-apexcharts";
import useDarkMode from "@/hooks/useDarkMode";

const SituationChart = ({ height = 385, dashboardData }) => {
  const [isDark] = useDarkMode();
  const series = [dashboardData?.NbrTotalCelib, dashboardData?.NbrTotalMariee];

  const options = {
    chart: {
      toolbar: {
        show: true,
      },
    },
    labels: [`${series[0]} Célibataire`, `${series[1]} Mariée`],
    dataLabels: {
      enabled: true,
      style: { fontSize: '18px', fontWeight: 700, colors: ['#fff', '#fff'] },
    },

    colors: ['#4669FA', '#50C793'],
    legend: {
      position: "bottom",
      fontSize: "12px",
      fontFamily: "Inter",
      fontWeight: 400,
      labels: {
        colors: isDark ? "#CBD5E1" : "#475569",
      },
      markers: {
        width: 6,
        height: 6,
        offsetY: -1,
        offsetX: -5,
        radius: 12,
      },
      itemMargin: {
        horizontal: 10,
        vertical: 0,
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

export default SituationChart;
