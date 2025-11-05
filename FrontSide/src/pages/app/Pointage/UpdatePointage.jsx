import React, { useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Modal from "@/components/ui/Modal";
import Textinput from "@/components/ui/Textinput";
import Tooltip from "@/components/ui/Tooltip";
import {
  useGetPointageInfoByMatriculeMutation,
  useUpdatePointageInfoByMatriculeMutation,
} from "@/store/api/pointageApi/pointageInfoApiSlice";
import { toast } from "react-toastify";

const UpdatePointage = ({ matricule, datejour, onUpdateSuccess }) => {
  const [activeModal, setActiveModal] = useState(false);
  const [updatedData, setUpdatedData] = useState({});
  const [originalData, setOriginalData] = useState({});

  const [
    getPointage,
    { data: pointageInfoByMatricule, isError, isLoading, isSuccess },
  ] = useGetPointageInfoByMatriculeMutation();

  const [updatePointage] = useUpdatePointageInfoByMatriculeMutation();

  const openModal = () => {
    setActiveModal(true);
  };

  const closeModal = () => {
    setActiveModal(false);
  };

  useEffect(() => {
    getPointage({ matricule, datejour });
  }, []);

  useEffect(() => {
    if (pointageInfoByMatricule && pointageInfoByMatricule.length > 0) {
      const initialData = pointageInfoByMatricule[0];
      setOriginalData(initialData);
      setUpdatedData(initialData);
    }
  }, [pointageInfoByMatricule]);

  const handleAcceptClick = () => {
    updatePointage({
      matricule,
      data: updatedData,
      datejour,
    });
    toast.success("Mise à jour réussie");
    closeModal();
    onUpdateSuccess();
  };

  const handleInputChange = (key, value) => {
    setUpdatedData((prevData) => ({
      ...prevData,
      [key]: value,
    }));
  };

  return (
    <>
      <Tooltip content="Modifier" placement="top" arrow animation="shift-away">
        <button className="action-btn" type="button" onClick={openModal}>
          <Icon icon="heroicons:pencil-square" />
        </button>
      </Tooltip>

      <Modal
        title="Mettre à jour Informations du pointage"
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
          {pointageInfoByMatricule &&
            pointageInfoByMatricule.map((pointageField) => (
              <React.Fragment
                key={`${pointageField.Matricule}-${pointageField.FullName}-${pointageField.DateJour}-${pointageField.HeureDep}-${pointageField.Retard}-${pointageField.CauseRetard}`}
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
                  label="DateJour"
                  type="text"
                  defaultValue={originalData.DateJour}
                  onChange={(e) =>
                    handleInputChange("DateJour", e.target.value)
                  }
                  disabled
                />
                <Textinput
                  label="HeureDep"
                  type="text"
                  defaultValue={originalData.HeureDep}
                  onChange={(e) =>
                    handleInputChange("HeureDep", e.target.value)
                  }
                  disabled
                />

                <Textinput
                  label="Retard"
                  type="text"
                  defaultValue={originalData.Retard}
                  onChange={(e) => handleInputChange("Retard", e.target.value)}
                  disabled
                />

                <Textinput
                  label="CauseRetard"
                  type="text"
                  defaultValue={originalData.CauseRetard}
                  onChange={(e) =>
                    handleInputChange("CauseRetard", e.target.value)
                  }
                />
              </React.Fragment>
            ))}
        </div>
      </Modal>
    </>
  );
};

export default UpdatePointage;
