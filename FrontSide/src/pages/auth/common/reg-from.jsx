import React, { useState } from "react";
import { toast } from "react-toastify";
import Textinput from "@/components/ui/Textinput";
import Button from "@/components/ui/Button";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useRegisterUserMutation } from "@/store/api/auth/authApiSlice";
import Select from "react-select";
import { roles } from "@/pages/consts";
import Icon from "@/components/ui/Icon";

const getCharacterValidationError = (str) => {
  return `Votre mot de passe doit avoir au moins 1 caractère ${str}`;
};

const schema = yup
  .object({
    matricule: yup
      .string()
      .required("Le nom est obligatoire")
      .matches(/[A-Z]/, getCharacterValidationError("majuscule"))
      .matches(/[0-9]/, getCharacterValidationError("chiffre")),
    role: yup.string().required("Le rôle est obligatoire"),
    password: yup
      .string()
      .min(6, "Le mot de passe doit comporter au moins 6 caractères")
      .max(20, "Le mot de passe ne doit pas dépasser 20 caractères")
      .matches(/[A-Z]/, getCharacterValidationError("majuscule"))
      .matches(/[0-9]/, getCharacterValidationError("chiffre"))
      .required("Veuillez entrer le mot de passe"),
  })
  .required();

const RegForm = () => {
  const {
    register,
    control,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm({
    resolver: yupResolver(schema),
    mode: "all",
  });

  const [selectedValue, setSelectedValue] = useState();
  const [eye, seteye] = useState(true);

  const [registerUser, { isLoading }] = useRegisterUserMutation();

  const styles = {
    option: (provided, state) => ({
      ...provided,
      fontSize: "14px",
    }),
  };
  const navigate = useNavigate();
  const onSubmit = async (data) => {
    try {
      const response = await registerUser(data);
      if (response.error) {
        throw new Error(response.error.message);
      }
      reset();
      navigate("/");
      toast.success("Votre insription a été bien effectuée");
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Matricule déja utilisé !";
      if (errorMessage === "Matricule déja utilisé !.") {
        toast.error(errorMessage);
      } else {
        toast.warning(errorMessage);
      }
    }
  };

  const onEyeClick = () => {
    seteye(!eye);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 ">
      <Textinput
        name="matricule"
        label="matricule"
        type="text"
        placeholder="Enter your Matricule"
        register={register}
        error={errors.matricule}
        className="h-[48px]"
      />

      <div>
        <label htmlFor="hh2" className="mb-2 block">
          Votre Role
        </label>
        <Controller
          name="role"
          control={control}
          register={register}
          render={({ field }) => (
            <Select
              {...field}
              className="react-select"
              placeholder="Choisir votre role"
              onBlur={() => {
                field.onBlur();
              }}
              onChange={(selectedOption) => {
                setSelectedValue(selectedOption);
                field.onChange(selectedOption.value);
              }}
              value={selectedValue}
              styles={styles}
              options={roles}
              isClearable
              id="hh2"
            />
          )}
        />
        {errors.role && (
          <p className=" mt-2  text-danger-500 block text-sm">
            {errors.role.message}
          </p>
        )}
      </div>

      <div className="relative">
        <span onClick={onEyeClick}>
          <Icon
            icon={`${eye ? "heroicons:eye" : "mdi:eye-off"}`}
            className="absolute right-8 z-[1] top-12 cursor-pointer"
          />
        </span>
        <Textinput
          name="password"
          label="password"
          defaultValue="GLOB028"
          type={eye ? "password" : "text"}
          register={register}
          error={errors.password}
          className="h-[48px]"
        />
      </div>

      <Button
        type="submit"
        text="Create an account"
        className="btn btn-dark bg-custom-primary block w-full text-center"
        isLoading={isLoading}
      />
    </form>
  );
};

export default RegForm;
