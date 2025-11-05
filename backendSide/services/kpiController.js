const KPI = require('./kpiModel');

// POST /api/kpi
exports.saveKpi = async (req, res) => {
  try {
    const { matricule, notes, moyennePonderee } = req.body;
    let kpi = await KPI.findOne({ matricule });
    if (kpi) {
      kpi.notes = notes;
      kpi.moyennePonderee = moyennePonderee;
      kpi.updatedAt = new Date();
      await kpi.save();
    } else {
      kpi = await KPI.create({ matricule, notes, moyennePonderee });
    }
    res.json(kpi);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /api/kpi/:matricule
exports.getKpiByMatricule = async (req, res) => {
  try {
    const { matricule } = req.params;
    const kpi = await KPI.findOne({ matricule });
    res.json(kpi);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /api/kpi
exports.getAllKpi = async (req, res) => {
  try {
    const kpis = await KPI.find();
    res.json(kpis);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}; 