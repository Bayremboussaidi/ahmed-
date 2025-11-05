import React, { useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Modal from "@/components/ui/Modal";
import Textinput from "@/components/ui/Textinput";
import Tooltip from "@/components/ui/Tooltip";
import {
  useGetGestionUsersInfoByMatriculeMutation,
  useUpdateGestionUsersInfoByMatriculeMutation,
} from "@/store/api/gestionUsersApi/gestionUsersInfoApiSlice";
import { toast } from "react-toastify";
import Select from "@/components/ui/Select";

const UpdateUser = ({ user, onUpdateSuccess }) => {
  const [activeModal, setActiveModal] = useState(false);
  const [updatedData, setUpdatedData] = useState({});
  const [originalData, setOriginalData] = useState({});
  const [eye, setEye] = useState(true);

  const [getUserById, { data: userInfoById, isError, isLoading, isSuccess }] =
    useGetGestionUsersInfoByMatriculeMutation();
  const [updateUser, { isLoading: isUpdating }] = useUpdateGestionUsersInfoByMatriculeMutation();

  const onEyeClick = () => setEye(!eye);

  const openModal = () => setActiveModal(true);
  const closeModal = () => setActiveModal(false);

  const handleAcceptClick = async () => {
    try {
      if (updatedData.Password === originalData.Password) {
        const { Password, ...dataWithoutPassword } = updatedData;
        await updateUser({ user, data: dataWithoutPassword }).unwrap();
      } else {
        await updateUser({ user, data: updatedData }).unwrap();
      }
      toast.success("Mise à jour réussie", { autoClose: 2000 });
      closeModal();
      onUpdateSuccess();
    } catch (error) {
      toast.error("Erreur lors de la mise à jour", { autoClose: 2000 });
    }
  };

  const handleInputChange = (field, value) => {
    setUpdatedData((prevData) => ({
      ...prevData,
      [field]: value,
    }));
  };

  const options = [
    { value: "ADMIN", label: "Administrateur" },
    { value: "SI", label: "Systèmes d'Information" },
    { value: "RH", label: "Ressources Humaines" },
    { value: "PF", label: "Planification" },
    { value: "INGENIEUR", label: "Ingénieur" },
  ];

  const optionsStatus = [
    { value: "0", label: "Inactif" },
    { value: "1", label: "Actif" },
  ];

  useEffect(() => {
    getUserById(user);
  }, [user, getUserById]);

  useEffect(() => {
    if (userInfoById && userInfoById.length > 0) {
      const initialData = userInfoById[0];
      setOriginalData(initialData);
      setUpdatedData(initialData);
    }
  }, [userInfoById]);

  return (
    <>
      <Tooltip content="Modifier Utilisateur" placement="top" arrow animation="shift-away">
        <button
          className="p-2 text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 transition-colors duration-200"
          type="button"
          onClick={openModal}
        >
          <Icon icon="heroicons:pencil-square" className="w-5 h-5" />
        </button>
      </Tooltip>

      <Modal
        title="Mettre à jour l'utilisateur"
        activeModal={activeModal}
        onClose={closeModal}
        className="max-w-lg"
        footerContent={
          <div className="flex justify-end space-x-3">
            <Button
              text="Annuler"
              className="btn-light bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600"
              onClick={closeModal}
            />
            <Button
              text={isUpdating ? "Enregistrement..." : "Enregistrer"}
              className="btn-primary bg-blue-600 hover:bg-blue-700 text-white"
              onClick={handleAcceptClick}
              disabled={isUpdating}
              icon={isUpdating ? "heroicons:refresh" : null}
              isLoading={isUpdating}
            />
          </div>
        }
      >
        <div className="space-y-6 text-gray-700 dark:text-gray-200">
          {isLoading && (
            <div className="flex justify-center items-center h-32">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500"></div>
            </div>
          )}

          {isError && (
            <div className="bg-red-100 text-red-700 p-4 rounded-lg text-center">
              Erreur lors du chargement des données.{" "}
              <button
                onClick={() => getUserById(user)}
                className="underline hover:text-red-900"
              >
                Réessayer
              </button>
            </div>
          )}

          {isSuccess && userInfoById && userInfoById.map((userField) => (
            <div
              key={`${userField.Matricule}-${userField.Password}-${userField.Role}-${userField.StatutAccount}`}
              className="space-y-4"
            >
              <Textinput
                label="Matricule"
                type="text"
                value={originalData.Matricule || ""}
                disabled
                className="bg-gray-100 dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-300"
              />

              <div className="relative">
                <Textinput
                  label="Mot de Passe"
                  type={eye ? "password" : "text"}
                  value={updatedData.Password || ""}
                  onChange={(e) => handleInputChange("Password", e.target.value)}
                  className="pr-10 border-gray-200 dark:border-gray-600 focus:ring-2 focus:ring-blue-500"
                  placeholder="Entrez un nouveau mot de passe"
                />
                <button
                  onClick={onEyeClick}
                  className="absolute right-3 top-10 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
                >
                  <Icon icon={eye ? "heroicons:eye" : "heroicons:eye-slash"} className="w-5 h-5" />
                </button>
              </div>

              <Select
                label="Rôle"
                options={options}
                onChange={(e) => handleInputChange("Role", e.target.value)}
                value={updatedData.Role || ""}
                className="border-gray-200 dark:border-gray-600 focus:ring-2 focus:ring-blue-500"
              />

              <Select
                label="Statut du compte"
                options={optionsStatus}
                onChange={(e) => handleInputChange("StatusAccount", e.target.value)}
                value={updatedData.StatusAccount || ""}
                className="border-gray-200 dark:border-gray-600 focus:ring-2 focus:ring-blue-500"
              />
            </div>
          ))}
        </div>
      </Modal>
    </>
  );
};

export default UpdateUser;