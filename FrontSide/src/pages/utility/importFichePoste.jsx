import React, { useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Modal from "@/components/ui/Modal";
import Tooltip from "@/components/ui/Tooltip";
import { useAddFilePosteByMatriculeMutation } from "@/store/api/contratApi/contratInfoApiSlice";
import { toast } from "react-toastify";
import Card from "@/components/ui/Card";
import Fileinput from "@/components/ui/Fileinput";

const ImportFichePoste = ({ matricule, onUpdateSuccess }) => {
  const [activeModal, setActiveModal] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  const [addFichePoste] = useAddFilePosteByMatriculeMutation();

  const openModal = () => {
    setActiveModal(true);
  };

  const closeModal = () => {
    setActiveModal(false);
  };

  const handleAcceptClick = async () => {
    if (!selectedFile) {
      toast.error("Veuillez sélectionner une fichier.");
      return;
    }

    const formData = new FormData();
    formData.append("file", selectedFile);
    const matriculeData = matricule?.matricule;
    try {
      await addFichePoste({ matricule: matriculeData, data: formData });
      toast.success("Fiche de Poste mis à jour avec succès.");
      closeModal();
      onUpdateSuccess();
      setSelectedFile(null);
    } catch (error) {
      console.error("Error updating image:", error);
    }
  };

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  return (
    <>
      <Tooltip content="Importer Fiche De Poste" placement="top" arrow animation="shift-away">
        <button className="action-btn" type="button" onClick={openModal}>
          <Icon icon="heroicons:pencil-square" />
        </button>
      </Tooltip>

      <Modal
        title="Ajouter une Fiche de poste"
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
          <Card title="Fiche de Poste">
            <Fileinput
              placeholder="Choisir une fichier..."
              label="Importer Fiche de Poste"
              name="basic"
              selectedFile={selectedFile}
              onChange={handleFileChange}
            />
          </Card>
        </div>
      </Modal>
    </>
  );
};

export default ImportFichePoste;
