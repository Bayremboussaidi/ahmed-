import React from "react";
import { colors } from "@/constant/data";
import Chart from "react-apexcharts";
import useDarkMode from "@/hooks/useDarkMode";

const ActiveStatusPieChart = ({ height = 300, actif = 0, inactif = 0, onClick }) => {
  const [isDark] = useDarkMode();
  const series = [actif, inactif];

  const options = {
    chart: {
      toolbar: {
        show: true,
      },
      animations: { enabled: true, easing: 'easeinout', speed: 800 },
    },
    labels: [
      `${actif}% Actif`,
      `${inactif}% Inactif`,
    ],
    dataLabels: {
      enabled: true,
      style: { fontSize: '18px', fontWeight: 700, colors: ['#fff', '#fff'] },
    },
    colors: ['#4669FA', '#50C793'],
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
    <div className="min-h-[220px] cursor-pointer" onClick={onClick} title="Voir l'évolution des départs">
      <Chart options={options} series={series} type="pie" height={height} />
    </div>
  );
};

export default ActiveStatusPieChart; 