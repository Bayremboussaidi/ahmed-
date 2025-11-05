import React, { useState, useEffect } from "react";
import Textinput from "@/components/ui/Textinput";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { toast } from "react-toastify";

import Select from "@/components/ui/Select";
import { useAddReclamationByMatriculeMutation } from "@/store/api/reclamationApi/reclamationInfoApiSlice";
import Modal from "@/components/ui/Modal";

const AddReclamation = ({ onAddSuccess }) => {
  const [addReclamation] = useAddReclamationByMatriculeMutation();

  const [activeModal, setActiveModal] = useState(false);

  const openModal = () => {
    setActiveModal(true);
  };
  const closeModal = () => {
    setActiveModal(false);
    onAddSuccess();
  };

  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm({
    // resolver: yupResolver(currentStepSchema),
    mode: "all",
  });

  const OnSubmit = async (data) => {
    await addReclamation(data);

    toast.success("Réclamation Ajoutée avec succèes");
    closeModal();
    onAddSuccess();
  };

  const Recoptions = [
    {
      value: "Paie",
      label: "Paie",
    },
    {
      value: "Transport",
      label: "Transport",
    },
    {
      value: "Repas",
      label: "Repas",
    },
    {
      value: "Planning",
      label: "Planning",
    },
    {
      value: "Personnelle",
      label: "Personnelle",
    },
    {
      value: "Autre",
      label: "Autre",
    },
  ];

  return (
    <>
      <button className="btn btn-outline-primary" onClick={openModal}>
        Ajouter une Réclamation
      </button>
      <Modal
        title="Ajouter une Réclamation"
        labelClass="btn-outline-primary"
        activeModal={activeModal}
        onClose={closeModal}
      >
        <div className="text-base text-slate-600 dark:text-slate-300">
          <form onSubmit={handleSubmit(OnSubmit)}>
            <Textinput
              type="text"
              label="Matricule"
              name="Matricule"
              error={errors}
              register={register}
              placeholder="Veuillez compléter ces informations"
            />

            <Select
              label="Type Reclamation"
              name="TypeReclamation"
              options={Recoptions}
              register={register}
            />

            <Textinput
              type="text"
              label="Reclamation"
              name="Reclamation"
              error={errors}
              register={register}
              placeholder="Veuillez compléter ces informations"
            />

            <Button text="submit" className="btn-dark" type="submit" />
          </form>
        </div>
      </Modal>
    </>
  );
};

export default AddReclamation;
