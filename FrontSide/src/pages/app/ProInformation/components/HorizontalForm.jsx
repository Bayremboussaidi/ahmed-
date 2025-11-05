import React, { useState, useEffect } from "react";
import Textinput from "@/components/ui/Textinput";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { toast } from "react-toastify";
import {
  contratFields,
  fieldsLabels,
  infoBancairesFields,
} from "@/constant/data";
import Select from "@/components/ui/Select";
import { useAddUserInfoByMatriculeMutation } from "@/store/api/usersInfoApi/userInfoApiSlice";
import {
  useAddCIVPContratByMatriculeMutation,
  useAddCDIContratByMatriculeMutation,
  useAddCDDContratByMatriculeMutation,
  useAddNonDeclareByMatriculeMutation,
} from "@/store/api/contratApi/contratInfoApiSlice";

const steps = [
  {
    id: 1,
    title: "Les informations personnelles",
  },
  {
    id: 2,
    title: "Les informations bancaires",
  },
  {
    id: 3,
    title: "Les Informations du contrat",
  },
];

let stepSchema = yup.object().shape({
  Matricule: yup.string().required("Veuillez saisir ce champ !"),
  FullName: yup.string().required("Veuillez saisir ce champ !"),
  SituationFamiliale: yup.string().required("Veuillez sélectionner une situation familiale !"),
  ChefFamille: yup.string().when("SituationFamiliale", {
    is: (val) => val && val !== "célibataire",
    then: yup.string().required("Veuillez indiquer si vous êtes chef de famille !"),
    otherwise: yup.string().notRequired(),
  }),
  NbrEnfants: yup.string().when(["SituationFamiliale", "ChefFamille"], {
    is: (situation, chef) => situation && situation !== "célibataire" && chef === "1",
    then: yup.string().required("Veuillez indiquer le nombre d'enfants !"),
    otherwise: yup.string().notRequired(),
  }),
  // Les autres champs sont requis comme avant
  ...fieldsLabels.filter(f => !["Matricule", "FullName", "SituationFamiliale", "ChefFamille", "NbrEnfants"].includes(f.fieldName)).reduce((acc, field) => {
      acc[field.fieldName] = yup.string().required("Veuillez saisir ce champ !");
    return acc;
  }, {}),
});

let personalSchema = yup.object().shape({
  Banque: yup.string().required("Veuillez saisir ce champ !"),
  Rib: yup.string().required("Veuillez saisir ce champ !"),
});

let addressSchema = yup.object().shape(
  contratFields.reduce((acc, field) => {
    if (field.fieldName === "DateFin" || field.fieldName === "DateDeb") {
      acc[field.fieldName] = yup.string();
    } else {
      acc[field.fieldName] = yup
        .string()
        .required("Veuillez saisir ce champ !");
    }
    return acc;
  }, {})
);

const HorizontalForm = ({ closeModal, onAddSuccess }) => {
  const [stepNumber, setStepNumber] = useState(0);
  const [contractType, setContractType] = useState("");
  const [contractFieldsFiltered, setContractFieldsFiltered] = useState([]);
  const [situationFamiliale, setSituationFamiliale] = useState("");
  const [chefFamille, setChefFamille] = useState("");

  const [addUser] = useAddUserInfoByMatriculeMutation();
  const [generateCIVPContrat] = useAddCIVPContratByMatriculeMutation();
  const [generateCDIContrat] = useAddCDIContratByMatriculeMutation();
  const [generateCDDContrat] = useAddCDDContratByMatriculeMutation();
  const [generateNonDeclare] = useAddNonDeclareByMatriculeMutation();

  useEffect(() => {
    setContractFieldsFiltered(contratFields);
  }, []);

  let currentStepSchema;
  switch (stepNumber) {
    case 0:
      currentStepSchema = stepSchema;
      break;
    case 1:
      currentStepSchema = personalSchema;
      break;
    case 2:
      currentStepSchema = addressSchema;
      break;
    default:
      currentStepSchema = stepSchema;
  }

  const {
    register,
    formState: { errors },
    handleSubmit,
    watch,
  } = useForm({
    resolver: yupResolver(currentStepSchema),
    mode: "all",
  });

  // Synchronisation de l'état avec le formulaire
  const watchedSituationFamiliale = watch("SituationFamiliale", "");
  const watchedChefFamille = watch("ChefFamille", "");

  const OnSubmit = async (data) => {
    let totalSteps = steps.length;
    const isLastStep = stepNumber === totalSteps - 1;
    if (isLastStep) {
      await addUser(data);
      data.TypeContrat === "CIVP"
        ? generateCIVPContrat(data.Matricule)
        : data.TypeContrat === "CIVP 2"
        ? generateCIVPContrat(data.Matricule)
        : data.TypeContrat === "CDI"
        ? generateCDIContrat(data.Matricule)
        : data.TypeContrat === "CDD"
        ? generateCDDContrat(data.Matricule)
        : data.TypeContrat === "Non Déclaré"
        ? generateNonDeclare(data.Matricule)
        : null;
      toast.success("Employée et contrat ajouté avec succès");
      closeModal();
      onAddSuccess();
    } else {
      setStepNumber(stepNumber + 1);
    }
  };

  const handlePrev = () => {
    setStepNumber(stepNumber - 1);
  };

  const handleContractTypeChange = (selectedType) => {
    setContractType(selectedType);
    let filteredFields = contratFields.filter((field) => {
      if (selectedType === "CDI" && field.fieldName === "DateFin") {
        return false;
      }
      if (
        selectedType === "Non Déclaré" &&
        (field.fieldName === "DateDeb" || field.fieldName === "DateFin")
      ) {
        return false;
      }
      return true;
    });
    setContractFieldsFiltered(filteredFields);
  };

  // Updated fields configuration for personal information step
  const personalFields = fieldsLabels.some(field => field.fieldName === "SituationFamiliale")
    ? fieldsLabels.map(field =>
        field.fieldName === "SituationFamiliale"
          ? {
              fieldName: "SituationFamiliale",
              label: "Situation Familiale",
              type: "select",
              options: ["célibataire", "marié(e)", "veuf(ve)", "divorcé(e)"]
            }
          : field
      )
    : [
        ...fieldsLabels,
        {
          fieldName: "SituationFamiliale",
          label: "Situation Familiale",
          type: "select",
          options: ["célibataire", "marié(e)", "veuf(ve)", "divorcé(e)"]
        }
      ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
      <div className="w-full max-w-4xl mx-auto">
        <div className="flex items-center mb-8 gap-3">
          <div className="bg-indigo-100 p-3 rounded-full shadow">
            <Icon icon="heroicons-outline:user-add" className="text-3xl text-indigo-600" />
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 tracking-tight">Ajouter un collaborateur</h2>
        </div>
        <Card className="shadow-xl rounded-2xl border-0 bg-white/90">
          <div className="p-6 md:p-10">
            <div className="flex z-[5] items-center relative justify-center md:mx-8 mb-10">
            {steps.map((item, i) => (
              <div
                className="relative z-[1] items-center flex flex-start flex-1 last:flex-none group"
                key={i}
              >
                <div
                  className={`${
                    stepNumber >= i
                        ? "bg-indigo-600 text-white ring-indigo-600 ring-offset-2 dark:ring-offset-slate-500 dark:bg-indigo-600 dark:ring-indigo-600"
                        : "bg-white ring-indigo-600 ring-opacity-70 text-indigo-600 dark:text-slate-300 dark:bg-slate-600 dark:ring-indigo-600 text-opacity-70"
                    } transition duration-150 icon-box md:h-12 md:w-12 h-7 w-7 rounded-full flex flex-col items-center justify-center relative z-[66] ring-2 md:text-lg text-base font-medium shadow-md`}
                >
                  {stepNumber <= i ? (
                    <span>{i + 1}</span>
                  ) : (
                    <span className="text-3xl">
                      <Icon icon="bx:check-double" />
                    </span>
                  )}
                </div>
                <div
                  className={`${
                    stepNumber >= i
                        ? "bg-indigo-600 dark:bg-indigo-600"
                      : "bg-[#E0EAFF] dark:bg-slate-700"
                  } absolute top-1/2 h-[2px] w-full`}
                ></div>
                <div
                  className={`${
                    stepNumber >= i
                        ? "text-indigo-600 dark:text-slate-300"
                      : "text-slate-500 dark:text-slate-300 dark:text-opacity-40"
                  } absolute top-full text-base md:leading-6 mt-3 transition duration-150 md:opacity-100 opacity-0 group-hover:opacity-100`}
                >
                  <span className="w-max">{item.title}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="conten-box">
            <form onSubmit={handleSubmit(OnSubmit)}>
              {stepNumber === 0 && (
                <div>
                    <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-7 pt-4">
                      {/* Matricule */}
                      <Textinput
                        label={fieldsLabels.find(f => f.fieldName === "Matricule").label}
                        name="Matricule"
                        type="text"
                        error={errors["Matricule"]}
                        register={register}
                        placeholder="Matricule"
                        icon={<Icon icon="heroicons-outline:identification" className="text-indigo-400" />}
                      />
                      {/* FullName */}
                      <Textinput
                        label={fieldsLabels.find(f => f.fieldName === "FullName").label}
                        name="FullName"
                        type="text"
                        error={errors["FullName"]}
                        register={register}
                        placeholder="Nom et Prénom"
                        icon={<Icon icon="heroicons-outline:user" className="text-indigo-400" />}
                      />
                      {/* SituationFamiliale */}
                      <Select
                        label={fieldsLabels.find(f => f.fieldName === "SituationFamiliale").label}
                        name="SituationFamiliale"
                        options={fieldsLabels.find(f => f.fieldName === "SituationFamiliale").options}
                        register={register}
                        error={errors["SituationFamiliale"]}
                        defaultValue=""
                        icon={<Icon icon="heroicons-outline:users" className="text-indigo-400" />}
                      />
                      {/* ChefFamille conditionnel */}
                      {watchedSituationFamiliale !== "" && watchedSituationFamiliale !== "célibataire" && (
                        <Select
                          label={fieldsLabels.find(f => f.fieldName === "ChefFamille").label}
                          name="ChefFamille"
                          options={fieldsLabels.find(f => f.fieldName === "ChefFamille").options}
                          register={register}
                          error={errors["ChefFamille"]}
                          defaultValue=""
                          icon={<Icon icon="heroicons-outline:home" className="text-indigo-400" />}
                        />
                      )}
                      {/* NbrEnfants conditionnel */}
                      {watchedSituationFamiliale !== "" && watchedSituationFamiliale !== "célibataire" && watchedChefFamille === "1" && (
                        <Textinput
                          label={fieldsLabels.find(f => f.fieldName === "NbrEnfants").label}
                          name="NbrEnfants"
                          type="number"
                          error={errors["NbrEnfants"]}
                          register={register}
                          placeholder="Nombre d'enfants"
                          icon={<Icon icon="heroicons-outline:user-group" className="text-indigo-400" />}
                        />
                      )}
                      {/* Le reste des champs, sauf ceux déjà affichés et Formation */}
                      {fieldsLabels.filter(f => !["Matricule", "FullName", "SituationFamiliale", "ChefFamille", "NbrEnfants", "Formation"].includes(f.fieldName)).map((field, index) => {
                      const fieldError = field.fieldName;
                        let options = field.options;
                        if (Array.isArray(options) && options.length > 0 && typeof options[0] === "string") {
                          options = options.map(opt => ({ value: opt, label: opt }));
                        }
                        // Choix d'icône selon le champ
                        let fieldIcon = null;
                        if (field.fieldName.toLowerCase().includes("email")) fieldIcon = <Icon icon="heroicons-outline:mail" className="text-indigo-400" />;
                        else if (field.fieldName.toLowerCase().includes("tel")) fieldIcon = <Icon icon="heroicons-outline:phone" className="text-indigo-400" />;
                        else if (field.fieldName.toLowerCase().includes("adresse")) fieldIcon = <Icon icon="heroicons-outline:location-marker" className="text-indigo-400" />;
                        else if (field.fieldName.toLowerCase().includes("cin")) fieldIcon = <Icon icon="heroicons-outline:identification" className="text-indigo-400" />;
                        else if (field.fieldName.toLowerCase().includes("date")) fieldIcon = <Icon icon="heroicons-outline:calendar" className="text-indigo-400" />;
                        else if (field.fieldName.toLowerCase().includes("poste")) fieldIcon = <Icon icon="heroicons-outline:briefcase" className="text-indigo-400" />;
                        else if (field.fieldName.toLowerCase().includes("departement")) fieldIcon = <Icon icon="heroicons-outline:office-building" className="text-indigo-400" />;
                        else if (field.fieldName.toLowerCase().includes("titre")) fieldIcon = <Icon icon="heroicons-outline:academic-cap" className="text-indigo-400" />;
                        else if (field.fieldName.toLowerCase().includes("assurance")) fieldIcon = <Icon icon="heroicons-outline:shield-check" className="text-indigo-400" />;
                        else if (field.fieldName.toLowerCase().includes("cnss")) fieldIcon = <Icon icon="heroicons-outline:badge-check" className="text-indigo-400" />;
                        else if (field.fieldName.toLowerCase().includes("solde")) fieldIcon = <Icon icon="heroicons-outline:currency-dollar" className="text-indigo-400" />;
                        else if (field.fieldName.toLowerCase().includes("specialite")) fieldIcon = <Icon icon="heroicons-outline:star" className="text-indigo-400" />;
                        else if (field.type === "number") fieldIcon = <Icon icon="heroicons-outline:hashtag" className="text-indigo-400" />;
                        // Render
                        if (field.type === "select") {
                      return (
                            <Select
                              key={field.fieldName}
                              label={field.label}
                              name={field.fieldName}
                              options={options}
                              register={register}
                              error={errors[fieldError]}
                              icon={fieldIcon}
                            />
                          );
                        }
                        return (
                            <Textinput
                            key={field.fieldName}
                              type={field.type}
                              label={field.label}
                              name={field.fieldName}
                              error={errors[fieldError]}
                              register={register}
                            placeholder={field.label}
                            icon={fieldIcon}
                            />
                      );
                    })}
                  </div>
                </div>
              )}
              {stepNumber === 1 && (
                <div>
                    <div className="grid md:grid-cols-2 grid-cols-1 gap-7 pt-4">
                    {infoBancairesFields.map((field, index) => {
                      const fieldError = field.fieldName;
                        let fieldIcon = null;
                        if (field.fieldName.toLowerCase().includes("banque")) fieldIcon = <Icon icon="heroicons-outline:banknotes" className="text-indigo-400" />;
                        else if (field.fieldName.toLowerCase().includes("rib")) fieldIcon = <Icon icon="heroicons-outline:document-text" className="text-indigo-400" />;
                        else if (field.type === "number") fieldIcon = <Icon icon="heroicons-outline:hashtag" className="text-indigo-400" />;
                      return (
                          <Textinput
                            key={index}
                            type={field.type}
                            label={field.label}
                            name={field.fieldName}
                            error={errors[fieldError]}
                            register={register}
                            placeholder={field.label}
                            icon={fieldIcon}
                          />
                      );
                    })}
                  </div>
                </div>
              )}
              {stepNumber === 2 && (
                <div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-7 pt-4">
                    {contractFieldsFiltered.map((field, index) => {
                      const fieldError = field.fieldName;
                        let fieldIcon = null;
                        if (field.fieldName.toLowerCase().includes("salaire")) fieldIcon = <Icon icon="heroicons-outline:currency-dollar" className="text-indigo-400" />;
                        else if (field.fieldName.toLowerCase().includes("date")) fieldIcon = <Icon icon="heroicons-outline:calendar" className="text-indigo-400" />;
                        else if (field.fieldName.toLowerCase().includes("type")) fieldIcon = <Icon icon="heroicons-outline:document" className="text-indigo-400" />;
                        else if (field.type === "number") fieldIcon = <Icon icon="heroicons-outline:hashtag" className="text-indigo-400" />;
                        if (field.type === "select") {
                      return (
                            <Select
                              key={index}
                              label={field.label}
                              name={field.fieldName}
                              options={field.options}
                              register={register}
                              error={errors[fieldError]}
                              icon={fieldIcon}
                              onChange={field.fieldName === "TypeContrat" ? (e) => handleContractTypeChange(e.target.value) : undefined}
                            />
                          );
                        }
                        return (
                            <Textinput
                            key={index}
                              type={field.type}
                              label={field.label}
                              name={field.fieldName}
                              error={errors[fieldError]}
                              register={register}
                            placeholder={field.label}
                            icon={fieldIcon}
                            />
                      );
                    })}
                  </div>
                </div>
              )}
              <div
                className={`${
                    stepNumber > 0 ? "flex justify-between" : "flex justify-end"
                  } mt-12`}
              >
                {stepNumber !== 0 && (
                  <Button
                      text="Précédent"
                      className="btn-dark px-8 py-2 rounded-lg shadow-md hover:bg-slate-800 transition"
                    onClick={handlePrev}
                      icon={<Icon icon="heroicons-outline:arrow-left" className="mr-2" />}
                  />
                )}
                <Button
                    text={stepNumber !== steps.length - 1 ? "Suivant" : "Confirmer"}
                    className="btn-primary px-8 py-2 rounded-lg shadow-md hover:bg-indigo-700 transition flex items-center gap-2"
                  type="submit"
                    icon={stepNumber !== steps.length - 1 ? <Icon icon="heroicons-outline:arrow-right" /> : <Icon icon="heroicons-outline:check-circle" />}
                />
              </div>
            </form>
          </div>
        </div>
      </Card>
      </div>
    </div>
  );
};

export default HorizontalForm;