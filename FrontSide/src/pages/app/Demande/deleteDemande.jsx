import React, { useState } from "react";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Modal from "@/components/ui/Modal";
import Tooltip from "@/components/ui/Tooltip";
import { useDeleteDemandeMutation } from "@/store/api/demandeApi/demandeInfoApiSlice";
import { toast } from "react-toastify";

const DeleteDemande = ({ idDem, onDeleteSuccess }) => {
  const [activeModal, setActiveModal] = useState(false);

  const [deleteDemande] = useDeleteDemandeMutation();

  const openModal = () => {
    setActiveModal(true);
  };

  const closeModal = () => {
    setActiveModal(false);
  };

  const handleDeleteClick = () => {
    deleteDemande({ idDem });
    onDeleteSuccess();
    closeModal();
    toast.success("Demande Supprimée Avec Succès");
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
        title="Supprimer Demande"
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
          Êtes-vous sûr de supprimer cette Demande ?
        </div>
      </Modal>
    </>
  );
};

export default DeleteDemande;
