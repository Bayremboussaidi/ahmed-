import React, { useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Modal from "@/components/ui/Modal";
import Textinput from "@/components/ui/Textinput";
import Tooltip from "@/components/ui/Tooltip";
import {
  useGetContratInfoByMatriculeMutation,
  useUpdateContratInfoByMatriculeMutation,
} from "@/store/api/contratApi/contratInfoApiSlice";
import { toast } from "react-toastify";
import Select from "@/components/ui/Select";
import Flatpickr from "react-flatpickr";

const UpdateContrat = ({ matricule, onUpdateSuccess }) => {
  const [activeModal, setActiveModal] = useState(false);
  const [updatedData, setUpdatedData] = useState({});
  const [originalData, setOriginalData] = useState({});

  const [pickerDateDeb, setPickerDateDeb] = useState(new Date());
  const [pickerDateFin, setPickerDateFin] = useState(new Date());

  const [
    getContrat,
    { data: contratInfoByMatricule, isError, isLoading, isSuccess },
  ] = useGetContratInfoByMatriculeMutation();

  const [updateContrat] = useUpdateContratInfoByMatriculeMutation();

  const openModal = () => {
    setActiveModal(true);
  };

  const closeModal = () => {
    setUpdatedData(originalData);
    setActiveModal(false);
  };

  useEffect(() => {
    getContrat(matricule);
  }, [matricule]);

  useEffect(() => {
    if (contratInfoByMatricule && contratInfoByMatricule.length > 0) {
      const initialData = contratInfoByMatricule[0];
      setOriginalData(initialData);
      setUpdatedData(initialData);

      setPickerDateDeb(new Date(initialData.DateDeb));
      setPickerDateFin(new Date(initialData.DateFin));
    }
  }, [contratInfoByMatricule]);

  const handleAcceptClick = async () => {
    await updateContrat({ matricule, data: updatedData });
    toast.success("Mise à jour réussie");
    closeModal();
    onUpdateSuccess();
  };

  const handleInputChange = (field, value) => {
    if (field === "DateDeb" || field === "DateFin") {
      const dateValue = new Date(value);
      const offset = dateValue.getTimezoneOffset();
      dateValue.setMinutes(dateValue.getMinutes() - offset);
      const formattedDate = dateValue.toISOString().split("T")[0];
      setUpdatedData((prevData) => ({
        ...prevData,
        [field]: formattedDate,
      }));
    } else {
      setUpdatedData((prevData) => ({
        ...prevData,
        [field]: value,
      }));
    }
  };

  const optionsStatus = [
    { value: "CIVP", label: "CIVP" },
    { value: "CIVP 2", label: "CIVP 2" },
    { value: "CDI", label: "CDI" },
    { value: "CDD", label: "CDD" },
    { value: "Non Déclaré", label: "Non Déclaré" },
  ];

  // Function to determine the status class name
  const getStatusClassName = (status) => {
    switch (status) {
      case "TERMINER":
        return "text-green-500"; // Green color class
      case "ACTUEL":
        return "text-blue-500"; // Blue color class
      case "VIDE":
        return "text-gray-500"; // Gray color class
      default:
        return ""; // Default class if none matches
    }
  };

  return (
    <>
      <Tooltip content="Modifier" placement="top" arrow animation="shift-away">
        <button className="action-btn" type="button" onClick={openModal}>
          <Icon icon="heroicons:pencil-square" />
        </button>
      </Tooltip>

      <Modal
        title="Mettre à jour Informations Contrat"
        labelClass="btn-outline-dark"
        activeModal={activeModal}
        onClose={closeModal}
        footerContent={
          <Button
            text="Enregistrer"
            className="btn-dark"
            onClick={handleAcceptClick}
          />
        }
      >
        <div className="text-base text-slate-600 dark:text-slate-300">
          {contratInfoByMatricule &&
            contratInfoByMatricule.map((contratField) => (
              <React.Fragment key={contratField.Matricule}>
                <Textinput
                  label="Matricule"
                  type="text"
                  defaultValue={originalData.Matricule}
                  disabled
                />
                <Textinput
                  label="Nom et Prènom"
                  type="text"
                  defaultValue={originalData.FullName}
                  disabled
                />

                <Select
                  label="Type de Contrat"
                  options={optionsStatus}
                  onChange={(e) =>
                    handleInputChange("TypeContrat", e.target.value)
                  }
                  value={updatedData.TypeContrat}
                />

                <Textinput
                  label="Salaire"
                  type="text"
                  defaultValue={originalData.Salaire}
                  onChange={(e) => handleInputChange("Salaire", e.target.value)}
                />

                <div>
                  <label htmlFor="dateDeb-picker" className="form-label">
                    DateDeb
                  </label>
                  <Flatpickr
                    className="form-control py-2"
                    value={pickerDateDeb}
                    onChange={(date) => {
                      setPickerDateDeb(date);
                      handleInputChange("DateDeb", date[0].toISOString());
                    }}
                    id="dateDeb-picker"
                  />
                </div>

                <div>
                  <label htmlFor="dateFin-picker" className="form-label">
                    DateFin
                  </label>
                  <Flatpickr
                    className="form-control py-2"
                    value={pickerDateFin}
                    onChange={(date) => {
                      setPickerDateFin(date);
                      handleInputChange("DateFin", date[0].toISOString());
                    }}
                    id="dateFin-picker"
                  />
                </div>
                

                {/* StatusContrat */}
                <div>
                  <label className="form-label">Statut du Contrat</label>
                  <span className={`status-label ${getStatusClassName(originalData.StatusContrat)}`}>
                    {originalData.StatusContrat}
                  </span>
                </div>

                {/* Additional Contract Fields */}
                <Select
                  label="Type de Contrat 1"
                  options={optionsStatus}
                  onChange={(e) =>
                    handleInputChange("TypeContrat1", e.target.value)
                  }
                  value={updatedData.TypeContrat1}
                />
                <Textinput
                  label="Salaire 1"
                  type="text"
                  defaultValue={originalData.Salaire1}
                  onChange={(e) => handleInputChange("Salaire1", e.target.value)}
                />
                <div>
                  <label htmlFor="dateDeb1-picker" className="form-label">
                    DateDeb1
                  </label>
                  <Flatpickr
                    className="form-control py-2"
                    value={updatedData.DateDeb1 ? new Date(updatedData.DateDeb1) : null}
                    onChange={(date) => {
                      handleInputChange("DateDeb1", date[0].toISOString());
                    }}
                    id="dateDeb1-picker"
                  />
                </div>
                <div>
                  <label htmlFor="dateFin1-picker" className="form-label">
                    DateFin1
                  </label>
                  <Flatpickr
                    className="form-control py-2"
                    value={updatedData.DateFin1 ? new Date(updatedData.DateFin1) : null}
                    onChange={(date) => {
                      handleInputChange("DateFin1", date[0].toISOString());
                    }}
                    id="dateFin1-picker"
                  />
                </div>
 {/* StatusContrat1 */}
 <div>
                  <label className="form-label">Statut du Contrat 1</label>
                  <span className={`status-label ${getStatusClassName(originalData.StatusContrat1)}`}>
                    {originalData.StatusContrat1}
                  </span>
                </div>
                <Select
                  label="Type de Contrat 2"
                  options={optionsStatus}
                  onChange={(e) =>
                    handleInputChange("TypeContrat2", e.target.value)
                  }
                  value={updatedData.TypeContrat2}
                />
                <Textinput
                  label="Salaire 2"
                  type="text"
                  defaultValue={originalData.Salaire2}
                  onChange={(e) => handleInputChange("Salaire2", e.target.value)}
                />
                <div>
                  <label htmlFor="dateDeb2-picker" className="form-label">
                    DateDeb2
                  </label>
                  <Flatpickr
                    className="form-control py-2"
                    value={updatedData.DateDeb2 ? new Date(updatedData.DateDeb2) : null}
                    onChange={(date) => {
                      handleInputChange("DateDeb2", date[0].toISOString());
                    }}
                    id="dateDeb2-picker"
                  />
                </div>
                <div>
                  <label htmlFor="dateFin2-picker" className="form-label">
                    DateFin2
                  </label>
                  <Flatpickr
                    className="form-control py-2"
                    value={updatedData.DateFin2 ? new Date(updatedData.DateFin2) : null}
                    onChange={(date) => {
                      handleInputChange("DateFin2", date[0].toISOString());
                    }}
                    id="dateFin2-picker"
                  />
                </div>

               

                {/* StatusContrat2 */}
                <div>
                  <label className="form-label">Statut du Contrat 2</label>
                  <span className={`status-label ${getStatusClassName(originalData.StatusContrat2)}`}>
                    {originalData.StatusContrat2}
                  </span>
                </div>
              </React.Fragment>
            ))}

          {/* Your existing code ... */}
        </div>
      </Modal>
    </>
  );
};

export default UpdateContrat;
