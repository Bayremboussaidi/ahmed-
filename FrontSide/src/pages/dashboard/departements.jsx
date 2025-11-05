import React from "react";
import Card from "@/components/ui/Card";
import BarChartDepartment from "./components/barChartDepartment";
import { useGetDashboardStaticsQuery } from "@/store/api/dashboardApi/dashboardApiSlice";
import { Link } from "react-router-dom";

const DepartementsDashboard = () => {
  const { data: dashboardData } = useGetDashboardStaticsQuery();
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-extrabold text-indigo-800">NBR Employé par Département</h1>
        <Link to="/GeneralInformation" className="text-blue-600 hover:underline">← Retour au dashboard</Link>
      </div>
      <Card gradient title="NBR Employé par Département">
        <div className="legend-ring3">
          <BarChartDepartment dashboardData={dashboardData} />
        </div>
      </Card>
    </div>
  );
};

export default DepartementsDashboard; 