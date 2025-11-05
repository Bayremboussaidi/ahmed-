import React, { useState } from "react";
import HomeBredCurbs from "./HomeBredCurbs";
import Card from "@/components/ui/Card";
import InformationCard from "./components/informationCard";
import PieChart from "./components/pieChart";
import GenderPieChart from "./components/genderPieChart";
import { useGetDashboardStaticsQuery } from "@/store/api/dashboardApi/dashboardApiSlice";
import BarChart from "./components/barChart";
import BarChartDepartment from "./components/barChartDepartment";
import BarChartPoste from "./components/barChartPoste";
import BarChartContrat from "./components/barChartContrat";
import SalaireChart from "./components/salaireChart";
import SituationChart from "./components/situationChart";
import AgeChart from "./components/ageChart";
import CardSlider from "./components/cardSlider";
import { files } from "@/constant/data";
import { useGetUserInfoQuery } from "@/store/api/usersInfoApi/userInfoApiSlice"; 
import Modal from "@/components/Modal"; 
import logo from "@/assets/images/logo/logo.png";
import ActiveStatusPieChart from "./components/activeStatusPieChart";
import ContratPieChart from "./components/contratPieChart";
import { useNavigate } from "react-router-dom";
const GeneralInformation = () => {
  const { data: dashboardData } = useGetDashboardStaticsQuery();
  const { data: usersData } = useGetUserInfoQuery(); 

  // Calcul pourcentage actifs/inactifs
  let percentStatus = { actif: 0, inactif: 0 };
  if (usersData && usersData.length > 0) {
    const total = usersData.length;
    const actifs = usersData.filter(u => u.Status === 1).length;
    const inactifs = usersData.filter(u => u.Status === 0).length;
    percentStatus.actif = Math.round((actifs / total) * 100);
    percentStatus.inactif = Math.round((inactifs / total) * 100);
  }

  const [showAdherees, setShowAdherees] = useState(false);
  const [showNonAdherees, setShowNonAdherees] = useState(false);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState({ title: '', users: [] });

  const navigate = useNavigate();

  const adherees = usersData?.filter(userData => 
    userData.Assurance !== "0" &&
    userData.Assurance !== "manque info" &&
    userData.Activite === "GLOBALENR" &&
    userData.Status === 1
  );

  const nonAdherees = usersData?.filter(userData => 
    (userData.Assurance === "0" || userData.Assurance === "manque info") && 
    userData.Activite === "GLOBALENR" &&
    userData.Status === 1
  );

  const openModal = (title, users) => {
    setModalContent({ title, users });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setModalContent({ title: '', users: [] });
  };

  return (
    <>
      {/* Header moderne avec logo et titre */}
      <div className="flex items-center gap-4 mb-10 bg-white rounded-xl shadow p-4">
        <img src={logo} alt="Logo Global ENR" className="w-16 h-16 object-contain" />
        <div>
          <h1 className="text-3xl font-extrabold text-indigo-800 tracking-tight mb-1">Tableau de bord</h1>
          <p className="text-gray-500 text-lg font-medium">Bienvenue chez Global ENR</p>
        </div>
      </div>
      <div className="2xl:col-span-9 lg:col-span-8 col-span-12 mb-5">
        <Card bodyClass="p-4 bg-gradient-to-r from-indigo-50 to-blue-100 rounded-2xl shadow-xl animate-fade-in">
          <div className="grid md:grid-cols-3 grid-cols-2 col-span-2 gap-6">
            <InformationCard dashboardData={dashboardData} percentStatus={percentStatus} />
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-12 gap-6 mb-5">
        <div className="col-span-12 md:col-span-6 lg:col-span-4">
          <Card title="NBR Employé par type de contrat" gradient>
            <div className="legend-ring3">
              <ContratPieChart dashboardData={dashboardData} />
            </div>
          </Card>
        </div>
        <div className="col-span-12 md:col-span-6 lg:col-span-4">
          <Card title="Répartition Actif / Inactif" gradient>
            <div className="legend-ring3">
              <ActiveStatusPieChart actif={percentStatus.actif} inactif={percentStatus.inactif} onClick={() => navigate('/dashboard/evolution-inactifs')} />
            </div>
          </Card>
        </div>
        <div className="col-span-12 lg:col-span-4">
          <Card title="NBR Employé par Mariée" gradient>
            <div className="max-w-[90%] mx-auto ">
              <SituationChart dashboardData={dashboardData} />
            </div>
          </Card>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 mb-5">
        <div className="col-span-12 md:col-span-6 lg:col-span-4">
          <Card title="Répartition des employés" gradient>
            <div className="legend-ring3">
              <PieChart dashboardData={dashboardData} />
            </div>
          </Card>
        </div>
        <div className="col-span-12 md:col-span-6 lg:col-span-4">
          <Card title="Répartition des genres" gradient>
            <div className="legend-ring3">
              <GenderPieChart dashboardData={dashboardData} />
            </div>
          </Card>
        </div>
        <div className="col-span-12 lg:col-span-4">
          <Card title="Répartition des Salaires" gradient>
            <div className="legend-ring3">
              <SalaireChart dashboardData={dashboardData} />
            </div>
            <div className="bg-slate-50 dark:bg-slate-900 rounded p-4 mt-8 flex justify-between flex-wrap">
              <div className="space-y-1">
                <h4 className="text-blue-600 dark:text-slate-200 text-sm font-normal">Salaire Min</h4>
                <div className="text-sm font-medium text-slate-900 dark:text-white">{dashboardData?.MinSalaire} DT</div>
              </div>

              <div className="space-y-1">
                <h4 className="text-blue-600 dark:text-slate-200 text-sm font-normal">Salaire Max</h4>
                <div className="text-sm font-medium text-slate-900 dark:text-white">{dashboardData?.MaxSalaire} DT</div>
              </div>

              <div className="space-y-1">
                <h4 className="text-blue-600 dark:text-slate-200 text-sm font-normal">Sommes des Salaires</h4>
                <div className="text-sm font-medium text-slate-900 dark:text-white">{dashboardData?.TotalSalaires} DT</div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 mb-5">
        <div className="col-span-12 lg:col-span-6">
          <Card title="NBR Employé par âge" gradient>
            <div className="legend-ring3">
              <AgeChart dashboardData={dashboardData} />
            </div>
          </Card>
        </div>
        <div className="col-span-12 lg:col-span-6">
          <Card
            bodyClass="p-4 md:col-span-6 col-span-12"
            title="Répartition par rapport niveau d'études"
            gradient
            className="mb-4"
          >
            <BarChart dashboardData={dashboardData} />
          </Card>
        </div>
      </div>

      {/* Ajout du graphique Actif/Inactif */}
      {/* <div className="grid grid-cols-12 gap-6 mb-5">
        <div className="col-span-12 md:col-span-6 lg:col-span-4">
          <Card title="Répartition Actif / Inactif" gradient>
            <div className="legend-ring3">
              <ActiveStatusPieChart actif={percentStatus.actif} inactif={percentStatus.inactif} />
            </div>
          </Card>
        </div>
      </div> */}

      <Modal isOpen={isModalOpen} onClose={closeModal} title={modalContent.title}>
        <ul>
          {modalContent.users.length > 0 ? (
            modalContent.users.map((user, index) => (
              <li key={index} className="p-2 border-b">
                {user.Matricule} - {user.FullName} - {user.Assurance}
              </li>
            ))
          ) : (
            <li className="p-2 text-red-500">No users found.</li>
          )}
        </ul>
      </Modal>
    </>
  );
};

export default GeneralInformation;
