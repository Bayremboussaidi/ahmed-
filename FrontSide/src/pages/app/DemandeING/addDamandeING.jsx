import React, { useState, useEffect } from "react";
import Textinput from "@/components/ui/Textinput";
import Button from "@/components/ui/Button";
import Select from "@/components/ui/Select";
import Modal from "@/components/ui/Modal";
import { toast } from "react-toastify";
import { useForm } from "react-hook-form";
import { useAddDemandeByMatriculeMutation } from "@/store/api/demandeApi/demandeInfoApiSlice";
import useDecodedToken from "@/customHooks/decodedToken";

const AddDemandeING = ({ onAddSuccess }) => {
  const [addDemande] = useAddDemandeByMatriculeMutation();
  const [activeModal, setActiveModal] = useState(false);
  const [selectedType, setSelectedType] = useState("");
  const [apiError, setApiError] = useState(null);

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
      await addDemande(data).unwrap();
      toast.success("Demande Ajoutée avec succès");
      closeModal();
      onAddSuccess();
    } catch (error) {
      console.error("API Error: ", error);
      setApiError(error.data.message);
      toast.error("Erreur lors de l'ajout de la demande");
    }
  };

  const Recoptions = [
    { value: "Attestation", label: "Attestation" },
    { value: "FicheDePaie", label: "FicheDePaie" },
    { value: "Conge", label: "Conge" },
    { value: "CertificatDeTravail", label: "CertificatDeTravail" },
  ];

  const Moisoptions = [
    { value: "Janvier", label: "Janvier" },
    { value: "Février", label: "Février" },
    { value: "Mars", label: "Mars" },
    { value: "Avril", label: "Avril" },
    { value: "Mai", label: "Mai" },
    { value: "Juin", label: "Juin" },
    { value: "Juillet", label: "Juillet" },
    { value: "Août", label: "Août" },
    { value: "Septembre", label: "Septembre" },
    { value: "Octobre", label: "Octobre" },
    { value: "Novembre", label: "Novembre" },
    { value: "Décembre", label: "Décembre" },
  ];

  const handleTypeChange = (event) => {
    setSelectedType(event.target.value);
  };

  return (
    <>
      <button className="btn btn-outline-primary" onClick={openModal}>
        Ajouter une Demande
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
              //   error={errors}
              register={register}
              placeholder="Exemple GLOBxx"
              defaultValue={decodedToken?.Matricule || ""}
              disabled
            />

            <Select
              label="Type Demande"
              name="TypeDemande"
              options={Recoptions}
              register={register}
              onClick={handleTypeChange}
            />

            {selectedType === "Attestation" && (
              <Textinput
                type="text"
                label="Déscription"
                name="CommentDemande"
                // error={errors}
                register={register}
                placeholder="Veuillez compléter ces informations"
              />
            )}

            {selectedType === "FicheDePaie" && (
              <>
                <Select
                  label="Mois"
                  name="MoisPaie"
                  options={Moisoptions}
                  register={register}
                />
                <Textinput
                  type="text"
                  label="Déscription"
                  name="CommentDemande"
                  //   error={errors}
                  register={register}
                  placeholder="Veuillez compléter ces informations"
                />
              </>
            )}

            {selectedType === "Conge" && (
              <>
                <Textinput
                  type="date"
                  label="Date début congé"
                  name="DateDebConge"
                  //   error={errors}
                  register={register}
                />
                <Textinput
                  type="number"
                  label="Nombre de jour"
                  name="NbrJourConge"
                  //   error={errors}
                  register={register}
                  placeholder="nbr jour"
                />
                <Textinput
                  type="date"
                  label="Date Fin congé"
                  name="DateFinConge"
                  //   error={errors}
                  register={register}
                />
                <Textinput
                  type="text"
                  label="Déscription"
                  name="CommentDemande"
                  //   error={errors}
                  register={register}
                  placeholder="Veuillez compléter ces informations"
                />
              </>
            )}
            {selectedType === "CertificatDeTravail" && (
              <Textinput
                type="text"
                label="Déscription"
                name="CommentDemande"
                // error={errors}
                register={register}
                placeholder="max 3 derniers mois"
              />
            )}
            <br></br>
            <Button text="submit" className="btn-dark" type="submit" />
          </form>
        </div>
      </Modal>
    </>
  );
};

export default AddDemandeING;
