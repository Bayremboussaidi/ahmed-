const express = require('express');
const router = express.Router();
const kpiController = require('../services/kpiController');

router.post('/api/kpi', kpiController.saveKpi);
router.get('/api/kpi/:matricule', kpiController.getKpiByMatricule);
router.get('/api/kpi', kpiController.getAllKpi);

module.exports = router; 