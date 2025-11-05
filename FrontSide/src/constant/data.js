export const menuItems = [
  {
    isHeadr: true,
    title: "menu",
  },
  {
    title: "Dashboard",
    icon: "heroicons-outline:home",
    isOpen: true,
    isHide: true,
    roles: ["ADMIN", "RH", "PF", "SI"],
    child: [
      // {
      //   childtitle: "Analytics Dashboard",
      //   childlink: "dashboard",
      //   roles: ["ADMIN", "RH"],
      // },
      // {
      //   childtitle: "Ecommerce Dashboard",
      //   childlink: "ecommerce",
      // },
      // {
      //   childtitle: "Project Dashboard",
      //   childlink: "project",
      // },
      // {
      //   childtitle: "CRM Dashboard",
      //   childlink: "crm",
      // },
      // {
      //   childtitle: "Banking Dashboard",
      //   childlink: "banking",
      // },
      {
        childtitle: "Informations sur l'activité",
        childlink: "GeneralInformation",
        roles: ["ADMIN", "RH", "PF", "SI"],
      },
    ],
  },

  {
    title: "Pointage",
    icon: "heroicons-outline:finger-print",
    isOpen: true,
    isHide: true,
    roles: ["ADMIN", "RH", "PF", "SI"],
    child: [
      {
        childtitle: "Informations Pointage",
        childlink: "generalPointage",
        roles: ["ADMIN", "RH", "PF", "SI"],
      },

      {
        childtitle: "Heures Travailles",
        childlink: "heurePointage",
        roles: ["ADMIN", "RH", "PF", "SI"],
      },

      {
        childtitle: "Etat de Présence",

        childlink: "etat",
        roles: ["ADMIN", "RH", "PF", "SI"],
      },

      {
        childtitle: "Rapport Pointage",
        childlink: "rapportPointage",
        roles: ["ADMIN", "RH", "PF", "SI"],
      },
    ],
  },

  // {
  //   title: "changelog",
  //   icon: "heroicons:arrow-trending-up",
  //   link: "changelog",
  //   isHide: false,
  //   badge: "1.0.0",
  // },
  // {
  //   isHeadr: true,
  //   title: "HR",
  // },

  // {
  //   title: "Chat",
  //   isHide: true,
  //   icon: "heroicons-outline:chat",
  //   link: "chat",
  // },

  // {
  //   title: "Email",
  //   isHide: true,
  //   icon: "heroicons-outline:mail",
  //   link: "email",
  // },

  // {
  //   title: "Kanban",
  //   isHide: true,
  //   icon: "heroicons-outline:view-boards",
  //   link: "kanban",
  //   roles: ["ADMIN", "RH"],
  // },
  // {
  //   title: "Calender",
  //   isHide: true,
  //   icon: "heroicons-outline:calendar",
  //   link: "calender",
  //   roles: ["ADMIN", "RH"],
  // },
  {
    title: "Employées",
    isHide: true,
    icon: "heroicons-outline:user-group",
    link: "ProfessionalInformation",
    roles: ["ADMIN", "RH", "SI"],
  },
  {
    title: "Gestion Utilisateurs",
    isHide: true,
    icon: "heroicons-outline:users",
    link: "GestionUtilisateurs",
    roles: ["ADMIN", "SI"],
  },
  {
    title: "Informations Bancaires",
    isHide: true,
    icon: "heroicons-outline:view-boards",
    link: "InfoBanc",
    roles: ["ADMIN", "RH", "SI"],
  },
  {
    title: "Contrat",
    isHide: true,
    icon: "heroicons-outline:document-arrow-down",
    link: "contrat",
    roles: ["ADMIN", "RH", "SI"],
  },

  {
    title: "Gestion Réclamations",
    isHide: true,
    icon: "heroicons-outline:document-arrow-down",
    link: "reclamation",
    roles: ["ADMIN", "RH", "SI"],
  },

  {
    title: "Mes Réclamations",
    isHide: true,
    icon: "heroicons-outline:document-arrow-down",
    link: "reclamationING",
    roles: ["INGENIEUR"],
  },

  {
    title: "Mes Demandes",
    isHide: true,
    icon: "heroicons-outline:document-arrow-down",
    link: "demandeING",
    roles: ["INGENIEUR"],
  },

  {
    title: "Gestion Des Demandes",
    isHide: true,
    icon: "heroicons-outline:document-arrow-down",
    link: "demande",
    roles: ["ADMIN", "RH", "SI"],
  },

  // {
  //   title: "Blogs",
  //   isHide: true,
  //   icon: "heroicons-outline:document-arrow-down",
  //   link: "blog",
  //   roles: ["ADMIN", "RH", "SI"],
  // },
  // {
  //   title: "La présence",
  //   isHide: true,
  //   icon: "heroicons-outline:view-boards",
  //   link: "Attendance",
  //   roles: ["ADMIN", "RH"],
  // },
  // {
  //   title: "Todo",
  //   isHide: true,
  //   icon: "heroicons-outline:clipboard-check",
  //   link: "todo",
  // },

  // {
  //   title: "Projects",
  //   icon: "heroicons-outline:document",
  //   link: "#",
  //   isHide: true,
  //   child: [
  //     {
  //       childtitle: "Projects",
  //       childlink: "projects",
  //     },
  //     // {
  //     //   childtitle: "Project Details",
  //     //   childlink: "project-details",
  //     // },
  //   ],
  // },
  // {
  //   title: "Ecommerce",
  //   icon: "heroicons:shopping-bag",
  //   link: "#",
  //   child: [
  //     {
  //       childtitle: "User App",

  //       multi_menu: [
  //         {
  //           multiTitle: "Products",
  //           multiLink: "products",
  //         },
  //         {
  //           multiTitle: "Products Details",
  //           multiLink: "products/1",
  //         },

  //         {
  //           multiTitle: "Cart",
  //           multiLink: "cart",
  //         },
  //         {
  //           multiTitle: "Wishlist",
  //           multiLink: "wishlist",
  //         },
  //       ],
  //     },
  //     {
  //       childtitle: "Admin App",

  //       multi_menu: [
  //         {
  //           multiTitle: "Orders",
  //           multiLink: "orders",
  //           badge: "soon",
  //         },

  //         {
  //           multiTitle: "Add Product",
  //           multiLink: "add-product",
  //           badge: "soon",
  //         },
  //         {
  //           multiTitle: "Edit Product",
  //           multiLink: "edit-product",
  //           badge: "soon",
  //         },
  //         {
  //           multiTitle: "Customers",
  //           multiLink: "customers",
  //           badge: "soon",
  //         },
  //         {
  //           multiTitle: "Sellers",
  //           multiLink: "sellers",
  //           badge: "soon",
  //         },
  //         {
  //           multiTitle: "Invoice",
  //           multiLink: "invoice-ecommerce",
  //           badge: "soon",
  //         },
  //       ],
  //     },
  //   ],
  // },
  // {
  //   isHeadr: true,
  //   title: "Pages",
  // },
  // {
  //   title: "Authentication",
  //   icon: "heroicons-outline:lock-closed",
  //   link: "#",
  //   child: [
  //     {
  //       childtitle: "Signin One",
  //       childlink: "/",
  //     },
  //     {
  //       childtitle: "Signin Two",
  //       childlink: "/login2",
  //     },
  //     {
  //       childtitle: "Signin Three",
  //       childlink: "/login3",
  //     },
  //     {
  //       childtitle: "Signup One",
  //       childlink: "/reg",
  //     },
  //     {
  //       childtitle: "Signup Two",
  //       childlink: "/reg2",
  //     },
  //     {
  //       childtitle: "Signup Three",
  //       childlink: "/reg3",
  //     },
  //     {
  //       childtitle: "Forget Password One",
  //       childlink: "/forgot-password",
  //     },
  //     {
  //       childtitle: "Forget Password Two",
  //       childlink: "/forgot-password2",
  //     },
  //     {
  //       childtitle: "Forget Password Three",
  //       childlink: "/forgot-password3",
  //     },
  //     {
  //       childtitle: "Lock Screen One",
  //       childlink: "/lock-screen",
  //     },
  //     {
  //       childtitle: "Lock Screen Two",
  //       childlink: "/lock-screen2",
  //     },
  //     {
  //       childtitle: "Lock Screen Three",
  //       childlink: "/lock-screen3",
  //     },
  //   ],
  // },
  // {
  //   title: "Utility",
  //   icon: "heroicons-outline:view-boards",
  //   link: "#",
  //   isHide: false,
  //   child: [
  //     {
  //       childtitle: "Invoice",
  //       childlink: "invoice",
  //     },
  //     {
  //       childtitle: "Pricing",
  //       childlink: "pricing",
  //     },
  //     // {
  //     //   childtitle: "Testimonial",
  //     //   childlink: "testimonial",
  //     // },
  //     {
  //       childtitle: "FAQ",
  //       childlink: "faq",
  //     },
  //     {
  //       childtitle: "Blog",
  //       childlink: "blog",
  //     },
  //     {
  //       childtitle: "Blank page",
  //       childlink: "blank-page",
  //     },
  //     {
  //       childtitle: "Profile",
  //       childlink: "profile",
  //     },
  //     {
  //       childtitle: "Settings",
  //       childlink: "settings",
  //     },
  //     {
  //       childtitle: "404 page",
  //       childlink: "/404",
  //     },

  //     {
  //       childtitle: "Coming Soon",
  //       childlink: "/coming-soon",
  //     },
  //     {
  //       childtitle: "Under Maintanance page",
  //       childlink: "/under-construction",
  //     },
  //   ],
  // },
  // {
  //   isHeadr: true,
  //   title: "Elements",
  // },
  // {
  //   title: "Widgets",
  //   icon: "heroicons-outline:view-grid-add",
  //   link: "#",
  //   child: [
  //     {
  //       childtitle: "Basic",
  //       childlink: "basic",
  //     },
  //     {
  //       childtitle: "Statistic",
  //       childlink: "statistic",
  //     },
  //   ],
  // },
  // {
  //   title: "Components",
  //   icon: "heroicons-outline:collection",
  //   link: "#",
  //   child: [
  //     {
  //       childtitle: "Typography",
  //       childlink: "typography",
  //     },
  //     {
  //       childtitle: "Colors",
  //       childlink: "colors",
  //     },
  //     {
  //       childtitle: "Alert",
  //       childlink: "alert",
  //     },
  //     {
  //       childtitle: "Button",
  //       childlink: "button",
  //     },
  //     {
  //       childtitle: "Card",
  //       childlink: "card",
  //     },
  //     {
  //       childtitle: "Carousel",
  //       childlink: "carousel",
  //     },
  //     {
  //       childtitle: "Dropdown",
  //       childlink: "dropdown",
  //     },
  //     {
  //       childtitle: "Image",
  //       childlink: "image",
  //     },
  //     {
  //       childtitle: "Modal",
  //       childlink: "modal",
  //     },
  //     {
  //       childtitle: "Progress bar",
  //       childlink: "progress-bar",
  //     },
  //     {
  //       childtitle: "Placeholder",
  //       childlink: "placeholder",
  //     },
  //     {
  //       childtitle: "Tab & Accordion",
  //       childlink: "tab-accordion",
  //     },
  //     {
  //       childtitle: "Badges",
  //       childlink: "badges",
  //     },
  //     {
  //       childtitle: "Paginatins",
  //       childlink: "paginations",
  //     },
  //     {
  //       childtitle: "Video",
  //       childlink: "video",
  //     },
  //     {
  //       childtitle: "Tooltip & Popover",
  //       childlink: "tooltip-popover",
  //     },
  //   ],
  // },
  // {
  //   title: "Forms",
  //   icon: "heroicons-outline:clipboard-list",
  //   link: "#",
  //   child: [
  //     {
  //       childtitle: "Input",
  //       childlink: "input",
  //     },
  //     {
  //       childtitle: "Input group",
  //       childlink: "input-group",
  //     },
  //     {
  //       childtitle: "Input layout",
  //       childlink: "input-layout",
  //     },
  //     {
  //       childtitle: "Form validation",
  //       childlink: "form-validation",
  //     },
  //     {
  //       childtitle: "Wizard",
  //       childlink: "form-wizard",
  //     },
  //     {
  //       childtitle: "Input mask",
  //       childlink: "input-mask",
  //     },
  //     {
  //       childtitle: "File input",
  //       childlink: "file-input",
  //     },
  //     {
  //       childtitle: "Form repeater",
  //       childlink: "form-repeater",
  //     },
  //     {
  //       childtitle: "Textarea",
  //       childlink: "textarea",
  //     },
  //     {
  //       childtitle: "Checkbox",
  //       childlink: "checkbox",
  //     },
  //     {
  //       childtitle: "Radio button",
  //       childlink: "radio-button",
  //     },
  //     {
  //       childtitle: "Switch",
  //       childlink: "switch",
  //     },
  //     {
  //       childtitle: "Select & Vue select",
  //       childlink: "select",
  //     },
  //     {
  //       childtitle: "Date time picker",
  //       childlink: "date-time-picker",
  //     },
  //   ],
  // },
  // {
  //   title: "Table",
  //   icon: "heroicons-outline:table",
  //   link: "#",
  //   child: [
  //     {
  //       childtitle: "Basic Table",
  //       childlink: "table-basic",
  //     },
  //     {
  //       childtitle: "React Table",
  //       childlink: "react-table",
  //     },
  //   ],
  // },
  // {
  //   title: "Chart",
  //   icon: "heroicons-outline:chart-bar",
  //   link: "#",
  //   child: [
  //     {
  //       childtitle: "Apex chart",
  //       childlink: "appex-chart",
  //     },
  //     {
  //       childtitle: "Chart js",
  //       childlink: "chartjs",
  //     },
  //     {
  //       childtitle: "Recharts",
  //       childlink: "recharts",
  //     },
  //   ],
  // },
  // {
  //   title: "Map",
  //   icon: "heroicons-outline:map",
  //   link: "map",
  // },
  // {
  //   title: "Icons",
  //   icon: "heroicons-outline:emoji-happy",
  //   link: "icons",
  // },
  // {
  //   title: "Multi Level",
  //   icon: "heroicons:share",
  //   link: "#",
  //   child: [
  //     {
  //       childtitle: "Level 1.1",
  //       childlink: "icons",
  //     },
  //     {
  //       childtitle: "Level 1.2",
  //       childlink: "Level-1",
  //       multi_menu: [
  //         {
  //           multiTitle: "Level 2.1",
  //           multiLink: "Level-2",
  //         },
  //         {
  //           multiTitle: "Level 2.2",
  //           multiLink: "Level-2.3",
  //         },
  //       ],
  //     },
  //   ],
  // },
  {
    title: "KPI RH",
    icon: "heroicons-outline:chart-bar",
    link: "kpi",
    roles: ["ADMIN", "RH"],
    isHide: false,
  },
];

export const topMenu = [
  {
    title: "Dashboard",
    icon: "heroicons-outline:home",
    link: "/app/home",
    child: [
      {
        childtitle: "Analytics Dashboard",
        childlink: "dashboard",
        childicon: "heroicons:presentation-chart-line",
      },
      {
        childtitle: "Ecommerce Dashboard",
        childlink: "ecommerce",
        childicon: "heroicons:shopping-cart",
      },
      {
        childtitle: "Project  Dashboard",
        childlink: "project",
        childicon: "heroicons:briefcase",
      },
      {
        childtitle: "CRM Dashboard",
        childlink: "crm",
        childicon: "ri:customer-service-2-fill",
      },
      {
        childtitle: "Banking Dashboard",
        childlink: "banking",
        childicon: "heroicons:wrench-screwdriver",
      },
    ],
  },
  {
    title: "App",
    icon: "heroicons-outline:chip",
    link: "/app/home",
    child: [
      {
        childtitle: "Calendar",
        childlink: "calender",
        childicon: "heroicons-outline:calendar",
      },
      {
        childtitle: "Kanban",
        childlink: "kanban",
        childicon: "heroicons-outline:view-boards",
      },
      {
        childtitle: "Todo",
        childlink: "todo",
        childicon: "heroicons-outline:clipboard-check",
      },
      {
        childtitle: "Projects",
        childlink: "projects",
        childicon: "heroicons-outline:document",
      },
    ],
  },
  {
    title: "Pages",
    icon: "heroicons-outline:view-boards",
    link: "/app/home",
    megamenu: [
      {
        megamenutitle: "Authentication",
        megamenuicon: "heroicons-outline:user",
        singleMegamenu: [
          {
            m_childtitle: "Signin One",
            m_childlink: "/",
          },
          {
            m_childtitle: "Signin Two",
            m_childlink: "/login2",
          },
          {
            m_childtitle: "Signin Three",
            m_childlink: "/login3",
          },
          {
            m_childtitle: "Signup One",
            m_childlink: "/register",
          },
          {
            m_childtitle: "Signup Two",
            m_childlink: "/register/register2",
          },
          {
            m_childtitle: "Signup Three",
            m_childlink: "/register/register3",
          },
          {
            m_childtitle: "Forget Password One",
            m_childlink: "/forgot-password",
          },
          {
            m_childtitle: "Forget Password Two",
            m_childlink: "/forgot-password2",
          },
          {
            m_childtitle: "Forget Password Three",
            m_childlink: "/forgot-password3",
          },
          {
            m_childtitle: "Lock Screen One",
            m_childlink: "/lock-screen",
          },
          {
            m_childtitle: "Lock Screen Two",
            m_childlink: "/lock-screen2",
          },
          {
            m_childtitle: "Lock Screen Three",
            m_childlink: "/lock-screen3",
          },
        ],
      },

      {
        megamenutitle: "Components",
        megamenuicon: "heroicons-outline:user",
        singleMegamenu: [
          {
            m_childtitle: "typography",
            m_childlink: "typography",
          },
          {
            m_childtitle: "colors",
            m_childlink: "colors",
          },
          {
            m_childtitle: "alert",
            m_childlink: "alert",
          },
          {
            m_childtitle: "button",
            m_childlink: "button",
          },
          {
            m_childtitle: "card",
            m_childlink: "card",
          },
          {
            m_childtitle: "carousel",
            m_childlink: "carousel",
          },
          {
            m_childtitle: "dropdown",
            m_childlink: "dropdown",
          },
          {
            m_childtitle: "image",
            m_childlink: "image",
          },
          {
            m_childtitle: "modal",
            m_childlink: "modal",
          },
          {
            m_childtitle: "Progress bar",
            m_childlink: "progress-bar",
          },
          {
            m_childtitle: "Placeholder",
            m_childlink: "placeholder",
          },

          {
            m_childtitle: "Tab & Accordion",
            m_childlink: "tab-accordion",
          },
        ],
      },
      {
        megamenutitle: "Forms",
        megamenuicon: "heroicons-outline:user",
        singleMegamenu: [
          {
            m_childtitle: "Input",
            m_childlink: "input",
          },
          {
            m_childtitle: "Input group",
            m_childlink: "input-group",
          },
          {
            m_childtitle: "Input layout",
            m_childlink: "input-layout",
          },
          {
            m_childtitle: "Form validation",
            m_childlink: "form-validation",
          },
          {
            m_childtitle: "Wizard",
            m_childlink: "form-wizard",
          },
          {
            m_childtitle: "Input mask",
            m_childlink: "input-mask",
          },
          {
            m_childtitle: "File input",
            m_childlink: "file-input",
          },
          {
            m_childtitle: "Form repeater",
            m_childlink: "form-repeater",
          },
          {
            m_childtitle: "Textarea",
            m_childlink: "textarea",
          },
          {
            m_childtitle: "Checkbox",
            m_childlink: "checkbox",
          },
          {
            m_childtitle: "Radio button",
            m_childlink: "radio-button",
          },
          {
            m_childtitle: "Switch",
            m_childlink: "switch",
          },
        ],
      },
      {
        megamenutitle: "Utility",
        megamenuicon: "heroicons-outline:user",
        singleMegamenu: [
          {
            m_childtitle: "Invoice",
            m_childlink: "invoice",
          },
          {
            m_childtitle: "Pricing",
            m_childlink: "pricing",
          },

          // {
          //   m_childtitle: "Testimonial",
          //   m_childlink: "testimonial",
          // },
          {
            m_childtitle: "FAQ",
            m_childlink: "faq",
          },
          {
            m_childtitle: "Blank page",
            m_childlink: "blank-page",
          },
          {
            m_childtitle: "Blog",
            m_childlink: "blog",
          },
          {
            m_childtitle: "404 page",
            m_childlink: "/404",
          },
          {
            m_childtitle: "Coming Soon",
            m_childlink: "/coming-soon",
          },
          {
            m_childtitle: "Under Maintanance page",
            m_childlink: "/under-construction",
          },
        ],
      },
    ],
  },

  {
    title: "Widgets",
    icon: "heroicons-outline:view-grid-add",
    link: "form-elements",
    child: [
      {
        childtitle: "Basic",
        childlink: "basic",
        childicon: "heroicons-outline:document-text",
      },
      {
        childtitle: "Statistic",
        childlink: "statistic",
        childicon: "heroicons-outline:document-text",
      },
    ],
  },

  {
    title: "Extra",
    icon: "heroicons-outline:template",

    child: [
      {
        childtitle: "Basic Table",
        childlink: "table-basic",
        childicon: "heroicons-outline:table",
      },
      {
        childtitle: "Advanced table",
        childlink: "table-advanced",
        childicon: "heroicons-outline:table",
      },
      {
        childtitle: "Apex chart",
        childlink: "appex-chart",
        childicon: "heroicons-outline:chart-bar",
      },
      {
        childtitle: "Chart js",
        childlink: "chartjs",
        childicon: "heroicons-outline:chart-bar",
      },
      {
        childtitle: "Map",
        childlink: "map",
        childicon: "heroicons-outline:map",
      },
    ],
  },
];

import User1 from "@/assets/images/all-img/user.png";
import User2 from "@/assets/images/all-img/user2.png";
import User3 from "@/assets/images/all-img/user3.png";
import User4 from "@/assets/images/all-img/user4.png";
export const notifications = [
  // {
  //   title: "Your order is placed",
  //   desc: "Amet minim mollit non deser unt ullamco est sit aliqua.",
  //   image: User1,
  //   link: "#",
  // },
  // {
  //   title: "Congratulations Darlene  🎉",
  //   desc: "Won the monthly best seller badge",
  //   unread: true,
  //   image: User2,
  //   link: "#",
  // },
  // {
  //   title: "Revised Order 👋",
  //   desc: "Won the monthly best seller badge",
  //   image: User3,
  //   link: "#",
  // },
  // {
  //   title: "Brooklyn Simmons",
  //   desc: "Added you to Top Secret Project group...",
  //   image: User4,
  //   link: "#",
  // },
];

export const message = [
  {
    title: "Wade Warren",
    desc: "Hi! How are you doing?.....",
    active: true,
    hasnotifaction: true,
    notification_count: 1,
    image: User1,
    link: "#",
  },
  {
    title: "Savannah Nguyen",
    desc: "Hi! How are you doing?.....",
    active: false,
    hasnotifaction: false,
    image: User2,
    link: "#",
  },
  {
    title: "Ralph Edwards",
    desc: "Hi! How are you doing?.....",
    active: false,
    hasnotifaction: true,
    notification_count: 8,
    image: User3,
    link: "#",
  },
  {
    title: "Cody Fisher",
    desc: "Hi! How are you doing?.....",
    active: true,
    hasnotifaction: false,
    image: User4,
    link: "#",
  },
  {
    title: "Savannah Nguyen",
    desc: "Hi! How are you doing?.....",
    active: false,
    hasnotifaction: false,
    image: User2,
    link: "#",
  },
  {
    title: "Ralph Edwards",
    desc: "Hi! How are you doing?.....",
    active: false,
    hasnotifaction: true,
    notification_count: 8,
    image: User3,
    link: "#",
  },
  {
    title: "Cody Fisher",
    desc: "Hi! How are you doing?.....",
    active: true,
    hasnotifaction: false,
    image: User4,
    link: "#",
  },
];

export const colors = {
  primary: "#4669FA",
  secondary: "#A0AEC0",
  danger: "#F1595C",
  black: "#111112",
  warning: "#FA916B",
  info: "#0CE7FA",
  light: "#425466",
  success: "#50C793",
  "gray-f7": "#F7F8FC",
  dark: "#1E293B",
  "dark-gray": "#0F172A",
  gray: "#68768A",
  gray2: "#EEF1F9",
  "dark-light": "#CBD5E1",
};

export const hexToRGB = (hex, alpha) => {
  var r = parseInt(hex.slice(1, 3), 16),
    g = parseInt(hex.slice(3, 5), 16),
    b = parseInt(hex.slice(5, 7), 16);

  if (alpha) {
    return "rgba(" + r + ", " + g + ", " + b + ", " + alpha + ")";
  } else {
    return "rgb(" + r + ", " + g + ", " + b + ")";
  }
};

export const topFilterLists = [
  {
    name: "Inbox",
    value: "all",
    icon: "uil:image-v",
  },
  {
    name: "Starred",
    value: "fav",
    icon: "heroicons:star",
  },
  {
    name: "Sent",
    value: "sent",
    icon: "heroicons-outline:paper-airplane",
  },

  {
    name: "Drafts",
    value: "drafts",
    icon: "heroicons-outline:pencil-alt",
  },
  {
    name: "Spam",
    value: "spam",
    icon: "heroicons:information-circle",
  },
  {
    name: "Trash",
    value: "trash",
    icon: "heroicons:trash",
  },
];

export const bottomFilterLists = [
  {
    name: "personal",
    value: "personal",
    icon: "heroicons:chevron-double-right",
  },
  {
    name: "Social",
    value: "social",
    icon: "heroicons:chevron-double-right",
  },
  {
    name: "Promotions",
    value: "promotions",
    icon: "heroicons:chevron-double-right",
  },
  {
    name: "Business",
    value: "business",
    icon: "heroicons:chevron-double-right",
  },
];

import meetsImage1 from "@/assets/images/svg/sk.svg";
import meetsImage2 from "@/assets/images/svg/path.svg";
import meetsImage3 from "@/assets/images/svg/dc.svg";
import meetsImage4 from "@/assets/images/svg/sk.svg";

export const meets = [
  {
    img: meetsImage1,
    title: "Meeting with client",
    date: "01 Nov 2021",
    meet: "Zoom meeting",
  },
  {
    img: meetsImage2,
    title: "Design meeting (team)",
    date: "01 Nov 2021",
    meet: "Skyp meeting",
  },
  {
    img: meetsImage3,
    title: "Background research",
    date: "01 Nov 2021",
    meet: "Google meeting",
  },
  {
    img: meetsImage4,
    title: "Meeting with client",
    date: "01 Nov 2021",
    meet: "Zoom meeting",
  },
];
import file1Img from "@/assets/images/icon/file-1.svg";
import file2Img from "@/assets/images/icon/pdf-1.svg";
import file3Img from "@/assets/images/icon/zip-1.svg";
import simulationPdf from "@/assets/images/pdfFiles/simulation.pdf";
import cvPdf from "@/assets/images/pdfFiles/CVSlimjebri.pdf";

import conge from "@/assets/images/pdfFiles/feuilledeconge.pdf";
import autorisation from "@/assets/images/pdfFiles/Bondautorisation.pdf";

export const files = [
  {
    img: file2Img,
    title: "Feuille de congé.pdf",
    date: "13 Mars 2024",
    pdfUrl: conge,
  },

  {
    img: file2Img,
    title: "Bon d'autorisation.pdf",
    date: "13 Mars 2024",
    pdfUrl: autorisation,
  },
  // {
  //   img: file1Img,
  //   title: "Dashboard.fig",
  //   date: "06 June 2021 / 155MB",
  // },
  // {
  //   img: file2Img,
  //   title: "Ecommerce.pdf",
  //   date: "06 June 2021 / 155MB",
  // },
  // {
  //   img: file3Img,
  //   title: "Job portal_app.zip",
  //   date: "06 June 2021 / 155MB",
  // },
];

// ecommarce data

import blackJumper from "@/assets/images/e-commerce/product-card/classical-black-tshirt.png";
import blackTshirt from "@/assets/images/e-commerce/product-card/black-t-shirt.png";
import checkShirt from "@/assets/images/e-commerce/product-card/check-shirt.png";
import grayJumper from "@/assets/images/e-commerce/product-card/gray-jumper.png";
import grayTshirt from "@/assets/images/e-commerce/product-card/gray-t-shirt.png";
import pinkBlazer from "@/assets/images/e-commerce/product-card/pink-blazer.png";
import redTshirt from "@/assets/images/e-commerce/product-card/red-t-shirt.png";
import yellowFrok from "@/assets/images/e-commerce/product-card/yellow-frok.png";
import yellowJumper from "@/assets/images/e-commerce/product-card/yellow-jumper.png";

export const products = [
  {
    img: blackJumper,
    category: "men",
    name: "Classical Black T-Shirt Classical Black T-Shirt",
    subtitle: "The best cotton black branded shirt.",
    desc: "The best cotton black branded shirt. The best cotton black branded shirt. The best cotton black branded shirt. The best cotton black branded shirt. The best cotton black branded shirt.",
    rating: "4.8",
    price: 489,
    oldPrice: "$700",
    percent: "40%",
    brand: "apple",
  },
  {
    img: blackTshirt,
    category: "men",
    name: "Classical Black T-Shirt",
    subtitle: "The best cotton black branded shirt.",
    desc: "The best cotton black branded shirt",
    rating: "4.8",
    price: 20,
    oldPrice: "$700",
    percent: "40%",
    brand: "apex",
  },
  {
    img: checkShirt,
    category: "women",
    name: "Classical Black T-Shirt",
    subtitle: "The best cotton black branded shirt.",
    desc: "The best cotton black branded shirt",
    rating: "4.8",
    price: 120,
    oldPrice: "$700",
    percent: "40%",
    brand: "easy",
  },
  {
    img: grayJumper,
    category: "women",
    name: "Classical Black T-Shirt",
    subtitle: "The best cotton black branded shirt.",
    desc: "The best cotton black branded shirt",
    rating: "4.8",
    price: 70,
    oldPrice: "$700",
    percent: "40%",
    brand: "pixel",
  },
  {
    img: grayTshirt,
    category: "baby",
    name: "Classical Black T-Shirt",
    subtitle: "The best cotton black branded shirt.",
    desc: "The best cotton black branded shirt",
    rating: "4.8",
    price: 30,
    oldPrice: "$700",
    percent: "40%",
    brand: "apex",
  },
  {
    img: pinkBlazer,
    category: "women",
    name: "Classical Black T-Shirt",
    subtitle: "The best cotton black branded shirt.",
    desc: "The best cotton black branded shirt",
    rating: "4.8",
    price: 40,
    oldPrice: "$700",
    percent: "40%",
    brand: "apple",
  },
  {
    img: redTshirt,
    category: "women",
    name: "Classical Black T-Shirt",
    subtitle: "The best cotton black branded shirt.",
    desc: "The best cotton black branded shirt",
    rating: "4.8",
    price: 90,
    oldPrice: "$700",
    percent: "40%",
    brand: "easy",
  },
  {
    img: yellowFrok,
    category: "women",
    name: "Classical Black T-Shirt",
    subtitle: "The best cotton black branded shirt.",
    desc: "The best cotton black branded shirt",
    rating: "4.8",
    price: 80,
    oldPrice: "$700",
    percent: "40%",
    brand: "pixel",
  },
  {
    img: yellowJumper,
    category: "furniture",
    name: "Classical Black T-Shirt",
    subtitle: "The best cotton black branded shirt.",
    desc: "The best cotton black branded shirt",
    rating: "4.8",
    price: 20,
    oldPrice: "$700",
    percent: "40%",
    brand: "samsung",
  },
];

export const categories = [
  { label: "All", value: "all", count: "9724" },
  { label: "Men", value: "men", count: "1312" },
  { label: "Women", value: "women", count: "3752" },
  { label: "Child", value: "child", count: "985" },
  { label: "Baby", value: "baby", count: "745" },
  { label: "Footwear", value: "footwear", count: "1280" },
  { label: "Furniture", value: "furniture", count: "820" },
  { label: "Mobile", value: "mobile", count: "2460" },
];

export const brands = [
  { label: "Apple", value: "apple", count: "9724" },
  { label: "Apex", value: "apex", count: "1312" },
  { label: "Easy", value: "easy", count: "3752" },
  { label: "Pixel", value: "pixel", count: "985" },
  { label: "Samsung", value: "samsung", count: "2460" },
];

export const price = [
  {
    label: "$0 - $199",
    value: {
      min: 0,
      max: 199,
    },
    count: "9724",
  },
  {
    label: "$200 - $449",
    value: {
      min: 200,
      max: 499,
    },
    count: "1312",
  },
  {
    label: "$450 - $599",
    value: {
      min: 450,
      max: 599,
    },
    count: "3752",
  },
  {
    label: "$600 - $799",
    value: {
      min: 600,
      max: 799,
    },
    count: "985",
  },
  {
    label: "$800 & Above",
    value: {
      min: 800,
      max: 1000,
    },
    count: "745",
  },
];

export const ratings = [
  { name: 5, value: 5, count: "9724" },
  { name: 4, value: 4, count: "1312" },
  { name: 3, value: 3, count: "3752" },
  { name: 2, value: 2, count: "985" },
  { name: 1, value: 1, count: "2460" },
];

export const selectOptions = [
  {
    value: "option1",
    label: "Option 1",
  },
  {
    value: "option2",
    label: "Option 2",
  },
  {
    value: "option3",
    label: "Option 3",
  },
];
export const selectCategory = [
  {
    value: "option1",
    label: "Top Rated",
  },
  {
    value: "option2",
    label: "Option 2",
  },
  {
    value: "option3",
    label: "Option 3",
  },
];

import bkash from "@/assets/images/e-commerce/cart-icon/bkash.png";
import fatoorah from "@/assets/images/e-commerce/cart-icon/fatoorah.png";
import instamojo from "@/assets/images/e-commerce/cart-icon/instamojo.png";
import iyzco from "@/assets/images/e-commerce/cart-icon/iyzco.png";
import nagad from "@/assets/images/e-commerce/cart-icon/nagad.png";
import ngenious from "@/assets/images/e-commerce/cart-icon/ngenious.png";
import payfast from "@/assets/images/e-commerce/cart-icon/payfast.png";
import payku from "@/assets/images/e-commerce/cart-icon/payku.png";
import paypal from "@/assets/images/e-commerce/cart-icon/paypal.png";
import paytm from "@/assets/images/e-commerce/cart-icon/paytm.png";
import razorpay from "@/assets/images/e-commerce/cart-icon/razorpay.png";
import ssl from "@/assets/images/e-commerce/cart-icon/ssl.png";
import stripe from "@/assets/images/e-commerce/cart-icon/stripe.png";
import truck from "@/assets/images/e-commerce/cart-icon/truck.png";
import vougepay from "@/assets/images/e-commerce/cart-icon/vougepay.png";

export const payments = [
  {
    img: bkash,
    value: "bkash",
  },
  {
    img: fatoorah,
    value: "fatoorah",
  },
  {
    img: instamojo,
    value: "instamojo",
  },
  {
    img: iyzco,
    value: "iyzco",
  },
  {
    img: nagad,
    value: "nagad",
  },
  {
    img: ngenious,
    value: "ngenious",
  },

  {
    img: payfast,
    value: "payfast",
  },
  {
    img: payku,
    value: "payku",
  },
  {
    img: paypal,
    value: "paypal",
  },
  {
    img: paytm,
    value: "paytm",
  },
  {
    img: razorpay,
    value: "razorpay",
  },
  {
    img: ssl,
    value: "ssl",
  },
  {
    img: stripe,
    value: "stripe",
  },
  {
    img: truck,
    value: "truck",
  },
  {
    img: vougepay,
    value: "vougepay",
  },
];

export const fieldsLabels = [
  {
    label: "Matricule",
    type: "text",
    fieldName: "Matricule",
  },
  {
    label: "Nom et Prènom",
    type: "text",
    fieldName: "FullName",
  },
  {
    label: "Situation Familiale",
    type: "select",
    fieldName: "SituationFamiliale",
    options: [
      { value: "célibataire", label: "célibataire" },
      { value: "marié(e)", label: "marié(e)" },
      { value: "veuf(ve)", label: "veuf(ve)" },
      { value: "divorcé(e)", label: "divorcé(e)" },
    ],
  },
  {
    label: "Genre",
    type: "select",
    fieldName: "Genre",
    options: [
      { value: "M", label: "M" },
      { value: "F", label: "F" },
    ],
  },
  {
    label: "CIN",
    type: "text",
    fieldName: "Cin",
  },
  {
    label: "Date de Naissance",
    type: "date",
    fieldName: "DateNaissance",
  },
  {
    label: "Lieu de Naissance",
    type: "text",
    fieldName: "LieuNaissance",
  },
  {
    label: "Spécialité",
    type: "text",
    fieldName: "Specialite",
  },
  {
    label: "Nombre des enfants",
    type: "number",
    fieldName: "NbrEnfants",
  },
  {
    label: "Solde de congé",
    type: "number",
    fieldName: "SoldeConge",
  },
  {
    label: "Cnss",
    type: "text",
    fieldName: "Cnss",
  },
  {
    label: "Assurance",
    type: "text",
    fieldName: "Assurance",
  },
  {
    label: "Email personnel",
    type: "email",
    fieldName: "EmailPerso",
  },
  {
    label: "Email professionnel",
    type: "email",
    fieldName: "EmailPro",
  },
  {
    label: "Numéro de téléphone personnelle",
    type: "number",
    fieldName: "TelPerso",
  },
  {
    label: "Numéro de téléphone professionnel",
    type: "number",
    fieldName: "TelPro",
  },
  {
    label: "Adresse",
    type: "text",
    fieldName: "Adresse",
  },
  {
    label: "Code postal",
    type: "number",
    fieldName: "CodePostal",
  },

  // {
  //   label: "Titre",
  //   type: "text",
  //   fieldName: "Titre",
  // },

  {
    label: "Titre",
    type: "select",
    fieldName: "Titre",
    options: [
      {
        value: "Directeur des productions",
        label: "Directeur des productions",
      },
      {
        value: "Ingénieur Efficacité énergétique",
        label: "Ingénieur Efficacité énergétique",
      },
      { value: "Directeur Technique", label: "Directeur Technique" },

      {
        value: "Responsable Administratif && Management QHSE",
        label: "Responsable Administratif && Management QHSE",
      },

      {
        value: "Directrice Des Ressources Humaines",
        label: "Directrice Des Ressources Humaines",
      },

      { value: "Développeur", label: "Développeur" },

      { value: "Manager BACK OFFICE", label: "Manager BACK OFFICE" },

      { value: "Comptable && Finance", label: "Comptable && Finance" },

      { value: "Technicienne de surface", label: "Technicienne de surface" },

      { value: "COURSIER", label: "COURSIER" },

      { value: "Community Manager", label: "Community Manager" },

      {
        value: "Assistante Administrative",
        label: "Assistante Administrative",
      },

      { value: "Data Analyst", label: "Data Analyst" },

      { value: "Chargée Conformité CEE", label: "Chargée Conformité CEE" },

      { value: "Chargé Paie && Saisie", label: "Chargé Paie && Saisie" },

      {
        value: "Chargée Ressources Humaines",
        label: "Chargée Ressources Humaines",
      },

      {
        value: "Responsable Comptable && Financier",
        label: "Responsable Comptable && Financier",
      },

      {
        value: "Chargée Contrôle && Statistique",
        label: "Chargée Contrôle && Statistique",
      },

      { value: "Chargée Service Généraux", label: "Chargée Service Généraux" },

      { value: "Gérant", label: "Gérant" },

      { value: "Directeur Général", label: "Directeur Général" },

      { value: "Manager", label: "Manager" },

      { value: "Teamleader", label: "Teamleader" },

      { value: "Stagiaire", label: "Stagiaire" },
      { value: "Assistante De Direction", label: "Assistante De Direction" },
      {
        value: "Administrateur Réseaux et Systèmes",
        label: "Administrateur Réseaux et Systèmes",
      },
    ],
  },

  {
    label: "Poste",
    type: "select",
    fieldName: "Poste",
    options: [
      { value: "Responsable", label: "Responsable" },
      { value: "Manager", label: "Manager" },
      { value: "Teamleader", label: "Teamleader" },
      { value: "Collaborateur", label: "Collaborateur" },
    ],
  },
  {
    label: "Chef de famille",
    type: "select",
    fieldName: "ChefFamille",
    options: [
      { value: "0", label: "NON" },
      { value: "1", label: "OUI" },
    ],
  },
  {
    label: "Département",
    type: "select",
    fieldName: "Departement",
    options: [
      { value: "Systèmes Informatiques", label: "Systèmes Informatiques" },
      { value: "Ressources Humaines", label: "Ressources Humaines" },
      { value: "MQHSES", label: "MQHSES" },
      { value: "Back Office", label: "Back Office" },
      { value: "Comptabilité et Finance", label: "Comptabilité et Finance" },
      { value: "Technique", label: "Technique" },
    ],
  },
  {
    label: "Niveau d'étude",
    type: "select",
    fieldName: "NiveauEtude",
    options: [
      { value: "INF BAC", label: "INF BAC" },
      { value: "BAC", label: "BAC" },
      { value: "BAC+1", label: "BAC+1" },
      { value: "BAC+2", label: "BAC+2" },
      { value: "BAC+3", label: "BAC+3" },
      { value: "BAC+4", label: "BAC+4" },
      { value: "BAC+5", label: "BAC+5" },
      { value: "BAC+6", label: "BAC+6" },
      { value: "BAC+7", label: "BAC+7" },
      { value: "BAC+8", label: "BAC+8" },
      { value: "BAC+9", label: "BAC+9" },
      { value: "BAC+10", label: "BAC+10" },
      { value: "BAC+11", label: "BAC+11" },
      { value: "BAC+12", label: "BAC+12" },
    ],
  },
  {
    label: "Planification",
    type: "select",
    fieldName: "Planification",
    options: [
      { value: "JOUR", label: "JOUR" },
      { value: "NUIT", label: "NUIT" },
    ],
  },

  {
    label: "Date d'Embauche",
    type: "date",
    fieldName: "DateEmbauche",
  },

  {
    label: "Activité",
    type: "select",
    fieldName: "Activite",
    options: [
      { value: "GLOBALENR", label: "GLOBALENR" },
      { value: "AUTRE", label: "AUTRE" },
    ],
  },
];

export const infoBancairesFields = [
  {
    label: "Banque",
    type: "text",
    fieldName: "Banque",
  },
  {
    label: "Le Rib",
    type: "text",
    fieldName: "Rib",
  },
];

export const contratFields = [
  {
    label: "Type de contrat",
    type: "select",
    fieldName: "TypeContrat",
    options: [
      { value: "CIVP", label: "CIVP" },
      { value: "CDI", label: "CDI" },
      { value: "CDD", label: "CDD" },
      { value: "Non Déclaré", label: "Non Déclaré" },
    ],
  },
  {
    label: "Le Salaire",
    type: "number",
    fieldName: "Salaire",
  },
  {
    label: "Date de début",
    type: "date",
    fieldName: "DateDeb",
  },
  {
    label: "Date de fin",
    type: "date",
    fieldName: "DateFin",
  },
];

export const situationFamilialeOptions = [
  { value: "célibataire", label: "Célibataire" },
  { value: "marié(e)", label: "Marié(e)" },
  { value: "veuf(ve)", label: "Veuf(ve)" },
  { value: "divorcé(e)", label: "Divorcé(e)" },
];

export const genreOptions = [
  { value: "M", label: "M" },
  { value: "F", label: "F" },
];

export const niveauOptions = [
  { value: "INF BAC", label: "INF BAC" },
  { value: "BAC", label: "BAC" },
  { value: "BAC+1", label: "BAC+1" },
  { value: "BAC+2", label: "BAC+2" },
  { value: "BAC+3", label: "BAC+3" },
  { value: "BAC+4", label: "BAC+4" },
  { value: "BAC+5", label: "BAC+5" },
  { value: "BAC+6", label: "BAC+6" },
  { value: "BAC+7", label: "BAC+7" },
  { value: "BAC+8", label: "BAC+8" },
  { value: "BAC+9", label: "BAC+9" },
  { value: "BAC+10", label: "BAC+10" },
  { value: "BAC+11", label: "BAC+11" },
  { value: "BAC+12", label: "BAC+12" },
];

export const chefOptions = [
  { value: "0", label: "NON" },
  { value: "1", label: "OUI" },
];
export const posteOptions = [
  { value: "Responsable", label: "Responsable" },
  { value: "Manager", label: "Manager" },
  { value: "Teamleader", label: "Teamleader" },
  { value: "Collaborateur", label: "Collaborateur" },
];

export const departementOptions = [
  { value: "Systèmes Informatiques", label: "Systèmes Informatiques" },
  { value: "Ressources Humaines", label: "Ressources Humaines" },
  { value: "MQHSES", label: "MQHSES" },
  { value: "Back Office", label: "Back Office" },
  { value: "Comptabilité et Finance", label: "Comptabilité et Finance" },
  { value: "Technique", label: "Technique" },

  ,
];

export const planificationOptions = [
  { value: "JOUR", label: "JOUR" },
  { value: "NUIT", label: "NUIT" },
];

export const activiteOptions = [
  { value: "GLOBALENR", label: "GLOBALENR" },
  { value: "AUTRE", label: "AUTRE" },
];

export const statusOptions = [
  { value: "0", label: "INACTIVE" },
  { value: "1", label: "ACTIVE" },
];

export const titreOptions = [
  {
    value: "Directeur des productions",
    label: "Directeur des productions",
  },
  {
    value: "Ingénieur Efficacité énergétique",
    label: "Ingénieur Efficacité énergétique",
  },
  { value: "Directeur Technique", label: "Directeur Technique" },

  {
    value: "Responsable Administratif && Management QHSE",
    label: "Responsable Administratif && Management QHSE",
  },

  {
    value: "Directrice Des Ressources Humaines",
    label: "Directrice Des Ressources Humaines",
  },

  { value: "Développeur", label: "Développeur" },

  { value: "Manager BACK OFFICE", label: "Manager BACK OFFICE" },

  { value: "Comptable && Finance", label: "Comptable && Finance" },

  { value: "Technicienne de surface", label: "Technicienne de surface" },

  { value: "COURSIER", label: "COURSIER" },

  { value: "Community Manager", label: "Community Manager" },

  {
    value: "Assistante Administrative",
    label: "Assistante Administrative",
  },

  { value: "Data Analyst", label: "Data Analyst" },

  { value: "Chargée Conformité CEE", label: "Chargée Conformité CEE" },

  { value: "Chargé Paie && Saisie", label: "Chargé Paie && Saisie" },

  {
    value: "Chargée Ressources Humaines",
    label: "Chargée Ressources Humaines",
  },

  {
    value: "Responsable Comptable && Financier",
    label: "Responsable Comptable && Financier",
  },

  {
    value: "Chargée Contrôle && Statistique",
    label: "Chargée Contrôle && Statistique",
  },

  { value: "Chargée Service Généraux", label: "Chargée Service Généraux" },

  { value: "Gérant", label: "Gérant" },

  { value: "Directeur Général", label: "Directeur Général" },

  { value: "Manager", label: "Manager" },

  { value: "Teamleader", label: "Teamleader" },

  { value: "Stagiaire", label: "Stagiaire" },
  { value: "Assistante De Direction", label: "Assistante De Direction" },
  {
    value: "Administrateur Réseaux et Systèmes",
    label: "Administrateur Réseaux et Systèmes",
  },
];
