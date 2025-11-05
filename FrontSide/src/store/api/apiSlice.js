import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://ERP.globalenr.com:3001/",
  }),
  endpoints: (builder) => ({}),
});


export const baseUrlDownload = "http://ERP.globalenr.com:3001/RH/Contrat/downloadPDF?";
export const baseUrl1Download = "http://ERP.globalenr.com:3001/RH/Contrat/download1PDF?";
export const baseUrl2Download = "http://ERP.globalenr.com:3001/RH/Contrat/download2PDF?";

export const baseUrlCompDownload = "http://ERP.globalenr.com:3001/RH/Contrat/downloadCompPDF?";
export const baseUrlComp1Download = "http://ERP.globalenr.com:3001/RH/Contrat/downloadComp1PDF?";
export const baseUrlComp2Download = "http://ERP.globalenr.com:3001/RH/Contrat/downloadComp2PDF?";

export const baseUrlDownloadFichePostePDF =
  "http://ERP.globalenr.com:3001/RH/Contrat/downloadFichePostePDF?";
  export const baseUrlDownloadCinPDF =
  "http://ERP.globalenr.com:3001/RH/Document/downloadFileCinPDF?";
export const baseUrlDownloadDiplomePDF =
  "http://ERP.globalenr.com:3001/RH/Document/downloadFileDiplomePDF?";
export const baseUrlDownloadExtraitNiassPDF =
  "http://ERP.globalenr.com:3001/RH/Document/downloadFileExNaiPDF?";
export const baseUrlDownloadRibPDF =
  "http://ERP.globalenr.com:3001/RH/Document/downloadFileRibPDF?";

export const baseUrlDownloadJustifPDF =
  "http://ERP.globalenr.com:3001/RH/Demande/downloadFileJustifPDF?";
  
    export const baseUrlDownloadPaiePDF =
  "http://ERP.globalenr.com:3001/RH/Document/downloadFilePaiePDF?";

  export const baseUrlDownloadAttDeTraPDF =
  "http://ERP.globalenr.com:3001/RH/Document/downloadFileAttDeTraPDF?";