import React, { useState } from "react";
import Modal from "@/components/ui/Modal";

import Fileinput from "@/components/ui/Fileinput";
import Button from "@/components/ui/Button";
import { toast } from "react-toastify";

import { useAddCsvFileEtatMutation } from "@/store/api/etatPresenceApi/etatInfoApiSlice";

const ImportEtat = ({ onUpdateSuccess }) => {
  const [activeModal, setActiveModal] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  const [importCsvEtat] = useAddCsvFileEtatMutation();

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
    try {
      await importCsvEtat({ data: formData });
      toast.success("Fichier importée avec succès.");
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
      <button className="btn btn-outline-primary" onClick={openModal}>
        Importer Etat
      </button>
      <Modal
        className="max-w-md"
        title="Importer csv Etat de Présence"
        labelClass="btn-outline-primary"
        activeModal={activeModal}
        label="Ajouter un collaborateur"
        onClose={closeModal}
        footerContent={
          <Button
            text="Enregistrer"
            className="btn-dark "
            onClick={handleAcceptClick}
          />
        }
      >
        <Fileinput
          placeholder="Choisir fichier CSV..."
          label="Importer CSV"
          name="file"
          selectedFile={selectedFile}
          onChange={handleFileChange}
        />
      </Modal>
    </>
  );
};

export default ImportEtat;
