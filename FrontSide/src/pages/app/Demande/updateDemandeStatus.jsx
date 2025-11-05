import React, { useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Modal from "@/components/ui/Modal";
import Textinput from "@/components/ui/Textinput";
import Tooltip from "@/components/ui/Tooltip";
import {
  useGetDemandeInfoByIdMutation,
  useUpdateDemandeByIdMutation,
} from "@/store/api/demandeApi/demandeInfoApiSlice";
import { toast } from "react-toastify";
import Select from "@/components/ui/Select";
// import Flatpickr from "react-flatpickr";

const UpdateDemandeStatus = ({ idDem, onUpdateSuccess }) => {
  const [activeModal, setActiveModal] = useState(false);
  const [updatedData, setUpdatedData] = useState({});
  const [originalData, setOriginalData] = useState({});
  // const [picker, setPicker] = useState(new Date());

  const [
    getDemandeById,
    { data: demandeInfoById, isError, isLoading, isSuccess },
  ] = useGetDemandeInfoByIdMutation();

  const [updateDemandeStatus] = useUpdateDemandeByIdMutation();

  const openModal = () => {
    setActiveModal(true);
  };

  const closeModal = () => {
    setActiveModal(false);
  };

  useEffect(() => {
    if (demandeInfoById && demandeInfoById.length > 0) {
      const initialData = demandeInfoById[0];
      setOriginalData(initialData);
      setUpdatedData(initialData);
      // setPicker(new Date(initialData.DateRecRib));
    }
  }, [demandeInfoById]);

  useEffect(() => {
    getDemandeById(idDem);
  }, []);

  const handleAcceptClick = () => {
    updateDemandeStatus({ idDem, data: updatedData });
    toast.success("Mise à jour réussie");
    closeModal();
    onUpdateSuccess();
  };

  const handleInputChange = (field, value) => {
    setUpdatedData((prevData) => ({
      ...prevData,
      [field]: value,
    }));
  };

  const optionsStatus = [
    {
      value: "EnCours",
      label: "EnCours",
    },
    {
      value: "Confirmer",
      label: "Confirmer",
    },
    {
      value: "Annuler",
      label: "Annuler",
    },
  ];

  return (
    <>
      <Tooltip content="Modifier" placement="top" arrow animation="shift-away">
        <button className="action-btn" type="button" onClick={openModal}>
          <Icon icon="heroicons:pencil-square" />
        </button>
      </Tooltip>

      <Modal
        title="Mettre à jour Status Demande"
        labelClass="btn-outline-dark"
        activeModal={activeModal}
        onClose={closeModal}
        footerContent={
          <Button
            text="Enregistrer"
            className="btn-dark "
            onClick={handleAcceptClick}
          />
        }
      >
        <div className="text-base text-slate-600 dark:text-slate-300">
          {demandeInfoById &&
            demandeInfoById.map((demandeField) => (
              <React.Fragment
                key={`${demandeField.Matricule}-${demandeField.FullName}-${demandeField.TypeDemande}-${demandeField.StatusDemande}`}
              >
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

                <Textinput
                  label="Type Demande"
                  type="text"
                  defaultValue={originalData.TypeDemande}
                  disabled
                />

                <Select
                  label="Status Demande"
                  options={optionsStatus}
                  onChange={(e) =>
                    handleInputChange("StatusDemande", e.target.value)
                  }
                  value={updatedData.StatusDemande}
                />
              </React.Fragment>
            ))}
        </div>
      </Modal>
    </>
  );
};

export default UpdateDemandeStatus;
