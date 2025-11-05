import React, { useState, useEffect } from "react";
import Textinput from "@/components/ui/Textinput";
import Button from "@/components/ui/Button";
import { toast } from "react-toastify";
import { useForm } from "react-hook-form";
import Select from "@/components/ui/Select";
import Modal from "@/components/ui/Modal";
import { useAddReclamationByMatriculeMutation } from "@/store/api/reclamationApi/reclamationInfoApiSlice";
import useDecodedToken from "@/customHooks/decodedToken";

const AddReclamationING = ({ onAddSuccess }) => {
  const [addReclamation] = useAddReclamationByMatriculeMutation();
  const [activeModal, setActiveModal] = useState(false);
  const decodedToken = useDecodedToken();

  const openModal = () => {
    setActiveModal(true);
  };

  const closeModal = () => {
    setActiveModal(false);
    onAddSuccess();
  };

  const {
    register,
    setValue,
    formState: { errors },
    handleSubmit,
  } = useForm({
    mode: "all",
  });

  useEffect(() => {
    if (decodedToken?.Matricule) {
      setValue("Matricule", decodedToken.Matricule);
    }
  }, [decodedToken, setValue]);

  const OnSubmit = async (data) => {
    try {
      await addReclamation(data).unwrap();
      toast.success("Réclamation Ajoutée avec succès");
      closeModal();
      onAddSuccess();
    } catch (error) {
      console.error("API Error: ", error);
      toast.error("Erreur lors de l'ajout de la réclamation");
    }
  };

  const Recoptions = [
    { value: "Paie", label: "Paie" },
    { value: "Transport", label: "Transport" },
    { value: "Repas", label: "Repas" },
    { value: "Planning", label: "Planning" },
    { value: "Personnelle", label: "Personnelle" },
    { value: "Autre", label: "Autre" },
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
              // error={errors}
              register={register}
              defaultValue={decodedToken?.Matricule || ""}
              disabled
            />

            <Select
              label="Type Réclamation"
              name="TypeReclamation"
              options={Recoptions}
              register={register}
            />

            <Textinput
              type="text"
              label="Réclamation"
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

export default AddReclamationING;
