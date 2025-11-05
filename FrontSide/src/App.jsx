import React, { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// home pages  & dashboard
//import Dashboard from "./pages/dashboard";
// const Dashboard = lazy(() => import("./pages/dashboard"));
// const Ecommerce = lazy(() => import("./pages/dashboard/ecommerce"));
// const CrmPage = lazy(() => import("./pages/dashboard/crm"));
// const ProjectPage = lazy(() => import("./pages/dashboard/project"));
// const BankingPage = lazy(() => import("./pages/dashboard/banking"));
const GeneralInformation = lazy(() =>
  import("./pages/dashboard/GeneralInformation")
);
const DepartementsDashboard = lazy(() =>
  import("./pages/dashboard/departements")
);
const PostesDashboard = lazy(() =>
  import("./pages/dashboard/postes")
);
const EvolutionInactifs = lazy(() =>
  import("./pages/dashboard/evolutionInactifs")
);
const KpiDashboard = lazy(() => import("./pages/kpi/KpiDashboard"));

const Login = lazy(() => import("./pages/auth/login"));
const Login2 = lazy(() => import("./pages/auth/login2"));
const Login3 = lazy(() => import("./pages/auth/login3"));
const Register = lazy(() => import("./pages/auth/register"));
const Register2 = lazy(() => import("./pages/auth/register2"));
const Register3 = lazy(() => import("./pages/auth/register3"));
const ForgotPass = lazy(() => import("./pages/auth/forgot-password"));
const ForgotPass2 = lazy(() => import("./pages/auth/forgot-password2"));
const ForgotPass3 = lazy(() => import("./pages/auth/forgot-password3"));
const LockScreen = lazy(() => import("./pages/auth/lock-screen"));
const LockScreen2 = lazy(() => import("./pages/auth/lock-screen2"));
const LockScreen3 = lazy(() => import("./pages/auth/lock-screen3"));
const Error = lazy(() => import("./pages/404"));

import Layout from "./layout/Layout";
import AuthLayout from "./layout/AuthLayout";

// components pages
const Button = lazy(() => import("./pages/components/button"));
const Dropdown = lazy(() => import("./pages/components/dropdown"));
const Badges = lazy(() => import("./pages/components/badges"));
const Colors = lazy(() => import("./pages/components/colors"));
const Typography = lazy(() => import("./pages/components/typography"));
const Alert = lazy(() => import("./pages/components/alert"));
const Progressbar = lazy(() => import("./pages/components/progress-bar"));
const Card = lazy(() => import("./pages/components/card"));
const Image = lazy(() => import("./pages/components/image"));
const Placeholder = lazy(() => import("./pages/components/placeholder"));
const Tooltip = lazy(() => import("./pages/components/tooltip-popover"));
const Modal = lazy(() => import("./pages/components/modal"));
const Carousel = lazy(() => import("./pages/components/carousel"));
const Pagination = lazy(() => import("./pages/components/pagination"));
const TabsAc = lazy(() => import("./pages/components/tab-accordion"));
const Video = lazy(() => import("./pages/components/video"));

// forms components
const InputPage = lazy(() => import("./pages/forms/input"));
const TextareaPage = lazy(() => import("./pages/forms/textarea"));
const CheckboxPage = lazy(() => import("./pages/forms/checkbox"));
const RadioPage = lazy(() => import("./pages/forms/radio-button"));
const SwitchPage = lazy(() => import("./pages/forms/switch"));
const InputGroupPage = lazy(() => import("./pages/forms/input-group"));
const InputlayoutPage = lazy(() => import("./pages/forms/input-layout"));
const InputMask = lazy(() => import("./pages/forms/input-mask"));
const FormValidation = lazy(() => import("./pages/forms/form-validation"));
const FileInput = lazy(() => import("./pages/forms/file-input"));
const FormRepeater = lazy(() => import("./pages/forms/form-repeater"));
const FormWizard = lazy(() => import("./pages/forms/form-wizard"));
const SelectPage = lazy(() => import("./pages/forms/select"));
const Flatpicker = lazy(() => import("./pages/forms/date-time-picker"));

// chart page
const AppexChartPage = lazy(() => import("./pages/chart/appex-chart"));
const ChartJs = lazy(() => import("./pages/chart/chartjs"));
const Recharts = lazy(() => import("./pages/chart/recharts"));

// map page
const MapPage = lazy(() => import("./pages/map"));

// table pages
const BasicTablePage = lazy(() => import("./pages/table/table-basic"));
const TanstackTable = lazy(() => import("./pages/table/react-table"));

// utility pages
const InvoicePage = lazy(() => import("./pages/utility/invoice"));
const InvoiceAddPage = lazy(() => import("./pages/utility/invoice-add"));
const InvoicePreviewPage = lazy(() =>
  import("./pages/utility/invoice-preview")
);
const InvoiceEditPage = lazy(() => import("./pages/utility/invoice-edit"));
const PricingPage = lazy(() => import("./pages/utility/pricing"));
const BlankPage = lazy(() => import("./pages/utility/blank-page"));
const ComingSoonPage = lazy(() => import("./pages/utility/coming-soon"));
const UnderConstructionPage = lazy(() =>
  import("./pages/utility/under-construction")
);
const BlogPage = lazy(() => import("./pages/utility/blog"));
const BlogDetailsPage = lazy(() => import("./pages/utility/blog/blog-details"));
const FaqPage = lazy(() => import("./pages/utility/faq"));
const Settings = lazy(() => import("./pages/utility/settings"));
const Profile = lazy(() => import("./pages/utility/profile"));
// const Profil = lazy(() => import("./pages/utility/profil"));

const IconPage = lazy(() => import("./pages/icons"));
const NotificationPage = lazy(() => import("./pages/utility/notifications"));
const ChangelogPage = lazy(() => import("./pages/changelog"));

// widget pages
const BasicWidget = lazy(() => import("./pages/widget/basic-widget"));
const StatisticWidget = lazy(() => import("./pages/widget/statistic-widget"));

// app page
const TodoPage = lazy(() => import("./pages/app/todo"));
const EmailPage = lazy(() => import("./pages/app/email"));
const ChatPage = lazy(() => import("./pages/app/chat"));
const ProjectPostPage = lazy(() => import("./pages/app/projects"));
const ProjectDetailsPage = lazy(() =>
  import("./pages/app/projects/project-details")
);
const Bank = lazy(() => import("./pages/app/Bank"));
const KanbanPage = lazy(() => import("./pages/app/kanban"));
const CalenderPage = lazy(() => import("./pages/app/calendar"));

//Ecommerce-Pages

const EcommercePage = lazy(() => import("./pages/ecommerce"));

import Loading from "@/components/Loading";
import { ProductDetails } from "./pages/ecommerce/productDetails";
import Cart from "./pages/ecommerce/cart";
import Wishlist from "./pages/ecommerce/wish-list";
import Orders from "./pages/ecommerce/orders";
import OrderDetails from "./pages/ecommerce/orderDetails";
import Checkout from "./pages/ecommerce/checkout";
import EditProduct from "./pages/ecommerce/edit-product";
import Customers from "./pages/ecommerce/customers";
import Sellers from "./pages/ecommerce/sellers";
import AddProduct from "./pages/ecommerce/add-product";
import InvoiceEPage from "./pages/ecommerce/invoice-ecompage";
import ProfessionalInformation from "./pages/app/ProInformation";
import Contrat from "./pages/app/Contrat";
import Pointage from "./pages/app/Pointage";
import Attendance from "./pages/app/attendance";
// import GeneralInformation from "./pages/dashboard/GeneralInformation";
import Users from "./pages/app/GestionUsers";
// import Bank from "./pages/app/Bank";
import useDecodedToken from "./customHooks/decodedToken";
import HeurePointage from "./pages/app/heurePointage";
import RapportPointage from "./pages/app/Rapport";
import Profil from "./pages/utility/profil";
import Reclamation from "./pages/app/Reclamation";
import Demande from "./pages/app/Demande";
import EtatPresence from "./pages/app/EtatPresence";
// import Blogs from "./pages/app/Blogs";
import ReclamationING from "./pages/app/ReclamationING";
import DemandeING from "./pages/app/DemandeING";

function App() {
  const userRole = useDecodedToken();

  const routes = [
    {
      path: "/",
      element: <AuthLayout />,
      children: [
        { path: "/", element: <Login /> },
        { path: "/login2", element: <Login2 />, roles: ["ADMIN", "RH"] },
        { path: "/login3", element: <Login3 />, roles: ["ADMIN", "RH"] },
        { path: "/register", element: <Register />, roles: ["ADMIN", "RH"] },
        { path: "/register2", element: <Register2 />, roles: ["ADMIN", "RH"] },
        { path: "/register3", element: <Register3 />, roles: ["ADMIN", "RH"] },
        {
          path: "/forgot-password",
          element: <ForgotPass />,
          roles: ["ADMIN", "RH"],
        },
        {
          path: "/forgot-password2",
          element: <ForgotPass2 />,
          roles: ["ADMIN", "RH"],
        },
        {
          path: "/forgot-password3",
          element: <ForgotPass3 />,
          roles: ["ADMIN", "RH"],
        },
        {
          path: "/lock-screen",
          element: <LockScreen />,
          roles: ["ADMIN", "RH"],
        },
        {
          path: "/lock-screen2",
          element: <LockScreen2 />,
          roles: ["ADMIN", "RH"],
        },
        {
          path: "/lock-screen3",
          element: <LockScreen3 />,
          roles: ["ADMIN", "RH"],
        },
      ],
    },
    {
      path: "/*",
      element: <Layout />,
      roles: ["ADMIN", "RH", "PF", "INGENIEUR"],
      children: [
        {
          path: "GeneralInformation",
          element: <GeneralInformation />,
          roles: ["ADMIN", "RH", "PF"],
        },
        // { path: "dashboard", element: <Dashboard />, roles: ["ADMIN", "RH"] },
        // { path: "ecommerce", element: <Ecommerce />, roles: ["ADMIN", "RH"] },
        // { path: "crm", element: <CrmPage />, roles: ["ADMIN", "RH"] },
        // { path: "project", element: <ProjectPage />, roles: ["ADMIN", "RH"] },
        // { path: "banking", element: <BankingPage />, roles: ["ADMIN", "RH"] },

        // App pages
        { path: "todo", element: <TodoPage />, roles: ["ADMIN", "RH"] },
        { path: "email", element: <EmailPage />, roles: ["ADMIN", "RH"] },
        { path: "chat", element: <ChatPage />, roles: ["ADMIN", "RH"] },
        {
          path: "professionalInformation",
          element: <ProfessionalInformation />,
          roles: ["ADMIN", "RH"],
        },
        {
          path: "contrat",
          element: <Contrat />,
          roles: ["ADMIN", "RH"],
        },

        {
          path: "reclamation",
          element: <Reclamation />,
          roles: ["ADMIN", "RH"],
        },

        {
          path: "demande",
          element: <Demande />,
          roles: ["ADMIN", "RH"],
        },

        // {
        //   path: "blog",
        //   element: <Blogs />,
        //   roles: ["ADMIN", "RH"],
        // },

        {
          path: "generalPointage",
          element: <Pointage />,
          roles: ["ADMIN", "RH", "PF"],
        },
        {
          path: "heurePointage",
          element: <HeurePointage />,
          roles: ["ADMIN", "RH", "PF"],
        },

        {
          path: "etat",
          element: <EtatPresence />,
          roles: ["ADMIN", "RH", "PF"],
        },

        {
          path: "rapportPointage",
          element: <RapportPointage />,
          roles: ["ADMIN", "RH", "PF"],
        },
        {
          path: "gestionUtilisateurs",
          element: <Users />,
          roles: ["ADMIN", "SI"],
        },
        { path: "infoBanc", element: <Bank />, roles: ["ADMIN", "RH", "SI"] },
        { path: "Attendance", element: <Attendance />, roles: ["ADMIN", "RH"] },
        {
          path: "projects",
          element: <ProjectPostPage />,
          roles: ["ADMIN", "RH"],
        },
        {
          path: "projects/:id",
          element: <ProjectDetailsPage />,
          roles: ["ADMIN", "RH"],
        },
        {
          path: "project-details",
          element: <ProjectDetailsPage />,
          roles: ["ADMIN", "RH"],
        },
        { path: "kanban", element: <KanbanPage />, roles: ["ADMIN", "RH"] },
        { path: "calender", element: <CalenderPage />, roles: ["ADMIN", "RH"] },
        // Components pages
        { path: "button", element: <Button />, roles: ["ADMIN", "RH"] },
        { path: "dropdown", element: <Dropdown />, roles: ["ADMIN", "RH"] },
        { path: "badges", element: <Badges />, roles: ["ADMIN", "RH"] },
        { path: "colors", element: <Colors />, roles: ["ADMIN", "RH"] },
        { path: "typography", element: <Typography />, roles: ["ADMIN", "RH"] },
        { path: "alert", element: <Alert />, roles: ["ADMIN", "RH"] },
        {
          path: "progress-bar",
          element: <Progressbar />,
          roles: ["ADMIN", "RH"],
        },
        { path: "card", element: <Card />, roles: ["ADMIN", "RH"] },
        { path: "image", element: <Image />, roles: ["ADMIN", "RH"] },
        {
          path: "Placeholder",
          element: <Placeholder />,
          roles: ["ADMIN", "RH"],
        },
        {
          path: "tooltip-popover",
          element: <Tooltip />,
          roles: ["ADMIN", "RH"],
        },
        { path: "modal", element: <Modal />, roles: ["ADMIN", "RH"] },
        { path: "carousel", element: <Carousel />, roles: ["ADMIN", "RH"] },
        {
          path: "Paginations",
          element: <Pagination />,
          roles: ["ADMIN", "RH"],
        },
        { path: "tab-accordion", element: <TabsAc />, roles: ["ADMIN", "RH"] },
        { path: "video", element: <Video />, roles: ["ADMIN", "RH"] },
        { path: "input", element: <InputPage />, roles: ["ADMIN", "RH"] },
        { path: "textarea", element: <TextareaPage />, roles: ["ADMIN", "RH"] },
        { path: "checkbox", element: <CheckboxPage />, roles: ["ADMIN", "RH"] },
        {
          path: "radio-button",
          element: <RadioPage />,
          roles: ["ADMIN", "RH"],
        },
        { path: "switch", element: <SwitchPage />, roles: ["ADMIN", "RH"] },
        {
          path: "input-group",
          element: <InputGroupPage />,
          roles: ["ADMIN", "RH"],
        },
        {
          path: "input-layout",
          element: <InputlayoutPage />,
          roles: ["ADMIN", "RH"],
        },
        { path: "input-mask", element: <InputMask />, roles: ["ADMIN", "RH"] },
        {
          path: "form-validation",
          element: <FormValidation />,
          roles: ["ADMIN", "RH"],
        },
        { path: "file-input", element: <FileInput />, roles: ["ADMIN", "RH"] },
        {
          path: "form-repeater",
          element: <FormRepeater />,
          roles: ["ADMIN", "RH"],
        },
        {
          path: "form-wizard",
          element: <FormWizard />,
          roles: ["ADMIN", "RH"],
        },
        { path: "select", element: <SelectPage />, roles: ["ADMIN", "RH"] },
        {
          path: "date-time-picker",
          element: <Flatpicker />,
          roles: ["ADMIN", "RH"],
        },
        {
          path: "appex-chart",
          element: <AppexChartPage />,
          roles: ["ADMIN", "RH"],
        },
        { path: "chartjs", element: <ChartJs />, roles: ["ADMIN", "RH"] },
        { path: "recharts", element: <Recharts />, roles: ["ADMIN", "RH"] },
        { path: "map", element: <MapPage />, roles: ["ADMIN", "RH"] },
        {
          path: "table-basic",
          element: <BasicTablePage />,
          roles: ["ADMIN", "RH"],
        },
        {
          path: "react-table",
          element: <TanstackTable />,
          roles: ["ADMIN", "RH"],
        },
        { path: "invoice", element: <InvoicePage />, roles: ["ADMIN", "RH"] },
        {
          path: "invoice-add",
          element: <InvoiceAddPage />,
          roles: ["ADMIN", "RH"],
        },
        {
          path: "invoice-preview",
          element: <InvoicePreviewPage />,
          roles: ["ADMIN", "RH"],
        },
        {
          path: "invoice-edit",
          element: <InvoiceEditPage />,
          roles: ["ADMIN", "RH"],
        },
        { path: "pricing", element: <PricingPage />, roles: ["ADMIN", "RH"] },
        { path: "blank-page", element: <BlankPage />, roles: ["ADMIN", "RH"] },
        { path: "blog", element: <BlogPage />, roles: ["ADMIN", "RH"] },
        {
          path: "blog-details",
          element: <BlogDetailsPage />,
          roles: ["ADMIN", "RH"],
        },
        { path: "faq", element: <FaqPage />, roles: ["ADMIN", "RH"] },
        { path: "settings", element: <Settings />, roles: ["ADMIN", "RH"] },
        {
          path: "profile/:matricule",
          element: <Profile />,
          roles: ["ADMIN", "RH"],
        },
        {
          path: "profil/:matricule",
          element: <Profil />,
          roles: ["INGENIEUR"],
        },

        {
          path: "reclamationING",
          element: <ReclamationING />,
          roles: ["INGENIEUR"],
        },

        {
          path: "demandeING",
          element: <DemandeING />,
          roles: ["INGENIEUR"],
        },

        { path: "basic", element: <BasicWidget />, roles: ["ADMIN", "RH"] },
        {
          path: "statistic",
          element: <StatisticWidget />,
          roles: ["ADMIN", "RH"],
        },
        { path: "icons", element: <IconPage />, roles: ["ADMIN", "RH"] },
        {
          path: "notifications",
          element: <NotificationPage />,
          roles: ["ADMIN", "RH"],
        },
        {
          path: "changelog",
          element: <ChangelogPage />,
          roles: ["ADMIN", "RH"],
        },
        {
          path: "products",
          element: <EcommercePage />,
          roles: ["ADMIN", "RH"],
        },
        {
          path: "products/:id",
          element: <ProductDetails />,
          roles: ["ADMIN", "RH"],
        },
        { path: "cart", element: <Cart />, roles: ["ADMIN", "RH"] },
        { path: "wishlist", element: <Wishlist />, roles: ["ADMIN", "RH"] },
        { path: "orders", element: <Orders />, roles: ["ADMIN", "RH"] },
        {
          path: "order-details",
          element: <OrderDetails />,
          roles: ["ADMIN", "RH"],
        },
        { path: "checkout", element: <Checkout />, roles: ["ADMIN", "RH"] },
        {
          path: "add-product",
          element: <AddProduct />,
          roles: ["ADMIN", "RH"],
        },
        {
          path: "edit-product",
          element: <EditProduct />,
          roles: ["ADMIN", "RH"],
        },
        { path: "customers", element: <Customers />, roles: ["ADMIN", "RH"] },
        { path: "sellers", element: <Sellers />, roles: ["ADMIN", "RH"] },
        {
          path: "invoice-ecommerce",
          element: <InvoiceEPage />,
          roles: ["ADMIN", "RH"],
        },
        // KPI RH
        { path: "kpi", element: <KpiDashboard />, roles: ["ADMIN", "RH"] },
      ],
    },
    {
      path: "/404",
      element: (
        <Suspense fallback={<Loading />}>
          <Error />
        </Suspense>
      ),
      roles: ["ADMIN", "RH"],
    },
    {
      path: "/coming-soon",
      element: (
        <Suspense fallback={<Loading />}>
          <ComingSoonPage />
        </Suspense>
      ),
      roles: ["ADMIN", "RH"],
    },
    {
      path: "/under-construction",
      element: (
        <Suspense fallback={<Loading />}>
          <UnderConstructionPage />
        </Suspense>
      ),
      roles: ["ADMIN", "RH"],
    },
    {
      path: "/dashboard/departements",
      element: (
        <Suspense fallback={<Loading />}>
          <DepartementsDashboard />
        </Suspense>
      ),
      roles: ["ADMIN", "RH"],
    },
    {
      path: "/dashboard/postes",
      element: (
        <Suspense fallback={<Loading />}>
          <PostesDashboard />
        </Suspense>
      ),
      roles: ["ADMIN", "RH"],
    },
    {
      path: "/dashboard/evolution-inactifs",
      element: (
        <Suspense fallback={<Loading />}>
          <EvolutionInactifs />
        </Suspense>
      ),
      roles: ["ADMIN", "RH"],
    },
  ];

  const isRouteAccessible = (routeRoles, userRole) => {
    return routeRoles.includes(userRole);
  };

  const renderRoutes = (routes, userRole) => {
    return routes.map((route, index) => {
      const { path, element, roles: routeRoles, children } = route;
      if (!routeRoles || isRouteAccessible(routeRoles, userRole)) {
        if (children) {
          return (
            <Route key={index} path={path} element={element}>
              {renderRoutes(children, userRole)}
            </Route>
          );
        } else {
          return <Route key={index} path={path} element={element} />;
        }
      }
      return null;
    });
  };

  return (
    <main className="App  relative">
      <Routes>{renderRoutes(routes, userRole?.Role)}</Routes>
    </main>
  );
}

export default App;
