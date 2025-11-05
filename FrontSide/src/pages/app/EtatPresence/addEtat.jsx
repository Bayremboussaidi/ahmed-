import React, { useState } from "react";
import Textinput from "@/components/ui/Textinput";
import Button from "@/components/ui/Button";
import Select from "@/components/ui/Select";
import Modal from "@/components/ui/Modal";
import { toast } from "react-toastify";
import { useForm } from "react-hook-form";
import { useAddEtatByMatriculeMutation } from "@/store/api/etatPresenceApi/etatInfoApiSlice";

const AddEtat = ({ onAddSuccess }) => {
  const [addEtat] = useAddEtatByMatriculeMutation();
  const [activeModal, setActiveModal] = useState(false);
  const [selectedType, setSelectedType] = useState("");
  const [apiError, setApiError] = useState(null);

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
    mode: "all",
  });

  const OnSubmit = async (data) => {
    try {
      await addEtat(data).unwrap();
      toast.success("Demande Ajoutée avec succès");
      closeModal();
      onAddSuccess();
    } catch (error) {
      console.error("API Error: ", error);
      setApiError(error.data.message);
      toast.error("Erreur lors de l'ajout de la demande");
    }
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

  const handleTypeChange = (event) => {
    setSelectedType(event.target.value);
  };

  return (
    <>
      <button className="btn btn-outline-primary" onClick={openModal}>
        Ajouter Etat de Présence
      </button>
      <Modal
        title="Ajouter une Demande"
        labelClass="btn-outline-primary"
        activeModal={activeModal}
        onClose={closeModal}
      >
        <div className="text-base text-slate-600 dark:text-slate-300">
          {apiError && <p className="text-red-500">{apiError}</p>}
          <form onSubmit={handleSubmit(OnSubmit)}>
            <Textinput
              type="text"
              label="Matricule"
              name="Matricule"
              error={errors}
              register={register}
              placeholder="Exemple GLOBxx"
            />

            <Textinput
              type="date"
              label="Date Etat"
              name="DateJourEtat"
              //   error={errors}
              register={register}
              placeholder="Exemple GLOBxx"
            />

            <Select
              label="Etat"
              name="EtatDePresance"
              options={Etatoptions}
              register={register}
              onChange={handleTypeChange}
            />

            <br></br>
            <Button text="submit" className="btn-dark" type="submit" />
          </form>
        </div>
      </Modal>
    </>
  );
};

export default AddEtat;
