import React, { useEffect, useRef, useState } from "react";
import Icon from "@/components/ui/Icon";
import { useNavigate } from "react-router-dom";

// Compteur animé
const AnimatedNumber = ({ value, duration = 1200, className = "" }) => {
  const [display, setDisplay] = useState(0);
  const ref = useRef();
  useEffect(() => {
    let start = 0;
    const end = parseInt(value, 10);
    if (isNaN(end)) return setDisplay(value);
    if (start === end) return;
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setDisplay(Math.floor(progress * (end - start) + start));
      if (progress < 1) {
        ref.current = requestAnimationFrame(step);
      } else {
        setDisplay(end);
      }
    };
    ref.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(ref.current);
  }, [value, duration]);
  return <span className={className}>{display}</span>;
};

const InformationCard = ({ dashboardData, percentStatus }) => {
  const navigate = useNavigate();
  const statistics = [
    {
      title: "Nombre total des employés",
      count: `${dashboardData?.nbremploy || 0}`,
      icon: "heroicons-outline:user-group",
    },
    {
      title: "Nombre de département",
      count: `${dashboardData?.NbrTotalDepartement || 0}`,
      icon: "heroicons:square-3-stack-3d",
      onClick: () => navigate("/dashboard/departements"),
      clickable: true,
    },
    {
      title: "Nombre de Poste",
      count: `${dashboardData?.NbrTotalTitre || 0}`,
      icon: "heroicons:wallet",
      onClick: () => navigate("/dashboard/postes"),
      clickable: true,
    },
  ];
  return (
    <>
      {statistics.map((item, i) => (
        <div
          key={i}
          className={`bg-gradient-to-br from-blue-500 via-blue-400 to-green-400 rounded-2xl shadow-2xl p-6 flex flex-col items-center justify-center transition-all duration-200 animate-fade-in group ${item.clickable ? 'cursor-pointer hover:scale-105 hover:shadow-3xl' : ''}`}
          onClick={item.onClick}
        >
          <div className="bg-white bg-opacity-20 rounded-full w-16 h-16 flex items-center justify-center mb-4 shadow-lg group-hover:bg-opacity-30 transition-all animate-pulse-slow">
            <Icon icon={item.icon} className="text-4xl text-white drop-shadow" />
          </div>
          <span className="block text-lg text-white font-semibold mb-1 tracking-wide drop-shadow-sm">{item.title}</span>
          <AnimatedNumber value={item.count} className="block text-4xl font-extrabold text-white drop-shadow animate-fade-in" />
        </div>
      ))}
    </>
  );
};

export default InformationCard;
