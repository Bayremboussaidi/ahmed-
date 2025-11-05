import React, { useState } from "react";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Modal from "@/components/ui/Modal";
import Tooltip from "@/components/ui/Tooltip";
import { useDeletePointageRetardByMatriculeMutation } from "@/store/api/pointageApi/pointageInfoApiSlice";
import { toast } from "react-toastify";

const DeletePointageRetard = ({ matricule, datejour, onUpdateSuccess }) => {
  const [activeModal, setActiveModal] = useState(false);
  const [deletePointageRetard] = useDeletePointageRetardByMatriculeMutation();

  const openModal = () => {
    setActiveModal(true);
  };

  const closeModal = () => {
    setActiveModal(false);
  };

  const handleDeleteClick = async () => {
    try {
      console.log("Deleting with data:", { matricule, datejour });
      const result = await deletePointageRetard({ matricule, datejour }).unwrap();
      console.log("Delete result:", result);
  
      if (typeof onUpdateSuccess === 'function') {
        onUpdateSuccess(); 
      }
  
      toast.success("Ligne Supprimée Avec Succès");
      closeModal();
    } catch (error) {
      console.error("Error deleting:", error);
      toast.error("Error, please try again.");
    }
  };

  return (
    <>
      <Tooltip
        content="Supprimer"
        placement="top"
        arrow
        animation="shift-away"
        theme="danger"
      >
        <button className="action-btn" type="button" onClick={openModal}>
          <Icon icon="heroicons:trash" />
        </button>
      </Tooltip>

      <Modal
        title="Supprimer Ligne"
        labelClass="btn-outline-dark"
        activeModal={activeModal}
        onClose={closeModal}
        footerContent={
          <Button
            text="Confirmer"
            className="btn-danger"
            onClick={handleDeleteClick}
          />
        }
      >
        <div className="text-base text-slate-600 dark:text-slate-300">
          Êtes-vous sûr de supprimer cette ligne ?
        </div>
      </Modal>
    </>
  );
};

export default DeletePointageRetard;
