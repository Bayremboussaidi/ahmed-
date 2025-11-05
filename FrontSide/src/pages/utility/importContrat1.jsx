import React, { useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Modal from "@/components/ui/Modal";
import Tooltip from "@/components/ui/Tooltip";
import { useAddFileContrat1ByMatriculeMutation } from "@/store/api/contratApi/contratInfoApiSlice";
import { toast } from "react-toastify";
import Card from "@/components/ui/Card";
import Fileinput from "@/components/ui/Fileinput";

const ImportContrat1 = ({ matricule, onUpdateSuccess }) => {
  const [activeModal, setActiveModal] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  const [addContrat] = useAddFileContrat1ByMatriculeMutation();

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
      await addContrat({ matricule: matriculeData, data: formData });
      toast.success("Fichier Contrat mis à jour avec succès.");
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
      <Tooltip content="Import Contrat 1" placement="top" arrow animation="shift-away">
        <button className="action-btn" type="button" onClick={openModal}>
          <Icon icon="heroicons:pencil-square" />
        </button>
      </Tooltip>

      <Modal
        title="Ajouter  un contrat 1"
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
          <Card title="Contrat 1">
            <Fileinput
              placeholder="Choisir une fichier..."
              label="Importer Contrat 1"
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

export default ImportContrat1;
