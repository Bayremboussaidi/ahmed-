import React, { useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Modal from "@/components/ui/Modal";
import Tooltip from "@/components/ui/Tooltip";
import {
  useGetUserInfoByMatriculeMutation,
  useUpdatePersoInfoByMatriculeMutation,
} from "@/store/api/usersInfoApi/userInfoApiSlice";
import { toast } from "react-toastify";
import Textinput from "@/components/ui/Textinput";
import Select from "@/components/ui/Select";
import {
  chefOptions,
  niveauOptions,
  situationFamilialeOptions,
} from "@/constant/data";

const UpdateInfosPerso = ({ matricule, onUpdateSuccess }) => {
  const [activeModal, setActiveModal] = useState(false);
  const [updatedData, setUpdatedData] = useState({});
  const [formData, setFormData] = useState({});

  const [
    getUserInfoByMatricule,
    { data: userInfoByMatricule, isError, isLoading, isSuccess },
  ] = useGetUserInfoByMatriculeMutation();

  const [updateInfos] = useUpdatePersoInfoByMatriculeMutation();

  const openModal = () => {
    setActiveModal(true);
  };

  const closeModal = () => {
    setActiveModal(false);
  };

  const handleAcceptClick = () => {
    const matriculeData = matricule?.matricule;

    const modifiedData = {};
    for (const key in formData) {
      if (
        fieldsToRender.includes(key) &&
        formData[key] !== userInfoByMatricule[0][key]
      ) {
        modifiedData[key] = formData[key];
      } else {
        modifiedData[key] = userInfoByMatricule[0][key];
      }
    }

    updateInfos({ matricule: matriculeData, data: modifiedData });
    toast.success("Mise à jour Inforamtions Personnelles réussie");
    closeModal();
    onUpdateSuccess();
  };

  const handleInputChange = (key, value) => {
    setUpdatedData((prevData) => ({
      ...prevData,
      [key]: value,
    }));
    setFormData((prevFormData) => ({
      ...prevFormData,
      [key]: value,
    }));
  };

  useEffect(() => {
    getUserInfoByMatricule(matricule.matricule);
  }, [matricule]);

  useEffect(() => {
    if (userInfoByMatricule && userInfoByMatricule.length > 0) {
      setUpdatedData(userInfoByMatricule[0]);
      if (Object.keys(formData).length === 0) {
        const initialFormData = {};
        fieldsToRender.forEach((field) => {
          initialFormData[field] = userInfoByMatricule[0][field];
        });
        setFormData(initialFormData);
      }
    }
  }, [userInfoByMatricule]);

  const fieldsToRender = [
    "TelPerso",
    "EmailPerso",
    "Adresse",
    "CodePostal",
    "DateNaissance",
    "Formation",
    "NiveauEtude",
    "Specialite",
    "LieuNaissance",
    "SituationFamiliale",
    "ChefFamille",
    "NbrEnfants",
  ];

  return (
    <>
      <Tooltip content="Modifier" placement="top" arrow animation="shift-away">
        <button className="action-btn" type="button" onClick={openModal}>
          <Icon icon="heroicons:pencil-square" />
        </button>
      </Tooltip>

      <Modal
        title="Mettre à jour Informations Personnelles"
        labelClass="btn-outline-dark"
        activeModal={activeModal}
        onClose={closeModal}
        footerContent={
          <Button
            text="Enregistrer"
            className="btn-dark "
            onClick={handleAcceptClick}
          />
        }
      >
        <div className="text-base text-slate-600 dark:text-slate-300 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {userInfoByMatricule &&
            userInfoByMatricule.length > 0 &&
            fieldsToRender.map((field) => {
              // Affichage conditionnel comme HorizontalForm
              if (field === "ChefFamille" && (formData["SituationFamiliale"] === "célibataire" || !formData["SituationFamiliale"])) {
                return null;
              }
              if (field === "NbrEnfants" && (formData["SituationFamiliale"] === "célibataire" || !formData["SituationFamiliale"] || formData["ChefFamille"] !== "1")) {
                return null;
              }
              return (
                <div className="mt-4" key={field}>
                  {field === "NiveauEtude" ? (
                    <Select
                      label="NiveauEtude"
                      options={niveauOptions}
                      onChange={(e) => handleInputChange(field, e.target.value)}
                      value={formData[field]}
                    />
                  ) : field === "SituationFamiliale" ? (
                    <Select
                      label="SituationFamiliale"
                      options={situationFamilialeOptions}
                      onChange={(e) => handleInputChange(field, e.target.value)}
                      value={formData[field]}
                    />
                  ) : field === "ChefFamille" ? (
                    <Select
                      label="ChefFamille"
                      options={chefOptions}
                      onChange={(e) => handleInputChange(field, e.target.value)}
                      value={formData[field]}
                    />
                  ) : (
                    <Textinput
                      type="text"
                      label={field}
                      defaultValue={userInfoByMatricule[0][field]}
                      onChange={(e) => handleInputChange(field, e.target.value)}
                      placeholder="Information manquante"
                    />
                  )}
                </div>
              );
            })}
        </div>
      </Modal>
    </>
  );
};

export default UpdateInfosPerso;
