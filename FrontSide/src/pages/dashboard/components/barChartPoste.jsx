import React from "react";
import Chart from "react-apexcharts";
import useDarkMode from "@/hooks/useDarkMode";

const BarChartPoste = ({ dashboardData }) => {
  const [isDark] = useDarkMode();
  // Préparation des données et catégories
  const rawData = [
    dashboardData?.NbrTotalTitreddp,
    dashboardData?.NbrTotalTitreIEE,
    dashboardData?.NbrTotalTitreDT,
    dashboardData?.NbrTotalTitreRAMQHSE,
    dashboardData?.NbrTotalTitreDDRH,
    dashboardData?.NbrTotalTitreDev,
    dashboardData?.NbrTotalTitreMBO,
    dashboardData?.NbrTotalTitreCF,
    dashboardData?.NbrTotalTitreTDS,
    dashboardData?.NbrTotalTitreCoursier,
    dashboardData?.NbrTotalTitreCM,
    dashboardData?.NbrTotalTitreAA,
    dashboardData?.NbrTotalTitreDA,
    dashboardData?.NbrTotalTitreCCCEE,
    dashboardData?.NbrTotalTitreCPS,
    dashboardData?.NbrTotalTitreRCF,
    dashboardData?.NbrTotalTitreCCS,
    dashboardData?.NbrTotalTitreCSG,
    dashboardData?.NbrTotalTitreCRH,
    dashboardData?.NbrTotalTitreGerant,
    dashboardData?.NbrTotalTitreDG,
    dashboardData?.NbrTotalTitreManager,
    dashboardData?.NbrTotalTitreTeamleader,
    dashboardData?.NbrTotalTitreStagiare,
    dashboardData?.NbrTotalTitreADD,
  ];
  const rawCategories = [
    "Directeur des productions",
    "Ingénieur Efficacité énergétique",
    "Directeur Technique",
    "Responsable Administratif && Management QHSE",
    "Directrice Des Ressources Humaines",
    "Développeur",
    "Manager BACK OFFICE",
    "Comptable && Finance",
    "Technicienne de surface",
    "COURSIER",
    "Community Manager",
    "Assistante Administrative",
    "Data Analyst",
    "Chargée Conformité CEE",
    "Chargé Paie && Saisie",
    "Responsable Comptable && Financier",
    "Chargée Contrôle && Statistique",
    "Chargée Service Généraux",
    "Chargée Ressources Humaines",
    "Gérant",
    "Directeur Général",
    "Manager",
    "Teamleader",
    "Stagiaire",
    "Assistante De Direction",
  ];
  // Filtrer les postes à 0
  const filtered = rawData
    .map((value, idx) => ({ value, label: rawCategories[idx] }))
    .filter(item => item.value > 0);
  const series = [
    {
      data: filtered.map(item => item.value),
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
      categories: filtered.map(item => item.label),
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

export default BarChartPoste;
