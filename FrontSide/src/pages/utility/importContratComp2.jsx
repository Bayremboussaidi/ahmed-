import React, { useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Modal from "@/components/ui/Modal";
import Tooltip from "@/components/ui/Tooltip";
import { useAddFileContratComp2ByMatriculeMutation } from "@/store/api/contratApi/contratInfoApiSlice";
import { toast } from "react-toastify";
import Card from "@/components/ui/Card";
import Fileinput from "@/components/ui/Fileinput";

const ImportContratComp2 = ({ matricule, onUpdateSuccess }) => {
  const [activeModal, setActiveModal] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  const [addContrat] = useAddFileContratComp2ByMatriculeMutation();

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
      toast.success("Fichier Contrat 2 complément  mis à jour avec succès.");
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
      <Tooltip content="Import contrat complément 2" placement="top" arrow animation="shift-away">
        <button className="action-btn" type="button" onClick={openModal}>
          <Icon icon="heroicons:pencil-square" />
        </button>
      </Tooltip>

      <Modal
        title="Ajouter  un contrat 2 complément"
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
          <Card title="Contrat">
            <Fileinput
              placeholder="Choisir une fichier..."
              label="Importer Contrat 2 complément"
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

export default ImportContratComp2;
