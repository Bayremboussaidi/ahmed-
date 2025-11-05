import React, { useEffect, useState, Fragment } from "react";
import { Link, useParams } from "react-router-dom";
import Icon from "@/components/ui/Icon";
import Card from "@/components/ui/Card";
import avatar from "@/assets/images/avatar/av-7.jpg";
import pdfIcon from "@/assets/images/logo/pdf-icon.jpg";
import bgImage from "@/assets/images/all-img/image-1.png";
import { Tab } from "@headlessui/react";
import { useGetProfileInfoMutation } from "@/store/api/usersInfoApi/userInfoApiSlice";
import useArrayBufferToBase64 from "@/customHooks/bufferImage";
import UpdateImage from "./updateImage";
import UpdateInfosPerso from "./updateInfosPerso";
import UpdateHistoriquePoste from "./updateHistoriquePoste";
import {
  baseUrlDownload,
  baseUrl1Download,
  baseUrl2Download,
  baseUrlCompDownload,
  baseUrlComp1Download,
  baseUrlComp2Download,
  baseUrlDownloadFichePostePDF,
  baseUrlDownloadDiplomePDF,
  baseUrlDownloadCinPDF,
  baseUrlDownloadExtraitNiassPDF,
  baseUrlDownloadRibPDF,
  baseUrlDownloadPaiePDF,
  baseUrlDownloadAttDeTraPDF,
} from "@/store/api/apiSlice";
import {
  useDownloadContractPDFMutation,
  useDownloadContract1PDFMutation,
  useDownloadContract2PDFMutation,
  useDownloadFichePostePDFMutation,
} from "@/store/api/contratApi/contratInfoApiSlice";
import { useDownloadCinPDFMutation } from "@/store/api/documentApi/documentInfoApiSlice";
import UpdateAffectation from "./updateAffectation";
import ImportContrat from "./importContrat";
import ImportFichePoste from "./importFichePoste";
import ImportCin from "./importCin";
import Tooltip from "@/components/ui/Tooltip";
import ImportDiplome from "./importDiplome";
import ImportRib from "./importRib";
import ImportExtraitNaiss from "./importExtraitNaiss";
import ImportPaie from "./importPaie";
import ImportAttDeTra from "./importAttDeTra";
import ImportContrat1 from "./importContrat1";
import ImportContrat2 from "./importContrat2";
import ImportContratComp from "./importContratComp";
import ImportContratComp1 from "./importContratComp1";
import ImportContratComp2 from "./importContratComp2";

const profile = () => {
  const matricule = useParams();
  const [getUserInfoByMatricule, { data: employeeInformation, isLoading }] =
    useGetProfileInfoMutation();
  const [getMatriculeContractFile] = useDownloadContractPDFMutation();
  const [getMatriculeContract1File] = useDownloadContract1PDFMutation();
  const [getMatriculeContract2File] = useDownloadContract2PDFMutation();
  const [getMatriculeFicheFile] = useDownloadFichePostePDFMutation();

  const [getMatriculeCinFile] = useDownloadCinPDFMutation();

  const employee = employeeInformation && employeeInformation[0];

  const statusEmployee = employee?.Status === 1 ? "Active" : "Inactive";

  const EtatPresence = employee?.EtatDePresance;

  let cellClassName1 =
    "text-info-700 bg-info-500 inline-block px-3 min-w-[90px] text-center mx-auto py-1 rounded-[999px] bg-opacity-25";

  let cellClassName =
    "inline-block px-3 min-w-[90px] text-center mx-auto py-1 rounded-[999px] bg-opacity-25";

  if (statusEmployee === "Active") {
    cellClassName += " text-success-700 bg-success-500";
  } else {
    cellClassName += " text-danger-500 bg-danger-500";
  }

  const buffer = employee?.ImageProfil?.data;
  const profileImage = useArrayBufferToBase64(buffer);
  const [isDataUpdated, setIsDataUpdated] = useState(false);
  const PersoInfo = [
    {
      icon: "phone-arrow-up-right",
      title: "numéro de téléphone",
      data: `${employee?.TelPerso}` || "Information manquante",
    },
    // {
    //   icon: "envelope",
    //   title: "email",
    //   data: `${employee?.EmailPerso}` || "Information manquante",
    // },
    {
      icon: "map-pin",
      title: "addresse",
      data:
        `${employee?.Adresse}, ${employee?.CodePostal}` ||
        "Information manquante",
    },
    {
      icon: "calendar-days",
      title: "date de naissance",
      data: `${employee?.DateNaissance}` || "Information manquante",
    },
    {
      icon: "academic-cap",
      title: "formation",
      data: `${employee?.Formation}` || "Information manquante",
    },
    {
      icon: "trophy",
      title: "niveau d'étude",
      data: `${employee?.NiveauEtude}` || "Information manquante",
    },
    {
      icon: "information-circle",
      title: "spécialité",
      data: `${employee?.Specialite}` || "Information manquante",
    },
    {
      icon: "finger-print",
      title: "lieu de naissance",
      data: `${employee?.LieuNaissance}` || "Information manquante",
    },
    {
      icon: "heart",
      title: "situation familiale",
      data: `${employee?.SituationFamiliale}` || "Information manquante",
    },
    {
      icon: "shield-check",
      title: "chef de famille",
      data:
        `${employee?.ChefFamille == 0 ? "Non" : "Oui"}` ||
        "Information manquante",
    },
    {
      icon: "user-group",
      title: "Nombre des enfants",
      data: `${employee?.NbrEnfants}` || "Information manquante",
    },
  ];

  const ProInfo = [
    {
      title: "CIN",
      data: `${employee?.Cin}` || "Information manquante",
    },
    {
      title: "solde de congé",
      data: `${employee?.SoldeConge}` || "Information manquante",
    },
    // {
    //   title: "département",
    //   data: `${employee?.Departement}` || "Information manquante",
    // },
    {
      title: "email",
      data: `${employee?.EmailPro}` || "Information manquante",
    },
    {
      title: "numéro de téléphone",
      data: `${employee?.TelPro}` || "Information manquante",
    },

    {
      title: "votre assurance",
      data: `${employee?.Assurance}` || "Information manquante",
    },
    // {
    //   title: "votre banque",
    //   data: `${employee?.Banque}` || "Information manquante",
    // },
    {
      title: "cnss",
      data: `${employee?.Cnss}` || "Information manquante",
    },
  ];

  const BankInfo = [
    {
      title: "Banque",
      data: `${employee?.Banque}` || "Information manquante",
    },
    {
      title: "RIB",
      data: `${employee?.Rib}` || "Information manquante",
    },
  ];

  const downloadPDF = () => {
    getMatriculeContractFile(matricule);
  };
  const download1PDF = () => {
    getMatriculeContract1File(matricule);
  };
  const download2PDF = () => {
    getMatriculeContract2File(matricule);
  };

  const downloadFichePDF = () => {
    getMatriculeFicheFile(matricule);
  };

  const downloadCinPDF = () => {
    getMatriculeCinFile(matricule);
  };

  const ContratInfo = [
    {
      title: "Status Contrat",
      data: `${employee?.StatusContrat}` || "Information manquante",
    },
    {
      title: "type de contrat",
      data: `${employee?.TypeContrat}` || "Information manquante",
    },
    {
      title: "Salaire",
      data: `${employee?.Salaire}` || "Information manquante",
    },
    {
      title: "Date Début contrat",
      data: `${employee?.DateDeb}` || "Information manquante",
    },
    {
      title: "Date Fin contrat",
      data: `${employee?.DateFin}` || "Information manquante",
    },
    {
      title: "contrat",
      data: (
        <a
          href={`${baseUrlDownload}Matricule=${matricule.matricule}`}
          download
          onClick={downloadPDF}
        >
          <img
            src={pdfIcon}
            alt="PDF"
            style={{ width: "30px", height: "30px" }}
          />
        </a>
      ),
    },
    {
      title: "Complément",
      data: (
        <a
          href={`${baseUrlCompDownload}Matricule=${matricule.matricule}`}
          download
          onClick={downloadPDF}
        >
          <img
            src={pdfIcon}
            alt="PDF"
            style={{ width: "30px", height: "30px" }}
          />
        </a>
      ),
    },
  ];

  const ContratInfo1 = [
    {
      title: "Status Contrat",
      data: `${employee?.StatusContrat1}` || "Information manquante",
    },
    {
      title: "type de contrat",
      data: `${employee?.TypeContrat1}` || "Information manquante",
    },
    {
      title: "Salaire",
      data: `${employee?.Salaire1}` || "Information manquante",
    },
    {
      title: "Date Début contrat",
      data: `${employee?.DateDeb1}` || "Information manquante",
    },
    {
      title: "Date Fin contrat",
      data: `${employee?.DateFin1}` || "Information manquante",
    },
    {
      title: "contrat 1",
      data: (
        <a
          href={`${baseUrl1Download}Matricule=${matricule.matricule}`}
          download
          onClick={download1PDF}
        >
          <img
            src={pdfIcon}
            alt="PDF"
            style={{ width: "30px", height: "30px" }}
          />
        </a>
      ),
    },
    {
      title: "Complément 1",
      
      data: (
        <a
          href={`${baseUrlComp1Download}Matricule=${matricule.matricule}`}
          download
          onClick={downloadPDF}
        >
          <img
            src={pdfIcon}
            alt="PDF"
            style={{ width: "30px", height: "30px" }}
          />
        </a>
      ),
    },
    
  ];

  const ContratInfo2 = [
    {
      title: "Status Contrat",
      data: `${employee?.StatusContrat2}` || "Information manquante",
    },
    {
      title: "type de contrat",
      data: `${employee?.TypeContrat2}` || "Information manquante",
    },
    {
      title: "Salaire",
      data: `${employee?.Salaire2}` || "Information manquante",
    },
    {
      title: "Date Début contrat",
      data: `${employee?.DateDeb2}` || "Information manquante",
    },
    {
      title: "Date Fin contrat",
      data: `${employee?.DateFin2}` || "Information manquante",
    },
    {
      title: "contrat 2",
      data: (
        <a
          href={`${baseUrl2Download}Matricule=${matricule.matricule}`}
          download
          onClick={download2PDF}
        >
          <img
            src={pdfIcon}
            alt="PDF"
            style={{ width: "30px", height: "30px" }}
          />
        </a>
      ),
    },
    {
      title: "Complément 2",
      data: (
        <a
          href={`${baseUrlComp2Download}Matricule=${matricule.matricule}`}
          download
          onClick={downloadPDF}
        >
          <img
            src={pdfIcon}
            alt="PDF"
            style={{ width: "30px", height: "30px" }}
          />
        </a>
      ),
    },
  ];

  const openPDFInNewTab = () => {
    window.open(
      `${baseUrlDownloadFichePostePDF}Matricule=${matricule.matricule}`,
      "_blank"
    );
  };

  const openCinPDF = () => {
    window.open(
      `${baseUrlDownloadCinPDF}Matricule=${matricule.matricule}`,
      "_blank"
    );
  };

  const openPDFDiplome = () => {
    window.open(
      `${baseUrlDownloadDiplomePDF}Matricule=${matricule.matricule}`,
      "_blank"
    );
  };

  const openPDFRib = () => {
    window.open(
      `${baseUrlDownloadRibPDF}Matricule=${matricule.matricule}`,
      "_blank"
    );
  };

  const openPDFExtrait = () => {
    window.open(
      `${baseUrlDownloadExtraitNiassPDF}Matricule=${matricule.matricule}`,
      "_blank"
    );
  };

  const openPDFPaie = () => {
    window.open(
      `${baseUrlDownloadPaiePDF}Matricule=${matricule.matricule}`,
      "_blank"
    );
  };

  const openPDFAttDeTra = () => {
    window.open(
      `${baseUrlDownloadAttDeTraPDF}Matricule=${matricule.matricule}`,
      "_blank"
    );
  };

  const DossietInfo = [
    {
      title: "Télécharger contrat",
      data: (
        <a
          href={`${baseUrlDownload}Matricule=${matricule.matricule}`}
          download
          onClick={downloadPDF}
        >
          <img
            src={pdfIcon}
            alt="PDF"
            style={{ width: "30px", height: "30px" }}
          />
        </a>
      ),
    },

    {
      title: "Télécharger Fiche de Poste",
      data: (
        <button onClick={openPDFInNewTab}>
          <img
            src={pdfIcon}
            alt="PDF"
            style={{ width: "30px", height: "30px" }}
          />
        </button>
      ),
    },

    {
      title: "Télécharger Cin",
      data: (
        <button onClick={openCinPDF}>
          <img
            src={pdfIcon}
            alt="PDF"
            style={{ width: "30px", height: "30px" }}
          />
        </button>
      ),
    },

    {
      title: "Télécharger Diplôme",
      data: (
        <button onClick={openPDFDiplome}>
          <img
            src={pdfIcon}
            alt="PDF"
            style={{ width: "30px", height: "30px" }}
          />
        </button>
      ),
    },

    {
      title: "Télécharger Rib",
      data: (
        <button onClick={openPDFRib}>
          <img
            src={pdfIcon}
            alt="PDF"
            style={{ width: "30px", height: "30px" }}
          />
        </button>
      ),
    },

    {
      title: "Télécharger Extrait de Naissance",
      data: (
        <button onClick={openPDFExtrait}>
          <img
            src={pdfIcon}
            alt="PDF"
            style={{ width: "30px", height: "30px" }}
          />
        </button>
      ),
    },

    {
      title: "Télécharger Paie",
      data: (
        <button onClick={openPDFPaie}>
          <img
            src={pdfIcon}
            alt="PDF"
            style={{ width: "30px", height: "30px" }}
          />
        </button>
      ),
    },

    {
      title: "Télécharger Attestation De Travail",
      data: (
        <button onClick={openPDFAttDeTra}>
          <img
            src={pdfIcon}
            alt="PDF"
            style={{ width: "30px", height: "30px" }}
          />
        </button>
      ),
    },
  ];

  const AffectationInfo = [
    {
      title: "Poste",
      data: employee?.Poste || "-",
    },
    ...(employee?.Poste === "Collaborateur"
      ? [
          {
            title: "TeamLeader",
            data: employee?.TeamleaderFullName || "-",
          },
          {
            title: "Manager",
            data: employee?.ManagerFullName || "-",
          },
          {
            title: "Responsable",
            data: employee?.ResponsableFullName || "-",
          },
        ]
      : []),
    ...(employee?.Poste === "Teamleader"
      ? [
          {
            title: "Manager",
            data: employee?.ManagerFullName || "-",
          },
          {
            title: "Responsable",
            data: employee?.ResponsableFullName || "-",
          },
        ]
      : []),
    ...(employee?.Poste === "Manager"
      ? [
          {
            title: "Responsable",
            data: employee?.ResponsableFullName || "-",
          },
        ]
      : []),
    // {
    //   title: "Télécharger Fiche de Poste",
    //   data: (
    //     <button onClick={openPDFInNewTab}>
    //       <img
    //         src={pdfIcon}
    //         alt="PDF"
    //         style={{ width: "30px", height: "30px" }}
    //       />
    //     </button>
    //   ),
    // },
  ];

  const historique = [
    {
      title: "Date D'embauche",
      date: employee?.DateEmbauche,
      time: employee?.DateEmbauche_Anciennete.years,
      time2: employee?.DateEmbauche_Anciennete.months,
      time3: employee?.DateEmbauche_Anciennete.days,

      status: employee?.DateEmbauche,
    },
    {
      title: "Poste TeamLeader",
      date: employee?.dpteamleader,
      time: employee?.dpteamleader_Anciennete.years,
      time2: employee?.dpteamleader_Anciennete.months,
      time3: employee?.dpteamleader_Anciennete.days,

      status: employee?.dpteamleader,
    },
    {
      title: "Poste Manager",
      date: employee?.dpmanager,
      time: employee?.dpmanager_Anciennete.years,
      time2: employee?.dpmanager_Anciennete.months,
      time3: employee?.dpmanager_Anciennete.days,

      status: employee?.dpmanager,
    },
    {
      title: "Poste Responsable",
      date: employee?.dpresponsable,
      time: employee?.dpresponsable_Anciennete.years,
      time2: employee?.dpresponsable_Anciennete.months,
      time3: employee?.dpresponsable_Anciennete.days,

      status: employee?.dpresponsable,
    },

    {
      title: "Date Départ " + `(${employee?.MotifDepart})`,
      date: employee?.DateDepart,
      time: employee?.totalperiode.years,
      time2: employee?.totalperiode.months,
      time3: employee?.totalperiode.days,

      status: employee?.DateDepart,
    },
  ];

  const handleUpdateSuccess = () => {
    setIsDataUpdated((prevState) => !prevState);
  };
  useEffect(() => {
    if (matricule) {
      getUserInfoByMatricule(matricule?.matricule);
    }
  }, [matricule, isDataUpdated]);

  // Nouveau rendu avec Tabs et header harmonisé avec le thème global
  return (
    <div className="profile-page space-y-8">
      {/* Loader */}
      {isLoading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/60 dark:bg-slate-900/60">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-primary-500 border-solid"></div>
        </div>
      )}
      {/* Header résumé harmonisé */}
      <div className="rounded-2xl shadow-lg bg-gradient-to-r from-blue-500 via-blue-400 to-green-400 p-6 mb-8 flex flex-col md:flex-row items-center gap-6 relative">
        <div className="bg-white bg-opacity-80 rounded-full p-2 shadow-lg w-36 h-36 flex items-center justify-center relative">
          {profileImage ? (
            <img src={`data:image/jpeg;base64,${profileImage}`} alt="" className="w-32 h-32 rounded-full object-cover" />
          ) : (
            <img src={avatar} alt="" className="w-32 h-32 rounded-full object-cover" />
          )}
          <span className="absolute bottom-2 right-2 opacity-80 hover:opacity-100 transition-opacity">
            <UpdateImage matricule={matricule} onUpdateSuccess={handleUpdateSuccess} />
          </span>
        </div>
        <div className="flex-1 text-center md:text-left">
          <div className="flex flex-wrap gap-4 items-center justify-center md:justify-start mb-2">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold shadow-sm bg-green-500 text-white">
              <Icon icon={statusEmployee === 'Active' ? 'heroicons:check-circle' : 'heroicons:x-circle'} className="text-lg" />
              {statusEmployee === 'Active' ? 'Actif' : 'Inactif'}
            </span>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-cyan-600 text-white">
              <Icon icon="heroicons:clock" className="text-base" />
              Etat Présence : {EtatPresence || "-"}
            </span>
          </div>
          <div className="text-3xl font-extrabold text-white drop-shadow mb-1 flex items-center gap-2 justify-center md:justify-start">
            <Icon icon="heroicons:user" className="text-white text-2xl" />
            {employee?.FullName || "Information manquante"}
          </div>
          <div className="text-lg text-white font-light drop-shadow">{employee?.Titre || "Information manquante"}</div>
          <div className="flex flex-wrap gap-8 mt-4 justify-center md:justify-start text-white">
            <div>
              <div className="text-xs uppercase opacity-80">Matricule</div>
              <div className="text-base font-semibold">{employee?.Matricule || "-"}</div>
            </div>
            <div>
              <div className="text-xs uppercase opacity-80">Département</div>
              <div className="text-base font-semibold">{employee?.Departement || "-"}</div>
            </div>
            <div>
              <div className="text-xs uppercase opacity-80">Poste</div>
              <div className="text-base font-semibold">{employee?.Poste || "-"}</div>
            </div>
            <div>
              <Tooltip
                title="Ancienneté dans l’entreprise"
                placement="top"
                className="btn btn-outline-dark"
                arrow
                allowHTML
                interactive
                theme="custom-light"
                maxWidth="320px"
                content={
                  <div className="text-slate-700 text-sm bg-white p-4 rounded shadow">
                    <h1 className="text-base bg-cyan-400 text-white rounded-t px-3 py-2 mb-2">Ancienneté</h1>
                    DATE D'EMBAUCHE : {employee?.DateEmbauche || "-"} <br />
                    {employee?.DateEmbauche_Anciennete?.years !== undefined ? employee?.DateEmbauche_Anciennete.years : "-"} AN <br />
                    {employee?.DateEmbauche_Anciennete?.months !== undefined ? employee?.DateEmbauche_Anciennete.months : "-"} MOIS <br />
                    {employee?.DateEmbauche_Anciennete?.days !== undefined ? employee?.DateEmbauche_Anciennete.days : "-"} JOURS <br />
                    Date Départ : {employee?.DateDepart || "-"}
                  </div>
                }
              />
            </div>
          </div>
        </div>
      </div>
      {/* Onglets modernes (inchangés) */}
      <Card className="p-0 rounded-2xl shadow-lg">
        <Tab.Group>
          <Tab.List className="flex flex-wrap gap-2 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-4 pt-4">
            {[
              { label: 'Infos personnelles', icon: 'heroicons:user-circle' },
              { label: 'Infos professionnelles', icon: 'heroicons:briefcase' },
              { label: 'Bancaires', icon: 'heroicons:credit-card' },
              { label: 'Contrat', icon: 'heroicons:document-text' },
              { label: 'Affectations', icon: 'heroicons:map' },
              { label: 'Dossier employé', icon: 'heroicons:folder' },
              { label: 'Historique de poste', icon: 'heroicons:clock' },
            ].map((tab, idx) => (
              <Tab as={Fragment} key={tab.label}>
                {({ selected }) => (
                  <button
                    className={`px-4 py-2 rounded-t-lg font-semibold transition-all duration-200 flex items-center gap-2 focus:outline-none cursor-pointer border-b-2 ${selected ? "bg-primary-500 text-white shadow-md border-primary-500" : "bg-transparent text-slate-700 dark:text-slate-300 border-transparent hover:bg-primary-100 dark:hover:bg-primary-900 hover:text-primary-600"}`}
                    style={{ boxShadow: selected ? '0 2px 8px 0 rgba(59,130,246,0.10)' : undefined }}
                  >
                    <Icon icon={tab.icon} className="text-lg" />
                    {tab.label}
                  </button>
                )}
              </Tab>
            ))}
          </Tab.List>
          <Tab.Panels className="p-6 transition-all duration-300">
            {/* Infos personnelles */}
            <Tab.Panel>
              <Card title={<div className="flex items-center gap-2 text-primary-600 text-xl font-semibold mb-4"><Icon icon="heroicons:user-circle" className="text-2xl" /> Les informations personnelles <UpdateInfosPerso matricule={matricule} onUpdateSuccess={handleUpdateSuccess} /></div>} className="rounded-xl shadow-md p-6">
                <ul className="list space-y-6 divide-y divide-slate-100 dark:divide-slate-700">
                  {PersoInfo.map((info, index) => (
                    <li className="flex items-center gap-4 py-2 group hover:bg-primary-50 dark:hover:bg-primary-900/30 rounded transition-all" key={index}>
                      <div className="flex-none text-2xl text-primary-500 group-hover:scale-110 transition-transform"><Icon icon={`heroicons:${info.icon}`} /></div>
                      <div className="flex-1">
                        <div className="uppercase text-xs text-slate-500 dark:text-slate-300 mb-1 leading-[12px]">{info.title}</div>
                        <span className="text-base text-slate-700 dark:text-slate-50 font-medium">{info.data}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </Card>
            </Tab.Panel>
            {/* Infos professionnelles */}
            <Tab.Panel>
              <Card title={<div className="flex items-center gap-2 text-primary-600 text-xl font-semibold mb-4"><Icon icon="heroicons:briefcase" className="text-2xl" /> Les informations professionnelles</div>} className="rounded-xl shadow-md p-6">
                <div className="flex flex-wrap gap-8">
                  {ProInfo.map((info, index) => (
                    <div className="flex flex-col gap-1 min-w-[180px] bg-slate-50 dark:bg-slate-800/40 rounded-lg p-4 shadow-sm hover:shadow-md transition-all" key={index}>
                      <div className="uppercase text-xs text-slate-500 dark:text-slate-300 mb-1 leading-[12px]">{info.title}</div>
                      <span className="text-base text-slate-700 dark:text-slate-50 font-medium">{info.data}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </Tab.Panel>
            {/* Bancaires */}
            <Tab.Panel>
              <Card title={<div className="flex items-center gap-2 text-primary-600 text-xl font-semibold mb-4"><Icon icon="heroicons:credit-card" className="text-2xl" /> Les informations bancaires</div>} className="rounded-xl shadow-md p-6">
                <div className="flex flex-wrap gap-8">
                  {BankInfo.map((info, index) => (
                    <div className="flex flex-col gap-1 min-w-[180px] bg-slate-50 dark:bg-slate-800/40 rounded-lg p-4 shadow-sm hover:shadow-md transition-all" key={index}>
                      <div className="uppercase text-xs text-slate-500 dark:text-slate-300 mb-1 leading-[12px]">{info.title}</div>
                      <span className="text-base text-slate-700 dark:text-slate-50 font-medium">{info.data}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </Tab.Panel>
            {/* Contrat */}
            <Tab.Panel>
              <Card title={<div className="flex items-center gap-2 text-primary-600 text-xl font-semibold mb-4"><Icon icon="heroicons:document-text" className="text-2xl" /> Les Informations Du Contrat <ImportContrat matricule={matricule} onUpdateSuccess={handleUpdateSuccess} /><ImportContrat1 matricule={matricule} onUpdateSuccess={handleUpdateSuccess} /><ImportContrat2 matricule={matricule} onUpdateSuccess={handleUpdateSuccess} /><ImportContratComp matricule={matricule} onUpdateSuccess={handleUpdateSuccess} /><ImportContratComp1 matricule={matricule} onUpdateSuccess={handleUpdateSuccess} /><ImportContratComp2 matricule={matricule} onUpdateSuccess={handleUpdateSuccess} /></div>} className="rounded-xl shadow-md p-6">
                <div className="flex flex-wrap gap-8">
                  {ContratInfo.map((info, index) => {
                    const statusColor = info.title === "Status Contrat" ? info.data === "ACTUEL" ? "text-blue-500" : info.data === "TERMINER" ? "text-green-500" : "text-gray-500" : "text-slate-700 dark:text-slate-50";
                    return (
                      <div className="flex flex-col gap-1 min-w-[180px] bg-slate-50 dark:bg-slate-800/40 rounded-lg p-4 shadow-sm hover:shadow-md transition-all" key={index}>
                        <div className="uppercase text-xs text-slate-500 dark:text-slate-300 mb-1 leading-[12px]">{info.title}</div>
                        <span className={`text-base font-medium ${statusColor}`}>{info.data}</span>
                      </div>
                    );
                  })}
                </div>
              </Card>
            </Tab.Panel>
            {/* Affectations */}
            <Tab.Panel>
              <Card title={<div className="flex items-center gap-2 text-primary-600 text-xl font-semibold mb-4"><Icon icon="heroicons:map" className="text-2xl" /> Les Affectations <UpdateAffectation matricule={matricule} onUpdateSuccess={handleUpdateSuccess} /></div>} className="rounded-xl shadow-md p-6">
                <div className="flex flex-wrap gap-8">
                  {AffectationInfo.map((info, index) => (
                    <div className="flex flex-col gap-1 min-w-[180px] bg-slate-50 dark:bg-slate-800/40 rounded-lg p-4 shadow-sm hover:shadow-md transition-all" key={index}>
                      <div className="uppercase text-xs text-slate-500 dark:text-slate-300 mb-1 leading-[12px]">{info.title}</div>
                      <span className="text-base text-slate-700 dark:text-slate-50 font-medium">{info.data}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </Tab.Panel>
            {/* Dossier employé */}
            <Tab.Panel>
              <Card className="rounded-xl shadow-md p-6">
                <div className="mb-4 text-primary-600 text-xl font-semibold flex items-center gap-2"><Icon icon="heroicons:folder" className="text-2xl" /> Dossier Employée</div>
                <div className="flex flex-wrap gap-8">
                  {/* Contrat */}
                  <div className="relative flex flex-col gap-2 min-w-[180px] bg-slate-50 dark:bg-slate-800/40 rounded-lg p-4 shadow-sm hover:shadow-md transition-all">
                    <span className="absolute top-2 right-2"><ImportContrat matricule={matricule} onUpdateSuccess={handleUpdateSuccess} /></span>
                    <div className="uppercase text-xs text-slate-500 dark:text-slate-300 mb-1 leading-[12px]">TÉLÉCHARGER CONTRAT</div>
                    {DossietInfo[0]?.data}
                  </div>
                  {/* Fiche de poste */}
                  <div className="relative flex flex-col gap-2 min-w-[180px] bg-slate-50 dark:bg-slate-800/40 rounded-lg p-4 shadow-sm hover:shadow-md transition-all">
                    <span className="absolute top-2 right-2"><ImportFichePoste matricule={matricule} onUpdateSuccess={handleUpdateSuccess} /></span>
                    <div className="uppercase text-xs text-slate-500 dark:text-slate-300 mb-1 leading-[12px]">TÉLÉCHARGER FICHE DE POSTE</div>
                    {DossietInfo[1]?.data}
                  </div>
                  {/* CIN */}
                  <div className="relative flex flex-col gap-2 min-w-[180px] bg-slate-50 dark:bg-slate-800/40 rounded-lg p-4 shadow-sm hover:shadow-md transition-all">
                    <span className="absolute top-2 right-2"><ImportCin matricule={matricule} onUpdateSuccess={handleUpdateSuccess} /></span>
                    <div className="uppercase text-xs text-slate-500 dark:text-slate-300 mb-1 leading-[12px]">TÉLÉCHARGER CIN</div>
                    {DossietInfo[2]?.data}
                  </div>
                  {/* Diplôme */}
                  <div className="relative flex flex-col gap-2 min-w-[180px] bg-slate-50 dark:bg-slate-800/40 rounded-lg p-4 shadow-sm hover:shadow-md transition-all">
                    <span className="absolute top-2 right-2"><ImportDiplome matricule={matricule} onUpdateSuccess={handleUpdateSuccess} /></span>
                    <div className="uppercase text-xs text-slate-500 dark:text-slate-300 mb-1 leading-[12px]">TÉLÉCHARGER DIPLÔME</div>
                    {DossietInfo[3]?.data}
                  </div>
                  {/* RIB */}
                  <div className="relative flex flex-col gap-2 min-w-[180px] bg-slate-50 dark:bg-slate-800/40 rounded-lg p-4 shadow-sm hover:shadow-md transition-all">
                    <span className="absolute top-2 right-2"><ImportRib matricule={matricule} onUpdateSuccess={handleUpdateSuccess} /></span>
                    <div className="uppercase text-xs text-slate-500 dark:text-slate-300 mb-1 leading-[12px]">TÉLÉCHARGER RIB</div>
                    {DossietInfo[4]?.data}
                  </div>
                  {/* Extrait de naissance */}
                  <div className="relative flex flex-col gap-2 min-w-[180px] bg-slate-50 dark:bg-slate-800/40 rounded-lg p-4 shadow-sm hover:shadow-md transition-all">
                    <span className="absolute top-2 right-2"><ImportExtraitNaiss matricule={matricule} onUpdateSuccess={handleUpdateSuccess} /></span>
                    <div className="uppercase text-xs text-slate-500 dark:text-slate-300 mb-1 leading-[12px]">TÉLÉCHARGER EXTRAIT DE NAISSANCE</div>
                    {DossietInfo[5]?.data}
                  </div>
                  {/* Paie */}
                  <div className="relative flex flex-col gap-2 min-w-[180px] bg-slate-50 dark:bg-slate-800/40 rounded-lg p-4 shadow-sm hover:shadow-md transition-all">
                    <span className="absolute top-2 right-2"><ImportPaie matricule={matricule} onUpdateSuccess={handleUpdateSuccess} /></span>
                    <div className="uppercase text-xs text-slate-500 dark:text-slate-300 mb-1 leading-[12px]">TÉLÉCHARGER PAIE</div>
                    {DossietInfo[6]?.data}
                  </div>
                  {/* Attestation de travail */}
                  <div className="relative flex flex-col gap-2 min-w-[180px] bg-slate-50 dark:bg-slate-800/40 rounded-lg p-4 shadow-sm hover:shadow-md transition-all">
                    <span className="absolute top-2 right-2"><ImportAttDeTra matricule={matricule} onUpdateSuccess={handleUpdateSuccess} /></span>
                    <div className="uppercase text-xs text-slate-500 dark:text-slate-300 mb-1 leading-[12px]">TÉLÉCHARGER ATTESTATION DE TRAVAIL</div>
                    {DossietInfo[7]?.data}
                  </div>
                </div>
              </Card>
            </Tab.Panel>
            {/* Historique de poste */}
            <Tab.Panel>
              <Card title={<div className="flex items-center gap-2 text-primary-600 text-xl font-semibold mb-4"><Icon icon="heroicons:clock" className="text-2xl" /> Ancienneté dans le poste <UpdateHistoriquePoste matricule={matricule} onUpdateSuccess={handleUpdateSuccess} /></div>} className="rounded-xl shadow-md p-6 bg-slate-50 dark:bg-slate-800/40">
                <ul className="relative ltr:pl-2 rtl:pr-2 divide-y divide-slate-100 dark:divide-slate-700">
                  {historique.map((item, i) => (
                    <li key={i} className={`py-4 ltr:border-l-2 rtl:border-r-2 border-slate-100 dark:border-slate-700 last:border-none ltr:pl-[22px] rtl:pr-[22px] relative before:absolute ltr:before:left-[-8px] rtl:before:-right-2 before:top-[0px] before:rounded-full before:w-4 before:h-4 before:bg-slate-900 dark:before:bg-slate-600 before:leading-[2px] before:content-[url('@/assets/images/all-img/ck.svg')] ${item.status !== "0000-00-00" ? "before:opacity-100" : " before:opacity-50"}`}>
                      <div className="p-[10px] relative top-[-20px]">
                        <h2 className="text-lg font-semibold dark:text-slate-400-900 mb-1 text-slate-700 flex items-center gap-2"><Icon icon="heroicons:arrow-right-circle" className="text-primary-500" />{item.title}</h2>
                        <p className="text-sm capitalize text-slate-700 dark:text-slate-300">
                          Date : {item.date || "-"}<br />
                          {item.time !== undefined ? item.time : "-"} AN && {item.time2 !== undefined ? item.time2 : "-"} Mois && {item.time3 !== undefined ? item.time3 : "-"} Jours
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </Card>
            </Tab.Panel>
          </Tab.Panels>
        </Tab.Group>
      </Card>
    </div>
  );
};

export default profile;
