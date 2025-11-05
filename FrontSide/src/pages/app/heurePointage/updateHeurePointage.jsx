import React, { useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Modal from "@/components/ui/Modal";
import Textinput from "@/components/ui/Textinput";
import Tooltip from "@/components/ui/Tooltip";
import {
  useGetPointageHeureByMatriculeMutation,
  useUpdatePointageHeureByMatriculeMutation,
} from "@/store/api/pointageApi/pointageInfoApiSlice";
import { toast } from "react-toastify";

const UpdateHeurePointage = ({ matricule, datejour, onUpdateSuccess }) => {
  const [activeModal, setActiveModal] = useState(false);
  const [updatedData, setUpdatedData] = useState({});
  const [originalData, setOriginalData] = useState({});

  const [
    getHeurePointage,
    { data: pointageInfoByMatricule, isError, isLoading, isSuccess },
  ] = useGetPointageHeureByMatriculeMutation();

  const [updatePointage] = useUpdatePointageHeureByMatriculeMutation();

  const openModal = () => {
    setActiveModal(true);
  };

  const closeModal = () => {
    setActiveModal(false);
  };

  useEffect(() => {
    getHeurePointage({ matricule, datejour });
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
                key={`${pointageField.Matricule}-${pointageField.DateJour}-${pointageField.TimeIn}-${pointageField.PauseOut}-${pointageField.PauseIn}-${pointageField.TimeOut}-${pointageField.HeuresReelles}-${pointageField.Remarques}`}
              >
                <Textinput
                  label="Matricule"
                  type="text"
                  defaultValue={originalData.Matricule}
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
                  label="Time In"
                  type="text"
                  defaultValue={originalData.TimeIn}
                  onChange={(e) => handleInputChange("TimeIn", e.target.value)}
                  disabled
                />

                <Textinput
                  label="Pause Out"
                  type="text"
                  defaultValue={originalData.PauseOut}
                  onChange={(e) =>
                    handleInputChange("PauseOut", e.target.value)
                  }
                  disabled
                />

                <Textinput
                  label="Pause In"
                  type="text"
                  defaultValue={originalData.PauseIn}
                  onChange={(e) => handleInputChange("PauseIn", e.target.value)}
                  disabled
                />
                <Textinput
                  label="Pause In"
                  type="text"
                  defaultValue={originalData.PauseIn}
                  onChange={(e) => handleInputChange("PauseIn", e.target.value)}
                  disabled
                />
                <Textinput
                  label="Time Out"
                  type="text"
                  defaultValue={originalData.TimeOut}
                  onChange={(e) => handleInputChange("TimeOut", e.target.value)}
                  disabled
                />

                <Textinput
                  label="Remarques"
                  type="text"
                  defaultValue={originalData.Remarques}
                  onChange={(e) =>
                    handleInputChange("Remarques", e.target.value)
                  }
                />
              </React.Fragment>
            ))}
        </div>
      </Modal>
    </>
  );
};

export default UpdateHeurePointage;
