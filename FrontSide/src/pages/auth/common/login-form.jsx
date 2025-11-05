import React, { useState } from "react";
import Textinput from "@/components/ui/Textinput";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useNavigate } from "react-router-dom";
import Button from "@/components/ui/Button";
import { useDispatch } from "react-redux";
import { useLoginMutation } from "@/store/api/auth/authApiSlice";
import { setUser } from "@/store/api/auth/authSlice";
import { toast } from "react-toastify";
import Icon from "@/components/ui/Icon";

const schema = yup
  .object({
    Matricule: yup.string().required("Matricule requis"),
    Password: yup.string().required("Mot de passe requis"),
  })
  .required();
const LoginForm = () => {
  const [login, { isLoading }] = useLoginMutation();
  const dispatch = useDispatch();
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm({
    resolver: yupResolver(schema),
    mode: "all",
  });
  const navigate = useNavigate();
  const onSubmit = async (data) => {
    try {
      const response = await login(data);
      if (response.error) {
        throw new Error(response.error.data.message);
      }
      dispatch(setUser(data));
      localStorage.setItem("user", response.data.token);
      toast.success("Connexion réussie");
      if (response.data.infoPerso.Role === "INGENIEUR") {
        const Matricule = response.data.infoPerso.Matricule;
        navigate(`/profil/${Matricule}`);
        window.location.reload();
      } else {
        navigate("/GeneralInformation");
        window.location.reload();
      }
    } catch (error) {
      toast.error(error.message);
    }
  };
  const [eye, seteye] = useState(true);
  const onEyeClick = () => seteye(!eye);
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 w-full animate-fade-in-up">
      <div className="relative">
        <Textinput
          name="Matricule"
          label="Matricule"
          type="text"
          register={register}
          error={errors.Matricule}
          className="h-[48px] pl-12"
          placeholder="Votre matricule"
          icon={<Icon icon="heroicons-outline:user" className="text-blue-400 text-lg" />}
        />
      </div>
      <div className="relative">
        <Textinput
          name="Password"
          label="Mot de passe"
          type={eye ? "password" : "text"}
          register={register}
          error={errors.Password}
          className="h-[48px] pl-12 pr-12"
          placeholder="Votre mot de passe"
          icon={<Icon icon="heroicons-outline:lock-closed" className="text-blue-400 text-lg" />}
        />
        <span onClick={onEyeClick} className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-blue-400">
          <Icon icon={eye ? "heroicons-outline:eye" : "heroicons-outline:eye-off"} className="text-lg" />
        </span>
      </div>
      <Button
        type="submit"
        text={<span className="flex items-center justify-center gap-2"><Icon icon="heroicons-outline:arrow-right-on-rectangle" className="text-xl" /> Se connecter</span>}
        className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-500 to-green-400 text-white font-bold shadow-lg hover:from-blue-600 hover:to-green-500 transition-all text-lg"
        isLoading={isLoading}
      />
    </form>
  );
};

export default LoginForm;
