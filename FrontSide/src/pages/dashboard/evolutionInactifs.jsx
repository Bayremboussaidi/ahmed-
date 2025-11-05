import React from "react";
import { useGetUserInfoQuery } from "@/store/api/usersInfoApi/userInfoApiSlice";
import Card from "@/components/ui/Card";
import { Link } from "react-router-dom";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import useDarkMode from "@/hooks/useDarkMode";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const EvolutionInactifs = () => {
  const { data: usersData } = useGetUserInfoQuery();
  const [isDark] = useDarkMode();

  // Filtrer les inactifs avec une date de départ valide
  const inactifs = (usersData || []).filter(
    (u) => u.Status === 0 && u.DateDepart
  );
  // Filtrer les actifs avec une date d'embauche valide
  const actifs = (usersData || []).filter(
    (u) => u.Status === 1 && u.DateEmbauche
  );

  // Grouper par mois/année de départ (inactifs)
  const countsByMonthDepart = {};
  inactifs.forEach((u) => {
    const date = new Date(u.DateDepart);
    if (!isNaN(date)) {
      const key = `${date.getFullYear()}-${(date.getMonth() + 1)
        .toString()
        .padStart(2, "0")}`;
      countsByMonthDepart[key] = (countsByMonthDepart[key] || 0) + 1;
    }
  });
  // Grouper par mois/année d'embauche (actifs)
  const countsByMonthEmbauche = {};
  actifs.forEach((u) => {
    const date = new Date(u.DateEmbauche);
    if (!isNaN(date)) {
      const key = `${date.getFullYear()}-${(date.getMonth() + 1)
        .toString()
        .padStart(2, "0")}`;
      countsByMonthEmbauche[key] = (countsByMonthEmbauche[key] || 0) + 1;
    }
  });
  // Générer les labels triés (union des deux séries)
  const allLabels = Array.from(new Set([
    ...Object.keys(countsByMonthDepart),
    ...Object.keys(countsByMonthEmbauche),
  ])).sort();
  const data = {
    labels: allLabels,
    datasets: [
      {
        label: "Départs inactifs",
        data: allLabels.map((l) => countsByMonthDepart[l] || 0),
        fill: false,
        backgroundColor: "#50C793",
        borderColor: "#4669FA",
        tension: 0.3,
        pointRadius: 4,
        pointBackgroundColor: "#50C793",
        pointBorderColor: "#4669FA",
      },
      {
        label: "Embauches actifs",
        data: allLabels.map((l) => countsByMonthEmbauche[l] || 0),
        fill: false,
        backgroundColor: "#4669FA",
        borderColor: "#50C793",
        tension: 0.3,
        pointRadius: 4,
        pointBackgroundColor: "#4669FA",
        pointBorderColor: "#50C793",
      },
    ],
  };
  const options = {
    responsive: true,
    plugins: {
      legend: {
        labels: {
          color: isDark ? "#cbd5e1" : "#475569",
        },
      },
    },
    scales: {
      y: {
        grid: { color: isDark ? "#334155" : "#e2e8f0" },
        ticks: { color: isDark ? "#cbd5e1" : "#475569" },
        title: { display: true, text: "Nombre de départs", color: isDark ? "#cbd5e1" : "#475569" },
      },
      x: {
        grid: { color: isDark ? "#334155" : "#e2e8f0" },
        ticks: { color: isDark ? "#cbd5e1" : "#475569" },
        title: { display: true, text: "Mois de départ", color: isDark ? "#cbd5e1" : "#475569" },
      },
    },
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-extrabold text-indigo-800">Évolution des départs (inactifs) et embauches (actifs)</h1>
        <Link to="/GeneralInformation" className="text-blue-600 hover:underline">← Retour au dashboard</Link>
      </div>
      <Card gradient title="Départs inactifs et embauches actifs par mois">
        <div className="min-h-[220px]">
          <Line data={data} options={options} height={220} />
        </div>
      </Card>
    </div>
  );
};

export default EvolutionInactifs; 