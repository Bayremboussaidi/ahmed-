import React from "react";
import LoginForm from "./common/login-form";
import useDarkMode from "@/hooks/useDarkMode";
import Logo from "@/assets/images/logo/logo.png";
import Illustration from "@/assets/images/auth/ils1.svg";
import Icon from "@/components/ui/Icon";

const Login = () => {
  const [isDark] = useDarkMode();
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-400 to-green-300 animate-fade-in">
      {/* Illustration à droite sur desktop, en haut sur mobile */}
      <img
        src={Illustration}
        alt="Illustration RH"
        className="hidden md:block absolute right-0 bottom-0 w-1/3 max-w-xs pointer-events-none animate-fade-in-up z-0"
      />
      <img
        src={Illustration}
        alt="Illustration RH"
        className="block md:hidden absolute top-0 left-1/2 -translate-x-1/2 w-2/3 max-w-xs pointer-events-none animate-fade-in-up z-0"
      />
      <div className="w-full max-w-md p-8 md:p-12 rounded-[2.5rem] shadow-2xl border border-white/30 bg-white/70 backdrop-blur-2xl flex flex-col items-center z-10 animate-fade-in-up relative overflow-hidden">
        {/* Animation shimmer */}
        <div className="absolute inset-0 rounded-[2.5rem] pointer-events-none overflow-hidden">
          <div className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] bg-gradient-to-r from-white/10 via-white/40 to-white/10 animate-shimmer" />
        </div>
        <img
          src={Logo}
          alt="Logo Global ENR"
          className="w-24 h-24 object-contain mb-4 animate-bounce-slow drop-shadow-xl z-10"
        />
        <div className="flex items-center gap-2 mb-2 z-10">
          <h1 className="text-3xl md:text-4xl font-extrabold text-blue-700 drop-shadow-lg tracking-tight text-center">Bienvenue sur l'espace RH</h1>
          <span className="inline-flex items-center px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold ml-2 animate-fade-in">
            <Icon icon="heroicons-outline:lock-closed" className="mr-1 text-base" /> Sécurisé
          </span>
        </div>
        <p className="text-gray-700 mb-6 text-center text-lg font-medium z-10">Votre avenir commence ici. <span className="text-blue-500 font-bold">Global ENR</span> vous accompagne.</p>
        <LoginForm />
        {/* Lien 'Mot de passe oublié ?' supprimé */}
      </div>
    </div>
  );
};

export default Login;
