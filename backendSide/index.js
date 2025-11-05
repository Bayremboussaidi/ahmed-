const express = require("express");
var cors = require("cors");

const SessionRoute = require("./routes/session");
const EmployeeRoute = require("./routes/employee");
const DashboardRoute = require("./routes/dashboard");
const InfoBankRoute = require("./routes/infosbancaires");
const ContratRoute = require("./routes/contrat");
const PointageRoute = require("./routes/pointage");
const ReclamationRoute = require("./routes/reclamations");
const DemandeRoute = require("./routes/demandes");
const EtatDePresanceRoute = require("./routes/etatdepresance");
const BlogRoute = require("./routes/blogs");
const DocumentRoute = require("./routes/documents");
const OrganigrammeRoute = require("./routes/organigramme");
const KpiRoute = require("./routes/kpi");

const app = express();

app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use("/session", SessionRoute);
app.use("/RH/Employee", EmployeeRoute);
app.use("/RH/Dashboard", DashboardRoute);
app.use("/RH/InfoBank", InfoBankRoute);
app.use("/RH/Contrat", ContratRoute);
app.use("/RH/Pointage", PointageRoute);
app.use("/RH/Reclamation", ReclamationRoute);
app.use("/RH/Demande", DemandeRoute);
app.use("/RH/EtatDePresance", EtatDePresanceRoute);
app.use("/RH/Blog", BlogRoute);
app.use("/RH/Document", DocumentRoute);
app.use("/RH/Organigramme", OrganigrammeRoute);
app.use("/RH/KPI", KpiRoute);

module.exports = app;
