import React, { useState } from "react";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Modal from "@/components/ui/Modal";
import Tooltip from "@/components/ui/Tooltip";
import { useDeleteReclamationMutation } from "@/store/api/reclamationApi/reclamationInfoApiSlice";
import { toast } from "react-toastify";

const DeleteReclamation = ({ idRec, onDeleteSuccess }) => {
  const [activeModal, setActiveModal] = useState(false);

  const [deleteReclamation] = useDeleteReclamationMutation();

  const openModal = () => {
    setActiveModal(true);
  };

  const closeModal = () => {
    setActiveModal(false);
  };

  const handleDeleteClick = () => {
    deleteReclamation({ idRec });
    onDeleteSuccess();
    closeModal();
    toast.success("Réclamation Supprimée Avec Succès");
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
        title="Supprimer Réclamation"
        labelClass="btn-outline-dark"
        activeModal={activeModal}
        onClose={closeModal}
        footerContent={
          <Button
            text="Confirmer"
            className="btn-danger "
            onClick={handleDeleteClick}
          />
        }
      >
        <div className="text-base text-slate-600 dark:text-slate-300">
          Êtes-vous sûr de supprimer cette Réclamation ?
        </div>
      </Modal>
    </>
  );
};

export default DeleteReclamation;
