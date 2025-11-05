import React, { useEffect, useMemo, useState } from "react";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Modal from "@/components/ui/Modal";
import Tooltip from "@/components/ui/Tooltip";
import Card from "@/components/ui/Card";
import { toast } from "react-toastify";

import {
  useGetUserInfoByMatriculeMutation,
  useGetPosteInfoQuery,
  // useGetDepartementInfoQuery,
  useUpdateAffectationByMatriculeMutation,
} from "@/store/api/usersInfoApi/userInfoApiSlice";

import Textinput from "@/components/ui/Textinput";
import Select from "@/components/ui/Select";

const UpdateAffectation = ({ matricule, onUpdateSuccess }) => {
  const [activeModal, setActiveModal] = useState(false);

  const [updatedData, setUpdatedData] = useState({});
  const [formData, setFormData] = useState({});

  const [
    getAllInfoByMatricule,
    { data: AllInfoByMatricule, isError, isLoading, isSuccess },
  ] = useGetUserInfoByMatriculeMutation();

  const { data: usersData, refetch } = useGetPosteInfoQuery();

  const [updatePoste] = useUpdateAffectationByMatriculeMutation();

  const openModal = () => {
    setActiveModal(true);
  };

  const closeModal = () => {
    setActiveModal(false);
  };

  const handleAcceptClick = () => {
    const matriculeData = matricule?.matricule;
    const modifiedData = { ...formData };

    if (!Object.values(modifiedData).some((value) => value !== "")) {
      toast.error("Veuillez sélectionner au moins un champ à mettre à jour");
      return;
    }

    updatePoste({ matricule: matriculeData, data: modifiedData })
      .then((response) => {
        if (response.error) {
          toast.error("Erreur lors de la mise à jour de l'affectation");
        } else {
          toast.success("Affectation modifiée avec succès");
          closeModal();
          onUpdateSuccess();
        }
      })
      .catch(() => {
        toast.error("Erreur lors de la mise à jour de l'affectation");
      });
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
    getAllInfoByMatricule(matricule.matricule);
  }, [matricule]);

  useEffect(() => {
    if (AllInfoByMatricule && AllInfoByMatricule.length > 0) {
      setUpdatedData(AllInfoByMatricule[0]);
      setFormData({});
    }
  }, [AllInfoByMatricule]);

  const fieldsToRender = [
    "TeamleaderFullName",
    "ManagerFullName",
    "ResponsableFullName",
  ];

  // const fieldsToRender2 = ["Teamleader", "Manager", "Responsable"];

  return (
    <>
      <Tooltip content="Modifier" placement="top" arrow animation="shift-away">
        <button className="action-btn" type="button" onClick={openModal}>
          <Icon icon="heroicons:pencil-square" />
        </button>
      </Tooltip>

      <Modal
        title="Mettre à jour Affectations"
        labelClass="btn-outline-dark"
        className="max-w-2xl"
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
        <>
          <div className="p-10 text-base text-slate-600 dark:text-slate-300 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {AllInfoByMatricule &&
              AllInfoByMatricule.length > 0 &&
              fieldsToRender.map((field) => (
                <div className="mt-4" key={field}>
                  {AllInfoByMatricule[0]?.Poste === "Collaborateur" ||
                  (AllInfoByMatricule[0]?.Poste === "Teamleader" &&
                    (field === "ManagerFullName" ||
                      field === "ResponsableFullName")) ||
                  (AllInfoByMatricule[0]?.Poste === "Manager" &&
                    field === "ResponsableFullName") ? (
                    <Textinput
                      type="text"
                      disabled
                      label={field}
                      defaultValue={AllInfoByMatricule[0][field]}
                      placeholder="Information manquante"
                    />
                  ) : null}
                </div>
              ))}
          </div>
          <div className="p-10 text-base text-slate-600 dark:text-slate-300 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {usersData && (
              <>
                <div className="mt-4">
                  <Select
                    label="Selectionner Matricule Teamleader"
                    options={usersData
                      .filter((user) => user.Poste === "Teamleader")
                      .map((user) => ({
                        label: user.Matricule,
                        value: user.Matricule,
                      }))}
                    onChange={(e) =>
                      handleInputChange("Teamleader", e.target.value)
                    }
                    value={formData["Teamleader"] || ""}
                  />
                </div>

                <div className="mt-4">
                  <Select
                    label="Selectionner Matricule Manager"
                    options={usersData
                      .filter((user) => user.Poste === "Manager")
                      .map((user) => ({
                        label: user.Matricule,
                        value: user.Matricule,
                      }))}
                    onChange={(e) =>
                      handleInputChange("Manager", e.target.value)
                    }
                    value={formData["Manager"] || ""}
                  />
                </div>

                <div className="mt-4">
                  <Select
                    label="Selectionner Matricule Responsable"
                    options={usersData
                      .filter((user) => user.Poste === "Responsable")
                      .map((user) => ({
                        label: user.Matricule,
                        value: user.Matricule,
                      }))}
                    onChange={(e) =>
                      handleInputChange("Responsable", e.target.value)
                    }
                    value={formData["Responsable"] || ""}
                  />
                </div>
              </>
            )}
          </div>
        </>
      </Modal>
    </>
  );
};

export default UpdateAffectation;
