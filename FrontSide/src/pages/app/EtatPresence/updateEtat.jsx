import React, { useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Modal from "@/components/ui/Modal";
import Textinput from "@/components/ui/Textinput";
import Tooltip from "@/components/ui/Tooltip";
import {
  useGetEtatInfoByIdMutation,
  useUpdateEtatByIdMutation,
} from "@/store/api/etatPresenceApi/etatInfoApiSlice";
import { toast } from "react-toastify";
import Select from "@/components/ui/Select";
import Fileinput from "@/components/ui/Fileinput";

const UpdateEtat = ({ idEt, onUpdateSuccess }) => {
  const [activeModal, setActiveModal] = useState(false);
  const [updatedData, setUpdatedData] = useState({});
  const [originalData, setOriginalData] = useState({});
  const [selectedFile, setSelectedFile] = useState(null);

  const [getEtatById, { data: etatInfoById, isError, isLoading, isSuccess }] =
    useGetEtatInfoByIdMutation();

  const [updateEtat] = useUpdateEtatByIdMutation();

  const openModal = () => {
    setActiveModal(true);
  };

  const closeModal = () => {
    setActiveModal(false);
  };

  useEffect(() => {
    if (etatInfoById && etatInfoById.length > 0) {
      const initialData = etatInfoById[0];
      setOriginalData(initialData);
      setUpdatedData(initialData);
    }
  }, [etatInfoById]);

  useEffect(() => {
    getEtatById(idEt);
  }, []);

  const handleAcceptClick = async () => {
    const formData = new FormData();

    for (const key in updatedData) {
      formData.append(key, updatedData[key]);
    }

    if (selectedFile) {
      formData.append("Justif", selectedFile);
    }

    try {
      await updateEtat({ idEt, data: formData }).unwrap();
      toast.success("Mise à jour réussie");
      closeModal();
      onUpdateSuccess();
    } catch (error) {
      toast.error("Erreur lors de la mise à jour");
    }
  };

  const handleInputChange = (field, value) => {
    setUpdatedData((prevData) => ({
      ...prevData,
      [field]: value,
    }));
  };

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  const Etatoptions = [
    { value: "Present", label: "Present" },
    { value: "Absent", label: "Absent" },
    { value: "Teletravail", label: "Teletravail" },
    { value: "Autorisation", label: "Autorisation" },
    { value: "Jour Recuperation", label: "Jour Recuperation" },
    { value: "Demi Jour Recuperation", label: "Demi Jour Recuperation" },
    { value: "Conge", label: "Conge" },
    { value: "Conge Paye", label: "Conge Paye" },
    { value: "Conge Special", label: "Conge Special" },
    { value: "Conge Sans Solde", label: "Conge Sans Solde" },
    { value: "Demission", label: "Demission" },
    { value: "FPE", label: "FPE" },
  ];

  return (
    <>
      <Tooltip content="Modifier" placement="top" arrow animation="shift-away">
        <button className="action-btn" type="button" onClick={openModal}>
          <Icon icon="heroicons:pencil-square" />
        </button>
      </Tooltip>

      <Modal
        title="Mettre à jour Etat"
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
        <div className="text-base text-slate-600 dark:text-slate-300">
          {etatInfoById &&
            etatInfoById.map((etatField) => (
              <React.Fragment
                key={`${etatField.Matricule}-${etatField.EtatDePresance}-${etatField.Justif}`}
              >
                <Textinput
                  label="Matricule"
                  type="text"
                  defaultValue={originalData.Matricule}
                  disabled
                />

                <Select
                  label="Etat"
                  options={Etatoptions}
                  onChange={(e) =>
                    handleInputChange("EtatDePresance", e.target.value)
                  }
                  value={updatedData.EtatDePresance}
                />

                <Fileinput
                  placeholder="Choisir une fichier..."
                  label="Importer Justif"
                  name="basic"
                  selectedFile={selectedFile}
                  onChange={handleFileChange}
                  preview
                />
              </React.Fragment>
            ))}
        </div>
      </Modal>
    </>
  );
};

export default UpdateEtat;
