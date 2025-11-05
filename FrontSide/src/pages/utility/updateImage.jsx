import React, { useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Modal from "@/components/ui/Modal";
import Tooltip from "@/components/ui/Tooltip";
import { useUpdateImageProfilByMatriculeMutation } from "@/store/api/usersInfoApi/userInfoApiSlice";
import { toast } from "react-toastify";
import Card from "@/components/ui/Card";
import Fileinput from "@/components/ui/Fileinput";

const UpdateImage = ({ matricule, onUpdateSuccess }) => {
  const [activeModal, setActiveModal] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  const [updateImage] = useUpdateImageProfilByMatriculeMutation();

  const openModal = () => {
    setActiveModal(true);
  };

  const closeModal = () => {
    setActiveModal(false);
  };

  const handleAcceptClick = async () => {
    if (!selectedFile) {
      toast.error("Veuillez sélectionner une image.");
      return;
    }

    const formData = new FormData();
    formData.append("ImageProfil", selectedFile);
    const matriculeData = matricule?.matricule;
    try {
      await updateImage({ matricule: matriculeData, data: formData });
      toast.success("Image de profile mise à jour avec succès.");
      closeModal();
      onUpdateSuccess();
      setSelectedFile(null);
    } catch (error) {
      console.error("Error updating image:", error);
    }
  };

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  return (
    <>
      <Tooltip content="Modifier" placement="top" arrow animation="shift-away">
        <button className="action-btn" type="button" onClick={openModal}>
          <Icon icon="heroicons:pencil-square" />
        </button>
      </Tooltip>

      <Modal
        title="Mettre à jour Image Profile"
        labelClass="btn-outline-dark"
        activeModal={activeModal}
        onClose={closeModal}
        footerContent={
          <Button
            text="Enregistrer"
            className="bg-primary-500 hover:bg-primary-600 text-white font-bold px-6 py-2 rounded-lg shadow transition-all text-lg"
            onClick={handleAcceptClick}
          />
        }
      >
        <div className="text-base text-slate-600 dark:text-slate-300">
          <Card title="Image Profile">
            <Fileinput
              placeholder="Choisir une image..."
              label="Importer Image"
              name="basic"
              selectedFile={selectedFile}
              onChange={handleFileChange}
              preview
            />
          </Card>
        </div>
      </Modal>
    </>
  );
};

export default UpdateImage;
