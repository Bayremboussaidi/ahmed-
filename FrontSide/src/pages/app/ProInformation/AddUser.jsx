import React, { useState } from "react";
import Modal from "@/components/ui/Modal";

import FormStep from "./components/HorizontalForm";
import { FaUserPlus } from "react-icons/fa";



const AddUser = ({ onAddSuccess }) => {
  const [activeModal, setActiveModal] = useState(false);

  const openModal = () => {
    setActiveModal(true);
  };
  const closeModal = () => {
    setActiveModal(false);
    onAddSuccess();
  };

  return (
    <>
     
<button
  className="btn btn-outline-primary d-flex justify-content-center align-items-center p-2"
  onClick={openModal}
  aria-label="Ajouter un collaborateur" // bon pour l’accessibilité
>
  <FaUserPlus size={20} />
</button>


      <Modal
        className=""
        title="Ajouter un collaborateur"
        labelClass="btn-outline-primary"
        activeModal={activeModal}
        scrollContentMaxHeight="85vh"
        label="Ajouter un collaborateur"
        onClose={closeModal}
      >
        <FormStep closeModal={closeModal} />
      </Modal>
    </>
  );
};

export default AddUser;
