import React from "react";
import Card from "@/components/ui/Card";
import BarChartPoste from "./components/barChartPoste";
import { useGetDashboardStaticsQuery } from "@/store/api/dashboardApi/dashboardApiSlice";
import { Link } from "react-router-dom";

const PostesDashboard = () => {
  const { data: dashboardData } = useGetDashboardStaticsQuery();
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-extrabold text-indigo-800">NBR Employé par Poste</h1>
        <Link to="/GeneralInformation" className="text-blue-600 hover:underline">← Retour au dashboard</Link>
      </div>
      <Card gradient title="NBR Employé par Poste">
        <div className="legend-ring3">
          <BarChartPoste dashboardData={dashboardData} />
        </div>
      </Card>
    </div>
  );
};

export default PostesDashboard; 