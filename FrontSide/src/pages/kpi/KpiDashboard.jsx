import React, { useState } from "react";
import Card from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";
import KpiEmploye from "./KpiEmploye";
import { useGetUserInfoQuery } from "@/store/api/usersInfoApi/userInfoApiSlice";
import { toast } from "react-toastify";

const getInitials = (name) => {
  if (!name) return "?";
  const parts = name.split(" ");
  return parts.length > 1 ? parts[0][0] + parts[1][0] : parts[0][0];
};

const KpiDashboard = () => {
  const { data: employees, isLoading } = useGetUserInfoQuery();
  const [selectedMatricule, setSelectedMatricule] = useState("");
  const selectedEmploye = employees?.find(e => e.Matricule === selectedMatricule);

  const handleSelect = (e) => {
    setSelectedMatricule(e.target.value);
    const emp = employees?.find(emp => emp.Matricule === e.target.value);
    if (emp) {
      toast.info(`Employé sélectionné : ${emp.FullName || emp.Matricule}`, { autoClose: 1200 });
    }
  };

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center gap-3 mb-6">
        <Icon icon="heroicons:chart-bar" className="text-3xl text-primary-500 animate-bounce-slow" />
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-800 tracking-tight">KPI RH — Évaluations de la performance</h1>
          <p className="text-slate-500 text-base mt-1">Suivi avancé des performances des employés</p>
        </div>
      </div>
      <Card className="shadow-2xl rounded-2xl border-0 bg-white/90 p-8">
        <div className="mb-8">
          <label className="block text-slate-700 font-semibold mb-2">Sélectionner un employé :</label>
          <select
            className="form-control py-2 px-4 rounded border border-slate-300 w-full md:w-1/2 focus:ring-2 focus:ring-primary-400"
            value={selectedMatricule}
            onChange={handleSelect}
          >
            <option value="">-- Choisir un employé --</option>
            {employees?.map(emp => (
              <option key={emp.Matricule} value={emp.Matricule}>
                {emp.FullName || emp.Matricule}
              </option>
            ))}
          </select>
        </div>
        {/* Barre de progression d'étapes (sera gérée dans KpiEmploye) */}
        {selectedEmploye && <KpiEmploye employe={selectedEmploye} />}
      </Card>
    </div>
  );
};

export default KpiDashboard; 