import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Icon from "@/components/ui/Icon";
import Card from "@/components/ui/Card";
import avatar from "@/assets/images/avatar/av-7.jpg";
import pdfIcon from "@/assets/images/logo/pdf-icon.jpg";

import bgImage from "@/assets/images/all-img/image-1.png";

import { useGetProfileInfoMutation } from "@/store/api/usersInfoApi/userInfoApiSlice";
import useArrayBufferToBase64 from "@/customHooks/bufferImage";

import UpdateImage from "./updateImage";
import UpdateInfosPerso from "./updateInfosPerso";
// import UpdateHistoriquePoste from "./updateHistoriquePoste";
import { baseUrlDownload } from "@/store/api/apiSlice";
import {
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
  useDownloadFichePostePDFMutation,
} from "@/store/api/contratApi/contratInfoApiSlice";
// import UpdateAffectation from "./updateAffectation";
// import ImportContrat from "./importContrat";
// import ImportFichePoste from "./importFichePoste";
import Tooltip from "@/components/ui/Tooltip";

const Profil = () => {
  const matricule = useParams();
  const [getUserInfoByMatricule, { data: employeeInformation, isLoading }] =
    useGetProfileInfoMutation();
  const [getMatriculeContractFile] = useDownloadContractPDFMutation();
  const [getMatriculeFicheFile] = useDownloadFichePostePDFMutation();

  const employee = employeeInformation && employeeInformation[0];

  const statusEmployee = employee?.Status === 1 ? "Active" : "Inactive";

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

  const downloadFichePDF = () => {
    getMatriculeFicheFile(matricule);
  };

  const ContratInfo = [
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
      title: "Télécharger votre contrat",
      data: (
        <a
          href={`${baseUrlDownload}Matricule=${matricule.matricule}`}
          download
          onClick={downloadPDF}
        >
          <img
            src={pdfIcon}
            alt="PDF"
            style={{ width: "70px", height: "70px" }}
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
            style={{ width: "70px", height: "70px" }}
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
            style={{ width: "70px", height: "70px" }}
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
            style={{ width: "70px", height: "70px" }}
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
            style={{ width: "70px", height: "70px" }}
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
            style={{ width: "70px", height: "70px" }}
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
            style={{ width: "70px", height: "70px" }}
          />
        </button>
      ),
    },

    {
      title: "Télécharger Fiche Paie",
      data: (
        <button onClick={openPDFPaie}>
          <img
            src={pdfIcon}
            alt="PDF"
            style={{ width: "70px", height: "70px" }}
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
            style={{ width: "70px", height: "70px" }}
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
    //         style={{ width: "70px", height: "70px" }}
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

  return (
    <div>
      <div className="space-y-5 profile-page">
        <div className="profiel-wrap px-[75px] pb-10 md:pt-[84px] pt-10 rounded-lg bg-white dark:bg-slate-800 lg:flex lg:space-y-0 space-y-6 justify-between items-end relative z-[1]">
          <div
            className="bg-slate-900 dark:bg-slate-700 absolute left-0 top-0 md:h-1/2 h-[150px] w-full z-[-1] rounded-t-lg"
            style={{ backgroundImage: `url(${bgImage})` }}
          ></div>
          <div className="profile-box flex-none md:text-start text-center">
            <div className="md:flex items-end md:space-x-6 rtl:space-x-reverse">
              <div className="flex-none">
                <div className="md:h-[186px] md:w-[186px] h-[140px] w-[140px] md:ml-0 md:mr-0 ml-auto mr-auto md:mb-0 mb-4 rounded-full ring-4 ring-slate-100 relative">
                  {profileImage ? (
                    <img
                      src={`data:image/jpeg;base64,${profileImage}`}
                      alt=""
                      className="w-full h-full object-cover rounded-full"
                    />
                  ) : (
                    <img
                      src={avatar}
                      alt=""
                      className="w-full h-full object-cover rounded-full"
                    />
                  )}

                  <Link
                    to="#"
                    className="absolute right-2 h-8 w-8 bg-slate-50 text-slate-600 rounded-full shadow-sm flex flex-col items-center justify-center md:top-[140px] top-[100px]"
                  >
                    <UpdateImage
                      matricule={matricule}
                      onUpdateSuccess={handleUpdateSuccess}
                    />
                  </Link>
                </div>
              </div>
              <div className="flex-1">
                <div className="text-2xl font-medium text-slate-900 dark:text-slate-200 mb-[3px]">
                  <span className={cellClassName}>{statusEmployee}</span>
                  <br></br>
                  {employee?.FullName || "Information manquante"}
                </div>
                <div className="text-sm font-light text-slate-600 dark:text-slate-400">
                  {employee?.Titre || "Information manquante"}
                </div>
              </div>
            </div>
          </div>

          <div className="profile-info-500 md:flex md:text-start text-center flex-1 max-w-[516px] md:space-y-0 space-x-4 ml-[-10px]">
            <div className="flex-auto">
              <div className="text-base text-slate-900 dark:text-slate-300 font-medium mb-1">
                Matricule
              </div>
              <div className="text-sm text-slate-600 font-light dark:text-slate-300">
                {employee?.Matricule || "Information manquante"}
              </div>
            </div>

            <div className="flex-auto">
              <div className="text-base text-slate-900 dark:text-slate-300 font-medium mb-1">
                Département
              </div>
              <div className="text-sm text-slate-600 font-light dark:text-slate-300">
                {employee?.Departement || "Information manquante"}
              </div>
            </div>

            <div className="flex-auto">
              <div className="text-base text-slate-900 dark:text-slate-300 font-medium mb-1">
                Poste
              </div>
              <div className="text-sm text-slate-600 font-light dark:text-slate-300">
                {employee?.Poste || "Information manquante"}
              </div>
            </div>

            <div className="flex-auto">
              <div className="text-base text-slate-900 dark:text-slate-300 font-medium mb-1">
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
                    <div className="dark:text-slate-300 text-slate-600 text-sm">
                      <h1 className="text-base bg-cyan-500 dark:bg-slate-600 dark:bg-opacity-70 text-white rounded-t px-[9px] mt-[-5px] mx-[-9px] mb-3 py-2">
                        Ancienneté
                      </h1>
                      DATE D'EMBAUCHE :{" "}
                      {employee?.DateEmbauche || "Information manquante"}{" "}
                      <br></br>
                      {employee?.DateEmbauche_Anciennete.years} AN <br></br>
                      {employee?.DateEmbauche_Anciennete.months} MOIS <br></br>
                      {employee?.DateEmbauche_Anciennete.days} JOURS <br></br>
                      Date Départ :{" "}
                      {employee?.DateDepart || "Information manquante"}{" "}
                    </div>
                  }
                />
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-12 gap-6">
          <div className="lg:col-span-4 col-span-12">
            <Card
              title={
                <div className="flex items-center space-x-4">
                  <h2 className="text-xl font-medium text-gray-900">
                    Les inforamtions personnelles
                  </h2>
                  <UpdateInfosPerso
                    matricule={matricule}
                    onUpdateSuccess={handleUpdateSuccess}
                  />
                </div>
              }
            >
              <ul className="list space-y-8">
                {PersoInfo.map((info, index) => {
                  return (
                    <li
                      className="flex space-x-3 rtl:space-x-reverse"
                      key={index}
                    >
                      <div className="flex-none text-2xl text-slate-600 dark:text-slate-300">
                        <Icon icon={`heroicons:${info.icon}`} />
                      </div>
                      <div className="flex-1">
                        <div className="uppercase text-xs text-slate-500 dark:text-slate-300 mb-1 leading-[12px]">
                          {info.title}
                        </div>
                        <a className="text-base text-slate-600 dark:text-slate-50">
                          {info.data}
                        </a>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </Card>
            <br></br>
            <div className="lg:col-span-4 col-span-12">
              <Card
                title={
                  <div className="flex items-center space-x-4">
                    <h2 className="text-xl font-medium text-gray-900">
                      Ancienneté dans le poste
                    </h2>
                    {/* <UpdateHistoriquePoste
                      matricule={matricule}
                      onUpdateSuccess={handleUpdateSuccess}
                    /> */}
                  </div>
                }
              >
                <ul className="relative ltr:pl-2 rtl:pr-2">
                  {historique.map((item, i) => (
                    <li
                      key={i}
                      className={`
               ${
                 item.status !== "0000-00-00"
                   ? "before:opacity-100"
                   : " before:opacity-50"
               }

                 ltr:border-l-2 rtl:border-r-2 border-slate-100 dark:border-slate-700 pb-4 
                 last:border-none ltr:pl-[22px] rtl:pr-[22px] relative before:absolute ltr:before:left-[-8px] 
                 rtl:before:-right-2 before:top-[0px] before:rounded-full before:w-4 before:h-4
                  before:bg-slate-900 dark:before:bg-slate-600 before:leading-[2px] 
                  before:content-[url('@/assets/images/all-img/ck.svg')] `}
                    >
                      <div className="p-[10px] relative top-[-20px]">
                        <h2 className="text-lg font-medium dark:text-slate-400-900 mb-1 text-slate-600">
                          {item.title}
                        </h2>
                        <p className="text-sm capitalize dark:text-slate-400">
                          Date : {item.date}
                          <br></br>
                          {item.time} AN && {item.time2} Mois && {item.time3}{" "}
                          Jours
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          </div>
          <div className="lg:col-span-8 col-span-12 flex flex-col gap-6">
            <Card title="Les informations professionnelles">
              <div className="flex flex-wrap gap-8">
                {ProInfo.map((info, index) => {
                  return (
                    <div
                      className="flex space-x-3 rtl:space-x-reverse "
                      key={index}
                    >
                      <div className="flex-1">
                        <div className="uppercase text-xs text-slate-500 dark:text-slate-300 mb-1 leading-[12px]">
                          {info.title}
                        </div>
                        <a className="text-base text-slate-600 dark:text-slate-50">
                          {info.data}
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
            <Card title="Les informations bancaires">
              <div className="flex flex-wrap gap-8">
                {BankInfo.map((info, index) => {
                  return (
                    <div
                      className="flex space-x-3 rtl:space-x-reverse "
                      key={index}
                    >
                      <div className="flex-1">
                        <div className="uppercase text-xs text-slate-500 dark:text-slate-300 mb-1 leading-[12px]">
                          {info.title}
                        </div>
                        <a className="text-base text-slate-600 dark:text-slate-50">
                          {info.data}
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
            <Card
              title={
                <div className="flex items-center space-x-4">
                  <h2 className="text-xl font-medium text-gray-900">
                    Les Informations Du Contrat
                  </h2>
                  {/* <ImportContrat
                    matricule={matricule}
                    onUpdateSuccess={handleUpdateSuccess}
                  /> */}
                </div>
              }
            >
              <div className="flex flex-wrap gap-8">
                {ContratInfo.map((info, index) => {
                  return (
                    <div
                      className="flex space-x-3 rtl:space-x-reverse "
                      key={index}
                    >
                      <div className="flex-1">
                        <div className="uppercase text-xs text-slate-500 dark:text-slate-300 mb-1 leading-[12px]">
                          {info.title}
                        </div>
                        <a className="text-base text-slate-600 dark:text-slate-50">
                          {info.data}
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>

            <Card
              title={
                <div className="flex items-center space-x-4">
                  <h2 className="text-xl font-medium text-gray-900">
                    Les Affectations
                  </h2>
                  {/* <UpdateAffectation
                    matricule={matricule}
                    onUpdateSuccess={handleUpdateSuccess}
                  /> */}
                </div>
              }
            >
              <div className="flex flex-wrap gap-8">
                {AffectationInfo.map((info, index) => {
                  return (
                    <div
                      className="flex space-x-3 rtl:space-x-reverse "
                      key={index}
                    >
                      <div className="flex-1">
                        <div className="uppercase text-xs text-slate-500 dark:text-slate-300 mb-1 leading-[12px]">
                          {info.title}
                        </div>
                        <a className="text-base text-slate-600 dark:text-slate-50">
                          {info.data}
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>

            <Card>
              <div className="flex items-center space-x-4">
                <h2 className="text-xl font-medium text-gray-900">
                  Dossier Employée
                </h2>
              </div>
              <br></br>

              {/* <div className="flex items-center space-x-4">
                Importer Contrat
                <ImportContrat
                  matricule={matricule}
                  onUpdateSuccess={handleUpdateSuccess}
                />
              </div>
              <div className="flex items-center space-x-4 ">
                Importer Fiche De Poste
                <ImportFichePoste
                  matricule={matricule}
                  onUpdateSuccess={handleUpdateSuccess}
                />
              </div>
              <br></br> */}
              <div className="flex flex-wrap gap-8">
                {DossietInfo.map((info, index) => (
                  <div
                    className="flex space-x-3 rtl:space-x-reverse"
                    key={index}
                  >
                    <div className="flex-1">
                      <div className="uppercase text-xs text-slate-500 dark:text-slate-300 mb-1 leading-[12px]">
                        {info.title}
                      </div>
                      <a className="text-base text-slate-600 dark:text-slate-50">
                        {info.data}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profil;
