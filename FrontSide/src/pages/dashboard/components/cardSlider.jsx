import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCards } from "swiper";
import "swiper/css";
import "swiper/css/effect-cards";

// image import
import visaCardImage from "@/assets/images/all-img/visa-card-bg.png";
import assLogo from "@/assets/images/logo/loif.jpg";

import { useGetUserInfoQuery } from "@/store/api/usersInfoApi/userInfoApiSlice";

const CardSlider = ({ dashboardData }) => {
  const {
    data: usersData,
    isLoading,
    isError,
    error,
    isSuccess,
    refetch,
  } = useGetUserInfoQuery();

  const renderCards = () => {
    if (isLoading || isError || !usersData) return null;

    return usersData
      .filter(
        (userData) => userData.Activite === "GLOBALENR" && userData.Status === 1
      )
      .map((userData, index) => (
        <SwiperSlide key={index}>
          <div
            className={`from-[#1EABEC] to-primary-500 h-[200px] bg-gradient-to-r relative rounded-md z-[1] p-4 text-white`}
          >
            <div className="overlay absolute left-0 top-0 h-full w-full -z-[1]">
              <img
                src={visaCardImage}
                alt=""
                className="h-full w-full object-cover"
              />
            </div>
            <img src={assLogo} alt="" width={100} height={100} />
            <div className="mt-[8px] font-semibold text-lg ">
              Numéro Assurance: {userData.Assurance}
            </div>
            <div className="mt-[10px] font-semibold text-l ">
              Nom et Prénom: {userData.FullName}
            </div>
            <div className="mt-[0px] font-semibold text-m ">
              Matricule: {userData.Matricule}
            </div>
          </div>
        </SwiperSlide>
      ));
  };

  return (
    <div>
      <Swiper effect={"cards"} grabCursor={true} modules={[EffectCards]}>
        {renderCards()}
      </Swiper>
    </div>
  );
};

export default CardSlider;
