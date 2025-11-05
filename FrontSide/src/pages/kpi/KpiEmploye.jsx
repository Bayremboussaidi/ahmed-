import React, { useState } from "react";
import Card from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";
import { useSaveKpiMutation } from "@/store/api/kpiApiSlice";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-toastify";

// Structure des KPI (exemple simplifié, à adapter si besoin)
const kpiStructure = [
  {
    categorie: "Savoir faire",
    items: [
      { nom: "Performance dans son poste" },
      { nom: "Qualité du travail fourni" },
      { nom: "Quantité du travail produit (productivité)" },
    ],
  },
  {
    categorie: "Savoir être",
    items: [
      { nom: "Sens du collectif et coopération" },
      { nom: "Partage des informations" },
      { nom: "Capacité de travailler en groupe" },
      { nom: "Qualité de relation avec ses collègues directs" },
      { nom: "Qualité de relation avec les autres services" },
    ],
  },
  {
    categorie: "Orientation client",
    items: [
      { nom: "A le souci permanent du client dans ses missions" },
    ],
  },
  {
    categorie: "Fiabilité",
    items: [
      { nom: "Respect des deadlines" },
      { nom: "Ponctualité (aux rendez-vous, réunions…)" },
      { nom: "Intégrité" },
    ],
  },
  // Ajoute d'autres catégories/sous-KPI selon besoin
];

const defaultKpiState = {};
kpiStructure.forEach(cat => {
  cat.items.forEach(item => {
    defaultKpiState[item.nom] = {
      note: "",
      point: "",
      enDessous: "",
      atteint: "",
      auDessus: "",
      excellence: "",
      observation: "",
    };
  });
});

const KpiEmploye = ({ employe }) => {
  const [kpiData, setKpiData] = useState(defaultKpiState);
  const [saveKpi, { isLoading }] = useSaveKpiMutation();
  const [message, setMessage] = useState("");
  const [step, setStep] = useState(0); // Ajout de l'état pour l'étape courante

  // Calcul de la moyenne pondérée (simple moyenne ici)
  const moyennePonderee = () => {
    const notes = Object.values(kpiData)
      .map(k => parseFloat(k.note))
      .filter(n => !isNaN(n));
    if (notes.length === 0) return 0;
    return (notes.reduce((a, b) => a + b, 0) / notes.length).toFixed(2);
  };

  const handleChange = (item, field, value) => {
    setKpiData(prev => ({
      ...prev,
      [item]: {
        ...prev[item],
        [field]: value,
      },
    }));
  };

  const handleSave = async () => {
    try {
      const notes = kpiStructure.map(cat => ({
        categorie: cat.categorie,
        items: cat.items.map(item => ({
          nom: item.nom,
          ...kpiData[item.nom]
        }))
      }));
      await saveKpi({
        matricule: employe.Matricule,
        notes,
        moyennePonderee: parseFloat(moyennePonderee())
      }).unwrap();
      setMessage("KPI enregistré avec succès !");
      toast.success("KPI enregistré avec succès !", { autoClose: 2000 });
      setTimeout(() => setMessage(""), 2000);
    } catch (err) {
      setMessage("Erreur lors de l'enregistrement du KPI : " + (err?.data?.error || err?.message || JSON.stringify(err)));
      toast.error("Erreur lors de l'enregistrement du KPI", { autoClose: 3000 });
      setTimeout(() => setMessage(""), 5000);
    }
  };

  if (!employe) return null;
  const currentCategory = kpiStructure[step];
  const isFirstStep = step === 0;
  const isLastStep = step === kpiStructure.length - 1;

  // Animation de transition entre étapes
  const stepTransition = {
    initial: { opacity: 0, x: 40 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -40 },
    transition: { duration: 0.3 }
  };

  return (
    <Card className="shadow-xl rounded-2xl border-0 bg-white/90 p-8 mt-8">
      {/* Barre de progression d'étapes */}
      <div className="flex items-center justify-center gap-4 mb-8">
        {kpiStructure.map((cat, idx) => (
          <div key={cat.categorie} className="flex flex-col items-center">
            <div className={`w-9 h-9 flex items-center justify-center rounded-full font-bold text-lg border-2 transition-all duration-200
              ${idx === step ? 'bg-primary-500 text-white border-primary-500 scale-110 shadow-lg' : 'bg-white text-primary-500 border-primary-200'}
              ${idx < step ? 'ring-2 ring-primary-300' : ''}
            `}>
              {idx + 1}
            </div>
            <span className={`text-xs mt-1 font-medium ${idx === step ? 'text-primary-700' : 'text-slate-400'}`}>{cat.categorie}</span>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-3 mb-8">
        <Icon icon="heroicons:user" className="text-2xl text-primary-500" />
        <h2 className="text-2xl font-bold text-primary-700 tracking-tight">KPI de {employe.FullName || employe.Matricule}</h2>
      </div>
      <div className="mb-6 font-semibold text-primary-600 text-lg flex items-center gap-3">
        <Icon icon="heroicons:star" className="text-xl text-yellow-400 animate-pulse" />
        Moyenne pondérée /5 : <span className="text-2xl font-bold text-primary-700">{moyennePonderee()}</span>
      </div>
      <div className="mb-4 text-sm text-slate-600 font-medium">
        Étape {step + 1} / {kpiStructure.length} : <span className="text-primary-700 font-bold">{currentCategory.categorie}</span>
      </div>
      {message && (
        <div className={`mb-4 px-4 py-2 rounded text-center font-semibold ${message.includes('succès') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{message}</div>
      )}
      <AnimatePresence mode="wait">
        <motion.div key={step} {...stepTransition}>
          <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
            <table className="min-w-[900px] w-full text-xs md:text-sm">
              <thead className="sticky top-0 z-10 bg-gradient-to-r from-primary-100 to-primary-50 border-b border-primary-200">
                <tr>
                  <th className="border px-3 py-2 text-primary-700 text-sm font-bold">Catégorie</th>
                  <th className="border px-3 py-2 text-primary-700 text-sm font-bold">KPI</th>
                  <th className="border px-3 py-2">Note /5</th>
                  <th className="border px-3 py-2">Point d'amélioration</th>
                  <th className="border px-3 py-2">En-dessous</th>
                  <th className="border px-3 py-2">Atteint</th>
                  <th className="border px-3 py-2">Au-dessus</th>
                  <th className="border px-3 py-2">Excellence</th>
                  <th className="border px-3 py-2">Observation</th>
                </tr>
              </thead>
              <tbody>
                {currentCategory.items.map((item, idx) => (
                  <tr key={item.nom} className={"transition hover:bg-primary-50/60 " + (idx % 2 === 0 ? "bg-slate-50/60" : "bg-white") }>
                    {idx === 0 && (
                      <td className="border px-3 py-2 font-bold text-primary-600 align-top" rowSpan={currentCategory.items.length}>
                        {currentCategory.categorie}
                      </td>
                    )}
                    <td className="border px-3 py-2 font-semibold align-top">{item.nom}</td>
                    <td className="border px-3 py-2">
                      <input type="number" min="0" max="5" step="0.1" className="form-control w-20 rounded-lg border-primary-300 focus:ring-2 focus:ring-primary-400" value={kpiData[item.nom].note} onChange={e => handleChange(item.nom, "note", e.target.value)} />
                    </td>
                    <td className="border px-3 py-2">
                      <input type="number" className="form-control w-16 rounded-lg border-primary-300 focus:ring-2 focus:ring-primary-400" value={kpiData[item.nom].point} onChange={e => handleChange(item.nom, "point", e.target.value)} />
                    </td>
                    <td className="border px-3 py-2">
                      <input type="number" className="form-control w-16 rounded-lg border-primary-300 focus:ring-2 focus:ring-primary-400" value={kpiData[item.nom].enDessous} onChange={e => handleChange(item.nom, "enDessous", e.target.value)} />
                    </td>
                    <td className="border px-3 py-2">
                      <input type="number" className="form-control w-16 rounded-lg border-primary-300 focus:ring-2 focus:ring-primary-400" value={kpiData[item.nom].atteint} onChange={e => handleChange(item.nom, "atteint", e.target.value)} />
                    </td>
                    <td className="border px-3 py-2">
                      <input type="number" className="form-control w-16 rounded-lg border-primary-300 focus:ring-2 focus:ring-primary-400" value={kpiData[item.nom].auDessus} onChange={e => handleChange(item.nom, "auDessus", e.target.value)} />
                    </td>
                    <td className="border px-3 py-2">
                      <input type="number" className="form-control w-16 rounded-lg border-primary-300 focus:ring-2 focus:ring-primary-400" value={kpiData[item.nom].excellence} onChange={e => handleChange(item.nom, "excellence", e.target.value)} />
                    </td>
                    <td className="border px-3 py-2">
                      <input type="text" className="form-control w-32 rounded-lg border-primary-300 focus:ring-2 focus:ring-primary-400" value={kpiData[item.nom].observation} onChange={e => handleChange(item.nom, "observation", e.target.value)} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </AnimatePresence>
      <div className="mt-10 flex justify-between">
        <button
          className="btn bg-slate-200 text-slate-700 font-bold px-6 py-2 rounded-xl shadow transition-all text-base flex items-center gap-2"
          onClick={() => setStep(s => Math.max(0, s - 1))}
          disabled={isFirstStep}
        >
          <Icon icon="heroicons:arrow-left" className="text-lg" />
          Précédent
        </button>
        {isLastStep ? (
          <button
            className="btn bg-gradient-to-r from-primary-500 to-primary-400 hover:from-primary-600 hover:to-primary-500 text-white font-bold px-10 py-3 rounded-xl shadow-lg transition-all text-lg text-center flex items-center gap-2"
            onClick={handleSave}
            disabled={isLoading}
          >
            {isLoading && <span className="loader-circle border-white border-2 mr-2"></span>}
            <Icon icon="heroicons:device-floppy" className="inline-block mr-2 text-xl" />
            {isLoading ? "Enregistrement..." : "Enregistrer"}
          </button>
        ) : (
          <button
            className="btn bg-primary-100 text-primary-700 font-bold px-6 py-2 rounded-xl shadow transition-all text-base flex items-center gap-2"
            onClick={() => setStep(s => Math.min(kpiStructure.length - 1, s + 1))}
          >
            Suivant
            <Icon icon="heroicons:arrow-right" className="text-lg" />
          </button>
        )}
      </div>
    </Card>
  );
};

export default KpiEmploye; 