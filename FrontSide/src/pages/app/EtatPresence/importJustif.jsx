import React, { useState } from "react";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Modal from "@/components/ui/Modal";
import Tooltip from "@/components/ui/Tooltip";
import { useAddFileJustifMutation } from "@/store/api/demandeApi/demandeInfoApiSlice";
import { toast } from "react-toastify";
import Card from "@/components/ui/Card";
import Fileinput from "@/components/ui/Fileinput";

const ImportJustif = ({ matricule, dateJourEtat, onUpdateSuccess }) => {
  const [activeModal, setActiveModal] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  const [addJustif] = useAddFileJustifMutation();

  const openModal = () => {
    setActiveModal(true);
  };

  const closeModal = () => {
    setActiveModal(false);
  };

  const handleAcceptClick = async () => {
    if (!selectedFile) {
      toast.error("Veuillez sélectionner un fichier.");
      return;
    }

    const formData = new FormData();
    formData.append("file", selectedFile);
    const matriculeData = matricule;
    const dateJourEtatData = dateJourEtat;

    try {
      await addJustif({
        matricule: matriculeData,
        dateJourEtat: dateJourEtatData,

        data: formData,
      });
      toast.success("Justif importée avec succès.");
      closeModal();
      onUpdateSuccess();
      setSelectedFile(null);
    } catch (error) {
      console.error("Error updating image:", error);
      toast.error("Erreur lors de l'importation du justificatif.");
    }
  };

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  return (
    <>
      <Tooltip
        content="Importer Justif"
        placement="top"
        arrow
        animation="shift-away"
      >
        <button className="action-btn" type="button" onClick={openModal}>
          <Icon icon="heroicons-outline:document-arrow-up" />
        </button>
      </Tooltip>

      <Modal
        title="Ajouter Justif"
        labelClass="btn-outline-dark"
        activeModal={activeModal}
        onClose={closeModal}
        footerContent={
          <Button
            text="Enregistrer"
            className="btn-dark"
            onClick={handleAcceptClick}
          />
        }
      >
        <div className="text-base text-slate-600 dark:text-slate-300">
          <Card title="Justif">
            <Fileinput
              placeholder="Choisir un fichier..."
              label="Importer Justif"
              name="file"
              selectedFile={selectedFile}
              onChange={handleFileChange}
            />
          </Card>
        </div>
      </Modal>
    </>
  );
};

export default ImportJustif;
