import React, { useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Modal from "@/components/ui/Modal";
import Textinput from "@/components/ui/Textinput";
import Tooltip from "@/components/ui/Tooltip";
import {
  useGetBankInfoByMatriculeMutation,
  useUpdateBankInfoByMatriculeMutation,
} from "@/store/api/infoBankApi/bankInfoApiSlice";
import { toast } from "react-toastify";
import Select from "@/components/ui/Select";
import Flatpickr from "react-flatpickr";

const UpdateBank = ({ matricule, onUpdateSuccess }) => {
  const [activeModal, setActiveModal] = useState(false);
  const [updatedData, setUpdatedData] = useState({});
  const [originalData, setOriginalData] = useState({});
  const [picker, setPicker] = useState(new Date());

  const [
    getBankrById,
    { data: bankInfoByMatricule, isError, isLoading, isSuccess },
  ] = useGetBankInfoByMatriculeMutation();

  const [updateBank] = useUpdateBankInfoByMatriculeMutation();

  const openModal = () => {
    setActiveModal(true);
  };

  const closeModal = () => {
    setActiveModal(false);
  };

  useEffect(() => {
    getBankrById(matricule);
  }, []);

  useEffect(() => {
    if (bankInfoByMatricule && bankInfoByMatricule.length > 0) {
      const initialData = bankInfoByMatricule[0];
      setOriginalData(initialData);
      setUpdatedData(initialData);
      setPicker(new Date(initialData.DateRecRib));
    }
  }, [bankInfoByMatricule]);

  const handleAcceptClick = () => {
    updateBank({ matricule, data: updatedData });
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
      value: "0",
      label: "NON",
    },
    {
      value: "1",
      label: "OUI",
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
        title="Mettre à jour Informations Bancaires"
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
          {bankInfoByMatricule &&
            bankInfoByMatricule.map((bankField) => (
              <React.Fragment
                key={`${bankField.Matricule}-${bankField.FullName}-${bankField.Banque}-${bankField.Rib}-${bankField.DateRecRib}-${bankField.RibDansDossier}`}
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
                  label="Banque"
                  type="text"
                  defaultValue={originalData.Banque}
                  onChange={(e) => handleInputChange("Banque", e.target.value)}
                />
                <Textinput
                  label="Rib"
                  type="text"
                  defaultValue={originalData.Rib}
                  onChange={(e) => handleInputChange("Rib", e.target.value)}
                />

                <Select
                  label="Rib Dans Dossier"
                  options={optionsStatus}
                  onChange={(e) =>
                    handleInputChange("RibDansDossier", e.target.value)
                  }
                  value={updatedData.RibDansDossier}
                />
              </React.Fragment>
            ))}
        </div>
      </Modal>
    </>
  );
};

export default UpdateBank;
