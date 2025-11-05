import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Modal from "@/components/ui/Modal";
import Textinput from "@/components/ui/Textinput";
import Tooltip from "@/components/ui/Tooltip";
import {
  useGetUserInfoByMatriculeMutation,
  useUpdateUserInfoByMatriculeMutation,
} from "@/store/api/usersInfoApi/userInfoApiSlice";
import { useGetBankInfoByMatriculeMutation } from "@/store/api/infoBankApi/bankInfoApiSlice";

import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import Select from "@/components/ui/Select";

import {
  chefOptions,
  departementOptions,
  niveauOptions,
  planificationOptions,
  posteOptions,
  situationFamilialeOptions,
  genreOptions,
  activiteOptions,
  statusOptions,
  titreOptions,
} from "@/constant/data";

const UpdateNewUserInfo = ({ onUpdateSuccess, matricule }) => {
  const [activeModal, setActiveModal] = useState(false);
  const [updatedData, setUpdatedData] = useState({});
  const [imageFile, setImageFile] = useState(null);

  const [dataFetched, setDataFetched] = useState(false);

  const [getBankInfoByMatricule] = useGetBankInfoByMatriculeMutation();

  const [updateUserInfoByMatricule] = useUpdateUserInfoByMatriculeMutation();

  const [
    getUserInfoByMatricule,
    { data: userInfoByMatricule, isError, isLoading, isSuccess },
  ] = useGetUserInfoByMatriculeMutation();

  const openModal = () => {
    setActiveModal(true);
    if (!dataFetched) {
      getUserInfoByMatricule(matricule);
      getBankInfoByMatricule(matricule);
      setDataFetched(true);
    }
  };

  const closeModal = () => {
    setActiveModal(false);
  };

  const handleImageChange = (event) => {
    setImageFile(event.target.files[0]);
  };

  const handleSave = async () => {
    try {
      const formData = new FormData();

      const originalData = userInfoByMatricule[0];

      Object.entries(updatedData).forEach(([key, value]) => {
        formData.append(key, value);
      });

      if (imageFile) {
        formData.append("ImageProfil", imageFile);
      } else {
        if (originalData.ImageProfil !== "") {
          formData.append("ImageProfil", originalData.ImageProfil);
        }
      }

      await updateUserInfoByMatricule({
        matricule,
        data: formData,
      });

      toast.success("Mise à jour réussie");
      closeModal();
      onUpdateSuccess();
    } catch (error) {
      console.error("Error updating user info:", error);
    }
  };

  const handleInputChange = (key, value) => {
    setUpdatedData((prevData) => ({
      ...prevData,
      [key]: value,
    }));
  };

  // useEffect(() => {
  //   getUserInfoByMatricule(matricule);
  //   getBankInfoByMatricule(matricule);
  // }, [matricule]);

  useEffect(() => {
    if (userInfoByMatricule && userInfoByMatricule.length > 0) {
      const initialData = userInfoByMatricule[0];
      setUpdatedData(initialData);
    }
  }, [userInfoByMatricule]);

  return (
    <>
      <Tooltip content="Modifier" placement="top" arrow animation="shift-away">
        <button className="action-btn" type="button" onClick={openModal}>
          <Icon icon="heroicons:pencil-square" />
        </button>
      </Tooltip>

      <Modal
        className="max-w-6xl"
        title="Mettre à jour les informations"
        labelClass="btn-outline-dark"
        activeModal={activeModal}
        scrollContent
        onClose={closeModal}
        footerContent={
          <Button
            text="Enregistrer"
            className="btn-dark bg-custom-primary"
            onClick={handleSave}
          />
        }
      >
        <div className="text-base text-slate-600 dark:text-slate-300 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {userInfoByMatricule &&
            Object.entries(userInfoByMatricule[0]).map(([key, value, type]) => (
              <div className="mt-4" key={key}>
                {key === "SituationFamiliale" && (
                  <Select
                    label="Situation Familiale"
                    options={situationFamilialeOptions}
                    onChange={(e) => handleInputChange(key, e.target.value)}
                    value={updatedData[key]}
                  />
                )}
                {key === "Genre" && (
                  <Select
                    label="Genre"
                    options={genreOptions}
                    onChange={(e) => handleInputChange(key, e.target.value)}
                    value={updatedData[key]}
                  />
                )}
                {key === "NiveauEtude" && (
                  <Select
                    label="Niveau d'Etude"
                    options={niveauOptions}
                    onChange={(e) => handleInputChange(key, e.target.value)}
                    value={updatedData[key]}
                  />
                )}
                {key === "ChefFamille" && (
                  <Select
                    label="Chef Famille"
                    options={chefOptions}
                    onChange={(e) => handleInputChange(key, e.target.value)}
                    value={updatedData[key]}
                  />
                )}
                {key === "Titre" && (
                  <Select
                    label="TITRE"
                    options={titreOptions}
                    onChange={(e) => handleInputChange(key, e.target.value)}
                    value={updatedData[key]}
                  />
                )}
                {key === "Poste" && (
                  <Select
                    label="POSTE"
                    options={posteOptions}
                    onChange={(e) => handleInputChange(key, e.target.value)}
                    value={updatedData[key]}
                  />
                )}
                {key === "Departement" && (
                  <Select
                    label="Département"
                    options={departementOptions}
                    onChange={(e) => handleInputChange(key, e.target.value)}
                    value={updatedData[key]}
                  />
                )}
                {key === "Planification" && (
                  <Select
                    label="Planification"
                    options={planificationOptions}
                    onChange={(e) => handleInputChange(key, e.target.value)}
                    value={updatedData[key]}
                  />
                )}
                {key === "Activite" && (
                  <Select
                    label="Activité"
                    options={activiteOptions}
                    onChange={(e) => handleInputChange(key, e.target.value)}
                    value={updatedData[key]}
                  />
                )}
                {key === "Status" && (
                  <Select
                    label="Status"
                    options={statusOptions}
                    onChange={(e) => handleInputChange(key, e.target.value)}
                    value={updatedData[key]}
                  />
                )}
                {key === "DateDepart" && (
                  <Textinput
                    type="text"
                    label={key}
                    defaultValue={value}
                    onChange={(e) => handleInputChange(key, e.target.value)}
                    placeholder="0000-00-00"
                  />
                )}
                {/* {key === "ImageProfil" && (
                  <Fileinput
                    name="ImageProfil"
                    label="Image Profile"
                    className="mt-[1.7rem]"
                    placeholder="Importer Image"
                    selectedFile={imageFile}
                    onChange={handleImageChange}
                  />
                )} */}
                {key !== "SituationFamiliale" &&
                  key !== "Genre" &&
                  key !== "NiveauEtude" &&
                  key !== "ChefFamille" &&
                  key !== "Titre" &&
                  key !== "Poste" &&
                  key !== "Departement" &&
                  key !== "Planification" &&
                  key !== "TypeContrat" &&
                  key !== "Salaire" &&
                  key !== "DateDeb" &&
                  key !== "DateFin" &&
                  key !== "contratPDF" &&
                  key !== "ImageProfil" &&
                  key !== "Responsable" &&
                  key !== "Manager" &&
                  key !== "Teamleader" &&
                  key !== "ResponsableFullName" &&
                  key !== "TeamleaderFullName" &&
                  key !== "ManagerFullName" &&
                  key !== "Anciennete" &&
                  key !== "Banque" &&
                  key !== "Rib" &&
                  key !== "Activite" &&
                  key !== "Status" &&
                  key !== "dpteamleader" &&
                  key !== "dpmanager" &&
                  key !== "dpresponsable" &&
                  key !== "DateEmbauche_Anciennete" &&
                  key !== "dpteamleader_Anciennete" &&
                  key !== "dpmanager_Anciennete" &&
                  key !== "dpresponsable_Anciennete" &&
                  key !== "totalperiode" &&
                  key !== "DateDepart" &&
                  key !== "EtatDePresance" &&
                  key !== "StatusContrat" &&
                  key !== "StatusContrat1" &&
                  key !== "StatusContrat2" &&
                  key !== "TypeContrat1" &&
                  key !== "TypeContrat2" &&
                  key !== "Salaire1" &&
                  key !== "Salaire2" &&
                  key !== "DateDeb1" &&
                  key !== "DateDeb2" &&
                  key !== "DateFin1" &&
                  key !== "DateFin2" && (
                    <Textinput
                      type="text"
                      label={key}
                      defaultValue={value}
                      onChange={(e) => handleInputChange(key, e.target.value)}
                      placeholder="Information manquante"
                    />
                  )}
              </div>
            ))}
        </div>
      </Modal>
    </>
  );
};

export default UpdateNewUserInfo;
