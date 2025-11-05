import React from "react";
import Chart from "react-apexcharts";
import useDarkMode from "@/hooks/useDarkMode";

const SalaireChart = ({ dashboardData }) => {
  const [isDark] = useDarkMode();
  const series = [
    dashboardData?.TotalSalaires,
    // dashboardData?.MaxSalaire,
    // dashboardData?.MinSalaire,
  ];
  const options = {
    chart: {
      toolbar: {
        show: true,
      },
    },
    plotOptions: {
      radialBar: {
        startAngle: -135,
        endAngle: 135,
        dataLabels: {
          name: {
            fontSize: "22px",
            color: isDark ? "#E2E8F0" : "#475569",
          },
          value: {
            fontSize: "16px",
            color: isDark ? "#E2E8F0" : "#475569",
          },
          total: {
            show: true,
            fontSize: "13px",
            label: "Sommes des Salaires",
            color: isDark ? "#E2E8F0" : "#475569",
            formatter: function () {
              return series + " DT";
            },
          },
        },
      },
    },
    fill: {
      type: "gradient",
      gradient: {
        // shade: "dark",
        // shadeIntensity: 0.15,
        // inverseColors: false,
        // opacityFrom: 1,
        // opacityTo: 1,
        // stops: [0, 50, 65, 91],
      },
    },
    stroke: {
      dashArray: 10,
    },
    colors: ['#4669FA', '#50C793'],
  };

  return (
    <div>
      <Chart series={series} options={options} type="radialBar" height="335" />
    </div>
  );
};

export default SalaireChart;
