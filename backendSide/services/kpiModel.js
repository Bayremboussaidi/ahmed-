const mongoose = require('mongoose');

const kpiItemSchema = new mongoose.Schema({
  nom: String,
  note: Number,
  point: Number,
  enDessous: Number,
  atteint: Number,
  auDessus: Number,
  excellence: Number,
  observation: String
}, { _id: false });

const kpiCategorieSchema = new mongoose.Schema({
  categorie: String,
  items: [kpiItemSchema]
}, { _id: false });

const kpiSchema = new mongoose.Schema({
  matricule: { type: String, required: true, unique: true },
  notes: [kpiCategorieSchema],
  moyennePonderee: Number,
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('KPI', kpiSchema); 