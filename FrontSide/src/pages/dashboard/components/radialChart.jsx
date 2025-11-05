import React from "react";
import Chart from "react-apexcharts";
import useDarkMode from "@/hooks/useDarkMode";
import useWidth from "@/hooks/useWidth";

const RadialChart = ({ dashboardData }) => {
  const [isDark] = useDarkMode();
  const { width, breakpoints } = useWidth();
  const series = [
    dashboardData?.NbrTotalDepartementBO || 2,
    dashboardData?.NbrTotalDepartementCF || 3,
    dashboardData?.NbrTotalDepartementMQHSES || 5,
    dashboardData?.NbrTotalDepartementRH || 6,
    dashboardData?.NbrTotalDepartementSI || 7,
    dashboardData?.NbrTotalDepartementT || 7,
  ];
  const options = {
    chart: {
      toolbar: {
        show: false,
      },
    },
    plotOptions: {
      radialBar: {
        dataLabels: {
          name: {
            fontSize: "22px",
            color: isDark ? "#CBD5E1" : "#475569",
          },
          value: {
            fontSize: "16px",
            color: isDark ? "#CBD5E1" : "#475569",
          },
          total: {
            show: true,
            label: "Total",
            color: isDark ? "#CBD5E1" : "#475569",
            formatter: function () {
              const total = series.reduce((a, b) => a + b, 0);
              return total;
            },
          },
        },
        track: {
          background: "#E2E8F0",
          strokeWidth: "97%",
        },
      },
    },
    labels: [
      "Back Office",
      "Comptabilité & Finance",
      "QHSE",
      "Ressource humaines",
      "Système Informatique",
      "Technique",
    ],
    colors: ["#4669FA", "#FA916B", "#50C793", "#0CE7FA", "#fef572", "#F1595C"],
  };

  return (
    <div className="max-h-[300px] flex items-center justify-center">
      <Chart
        options={options}
        series={series}
        type="radialBar"
        height={width > breakpoints.md ? 360 : 250}
      />
    </div>
  );
};

export default RadialChart;
