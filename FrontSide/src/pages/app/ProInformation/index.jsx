import React, { useState, useMemo, useEffect } from "react";
import { Link } from "react-router-dom";
import Card from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";
import Tooltip from "@/components/ui/Tooltip";
import {
  useTable,
  useRowSelect,
  useSortBy,
  useGlobalFilter,
  usePagination,
} from "react-table";
import GlobalFilter from "../../table/react-tables/GlobalFilter";
import { useGetUserInfoQuery } from "@/store/api/usersInfoApi/userInfoApiSlice";
import UpdateNewUserInfo from "./UpdateNewUserInfo";
import DeleteUser from "./DeleteUser";
import AddUser from "./AddUser";
import SplitDropdown from "@/components/ui/Split-dropdown";
import useArrayBufferToBase64 from "@/customHooks/bufferImage";
import avatar from "@/assets/images/avatar/av-7.jpg";
import { TokenItem } from "@/store/TokenItem";
import axios from "axios";
import { useGetAllKpiQuery } from "@/store/api/kpiApiSlice";

const IndeterminateCheckbox = React.forwardRef(
  ({ indeterminate, ...rest }, ref) => {
    const defaultRef = React.useRef();
    const resolvedRef = ref || defaultRef;

    useEffect(() => {
      resolvedRef.current.indeterminate = indeterminate;
    }, [resolvedRef, indeterminate]);

    return (
      <input
        type="checkbox"
        ref={resolvedRef}
        {...rest}
        className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
      />
    );
  }
);

const ProfessionalInformation = () => {
  const {
    data: usersData,
    isLoading,
    isError,
    error,
    isSuccess,
    refetch,
  } = useGetUserInfoQuery();

  const { data: kpiData } = useGetAllKpiQuery();

  const [selectedItem, setSelectedItem] = useState(null);
  const [selectedDepartment, setSelectedDepartment] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState(null);

  const handleItemClick = (itemValue) => setSelectedItem(itemValue);
  const handleDepartmentClick = (departmentValue) => setSelectedDepartment(departmentValue);
  const handleStatusClick = (statusValue) => setSelectedStatus(statusValue);

  const dropdownItems = [
    { label: "Tous les Postes", value: "Tous" },
    { label: "Directeur des productions", value: "Directeur des productions" },
    { label: "Ingénieur Efficacité énergétique", value: "Ingénieur Efficacité énergétique" },
    { label: "Directeur Technique", value: "Directeur Technique" },
    { label: "Responsable Administratif && Management QHSE", value: "Responsable Administratif && Management QHSE" },
    { label: "Directrice Des Ressources Humaines", value: "Directrice Des Ressources Humaines" },
    { label: "Développeur", value: "Développeur" },
    { label: "Manager BACK OFFICE", value: "Manager BACK OFFICE" },
    { label: "Comptable && Finance", value: "Comptable && Finance" },
    { label: "Technicienne de surface", value: "Technicienne de surface" },
    { label: "COURSIER", value: "COURSIER" },
    { label: "Community Manager", value: "Community Manager" },
    { label: "Assistante Administrative", value: "Assistante Administrative" },
    { label: "Data Analyst", value: "Data Analyst" },
    { label: "Chargée Conformité CEE", value: "Chargée Conformité CEE" },
    { label: "Chargé Paie && Saisie", value: "Chargé Paie && Saisie" },
    { label: "Responsable Comptable && Financier", value: "Responsable Comptable && Financier" },
    { label: "Chargée Contrôle && Statistique", value: "Chargée Contrôle && Statistique" },
    { label: "Chargée Service Généraux", value: "Chargée Service Généraux" },
    { label: "Manager", value: "Manager" },
    { label: "Teamleader", value: "Teamleader" },
    { label: "Stagiaire", value: "Stagiaire" },
    { label: "Chargée Ressources Humaines", value: "Chargée Ressources Humaines" },
    { label: "Gérant", value: "Gérant" },
    { label: "Directeur Général", value: "Directeur Général" },
    { label: "Assistante De Direction", value: "Assistante De Direction" },
  ];

  const dropdownItemss = [
    { label: "Tous les Départements", value: "Tous" },
    { label: "Systèmes Informatiques", value: "Systèmes Informatiques" },
    { label: "Ressources Humaines", value: "Ressources Humaines" },
    { label: "MQHSES", value: "MQHSES" },
    { label: "Back Office", value: "Back Office" },
    { label: "Comptabilité et Finance", value: "Comptabilité et Finance" },
    { label: "Technique", value: "Technique" },
  ];

  const dropdownItemsss = [
    { label: "Tous les Statuts", value: "Tous" },
    { label: "ACTIF", value: 1 },
    { label: "INACTIF", value: 0 },
  ];

  const filteredData = useMemo(() => {
    if (!usersData) return [];
    return usersData.filter((user) => {
      const matchPoste = !selectedItem || selectedItem.value === "Tous" || user.Titre === selectedItem.label;
      const matchDepartment = !selectedDepartment || selectedDepartment.value === "Tous" || user.Departement === selectedDepartment.label;
      const matchStatus = !selectedStatus || selectedStatus.value === "Tous" || user.Status === selectedStatus.value;
      return matchPoste && matchDepartment && matchStatus;
    });
  }, [usersData, selectedItem, selectedDepartment, selectedStatus]);

  const handleUpdateSuccess = () => refetch();

  const handleExportButtonClick = () => {
    axios({
      url: "http://erp.globalenr.com:3001/RH/Employee/exportAllEmployees",
      method: "GET",
      responseType: "blob",
      headers: { Authorization: `Bearer ${TokenItem()}` },
    }).then((response) => {
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "employees.xlsx");
      document.body.appendChild(link);
      link.click();
    });
  };

  const actionColumn = {
    Header: "Actions",
    accessor: "action",
    Cell: ({ row }) => (
      <div className="flex space-x-3">
        <Tooltip content="Voir Profil" placement="top" arrow animation="shift-away">
          <Link to={`/profile/${row.values.Matricule}`} className="p-2 text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 transition-colors">
            <Icon icon="heroicons:eye" className="w-5 h-5" />
          </Link>
        </Tooltip>
        <UpdateNewUserInfo
          matricule={row.values.Matricule}
          onUpdateSuccess={handleUpdateSuccess}
        />
        <DeleteUser
          employee={row.values.Matricule}
          onDeleteSuccess={handleUpdateSuccess}
        />
      </div>
    ),
  };

  const usersDataColumn = usersData && Object.keys(usersData[0]).map((key) => ({
    title: key.charAt(0).toUpperCase() + key.slice(1),
    dataIndex: key,
    key: key,
  }));

  // Colonne KPI
  const kpiColumn = {
    Header: "KPI",
    accessor: "kpi",
    Cell: ({ row }) => {
      const matricule = row.original.Matricule;
      const kpi = kpiData?.find(k => k.matricule === matricule);
      const note = kpi?.moyennePonderee !== undefined ? kpi.moyennePonderee : "-";
      return (
        <span className={`inline-block px-3 py-1 rounded-full text-center font-bold ${note !== '-' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-400'}`}>{note}</span>
      );
    }
  };

  const tableColumns = useMemo(
    () =>
      usersDataColumn &&
      usersDataColumn
        .map((column) => {
          if (column.dataIndex === "ImageProfil") {
            return {
              Header: column.title,
              accessor: column.dataIndex,
              Cell: ({ cell }) => {
                const buffer = cell?.value?.data;
                const profileImage = useArrayBufferToBase64(buffer);
                return (
                  <div className="flex justify-center">
                    {cell?.value && profileImage ? (
                      <img
                        src={`data:image/jpeg;base64,${profileImage}`}
                        alt="Profil"
                        className="w-12 h-12 object-cover rounded-full border border-gray-200 dark:border-gray-600"
                      />
                    ) : (
                      <img
                        src={avatar}
                        alt="Profil par défaut"
                        className="w-12 h-12 object-cover rounded-full border border-gray-200 dark:border-gray-600"
                      />
                    )}
                  </div>
                );
              },
            };
          } else if (
            column.dataIndex === "Matricule" ||
            column.dataIndex === "FullName" ||
            column.dataIndex === "Cin" ||
            column.dataIndex === "EmailPro" ||
            column.dataIndex === "TelPro"
          ) {
            return {
              Header: column.title,
              accessor: column.dataIndex,
              Cell: ({ cell }) => <span>{cell?.value}</span>,
            };
          } else if (column.dataIndex === "Status") {
            return {
              Header: column.title,
              accessor: column.dataIndex,
              Cell: ({ cell }) => {
                const statusValue = cell?.value;
                const cellClassName = `inline-block px-3 py-1 rounded-full text-center font-medium ${
                  statusValue === 1
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`;
                return <span className={cellClassName}>{statusValue === 1 ? "ACTIF" : "INACTIF"}</span>;
              },
            };
          }
          return null;
        })
        .filter((column) => column !== null)
        // Ajoute la colonne KPI avant les actions
        .concat([kpiColumn, actionColumn]),
    [usersData, kpiData]
  );

  const columns = useMemo(() => tableColumns || [], [tableColumns]);
  const data = useMemo(() => filteredData, [filteredData]);

  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    page,
    nextPage,
    previousPage,
    canNextPage,
    canPreviousPage,
    pageOptions,
    state,
    gotoPage,
    pageCount,
    setPageSize,
    setGlobalFilter,
    prepareRow,
  } = useTable(
    { columns, data },
    useGlobalFilter,
    useSortBy,
    usePagination,
    useRowSelect,
    (hooks) => {
      hooks.visibleColumns.push((columns) => [
        {
          id: "selection",
          Header: ({ getToggleAllRowsSelectedProps }) => (
            <div>
              <IndeterminateCheckbox {...getToggleAllRowsSelectedProps()} />
            </div>
          ),
          Cell: ({ row }) => (
            <div>
              <IndeterminateCheckbox {...row.getToggleRowSelectedProps()} />
            </div>
          ),
        },
        ...columns,
      ]);
    }
  );

  const { globalFilter, pageIndex, pageSize } = state;

  const paginationBtnClass =
    "h-9 w-9 flex items-center justify-center rounded-full text-sm font-medium text-gray-700 dark:text-gray-200 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed";

  return (
    <div className="max-w-7xl mx-auto px-2 md:px-6 py-6">
      {/* Header premium */}
      <div className="rounded-2xl shadow-lg bg-gradient-to-r from-blue-500 via-blue-400 to-green-400 p-6 mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="bg-white bg-opacity-80 rounded-full p-3 shadow">
            <Icon icon="heroicons-outline:users" className="text-3xl text-blue-500" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-white drop-shadow">Gestion des collaborateurs</h1>
            <p className="text-white text-opacity-90 mt-1">Visualisez, filtrez et gérez les informations professionnelles de vos collaborateurs.</p>
          </div>
        </div>
        <AddUser onAddSuccess={handleUpdateSuccess} className="bg-white bg-opacity-90 hover:bg-blue-100 text-blue-600 font-semibold rounded-xl shadow px-6 py-2 flex items-center gap-2 text-lg transition" icon={<Icon icon="heroicons-outline:user-add" className="w-6 h-6" />} />
      </div>
      {/* Filtres stylisés */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <div className="flex flex-wrap gap-3 w-full md:w-auto">
          <SplitDropdown
            classMenuItems="left-0 w-48 top-[110%]"
            label={<span className="flex items-center gap-2"><Icon icon="heroicons-outline:briefcase" className="w-5 h-5 text-blue-500" />{selectedItem?.label || "Filtre par Poste"}</span>}
            labelClass="bg-blue-50 border-0 text-blue-700 hover:bg-blue-100 px-4 py-2 rounded-full flex items-center gap-2 shadow"
            items={dropdownItems}
            onItemClick={handleItemClick}
          />
          <SplitDropdown
            classMenuItems="left-0 w-48 top-[110%]"
            label={<span className="flex items-center gap-2"><Icon icon="heroicons-outline:office-building" className="w-5 h-5 text-green-500" />{selectedDepartment?.label || "Filtre par Département"}</span>}
            labelClass="bg-green-50 border-0 text-green-700 hover:bg-green-100 px-4 py-2 rounded-full flex items-center gap-2 shadow"
            items={dropdownItemss}
            onItemClick={handleDepartmentClick}
          />
          <SplitDropdown
            classMenuItems="left-0 w-48 top-[110%]"
            label={<span className="flex items-center gap-2"><Icon icon="heroicons-outline:adjustments" className="w-5 h-5 text-cyan-500" />{selectedStatus?.label || "Filtre par Statut"}</span>}
            labelClass="bg-cyan-50 border-0 text-cyan-700 hover:bg-cyan-100 px-4 py-2 rounded-full flex items-center gap-2 shadow"
            items={dropdownItemsss}
            onItemClick={handleStatusClick}
          />
          <Tooltip content="Exporter en Excel" placement="top" arrow animation="shift-away">
            <button
              className="p-2 bg-blue-50 border-0 rounded-full text-blue-700 hover:bg-blue-100 shadow transition-all"
              onClick={handleExportButtonClick}
            >
              <Icon icon="heroicons-outline:arrow-down-tray" className="w-6 h-6" />
            </button>
          </Tooltip>
        </div>
        <GlobalFilter
          filter={globalFilter}
          setFilter={setGlobalFilter}
          placeholder="Rechercher un collaborateur..."
          className="rounded-xl shadow border-0 bg-white"
        />
      </div>
      {/* Table premium */}
      <Card className="rounded-2xl shadow-xl border-0">
        {isLoading && (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500"></div>
          </div>
        )}
        {isError && (
          <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-4 text-center">
            Une erreur est survenue : {error?.message || "Erreur inconnue"}.{" "}
            <button
              onClick={refetch}
              className="underline hover:text-red-900"
            >
              Réessayer
            </button>
          </div>
        )}
        {isSuccess && !isLoading && !isError && (
          <div className="overflow-x-auto rounded-2xl">
            <table
              className="min-w-full divide-y divide-blue-100 table-fixed bg-white"
              {...getTableProps()}
            >
              <thead className="bg-gradient-to-r from-blue-500 to-green-400 text-white">
                {headerGroups.map((headerGroup) => (
                  <tr {...headerGroup.getHeaderGroupProps()}>
                    {headerGroup.headers.map((column) => (
                      <th
                        {...column.getHeaderProps(column.getSortByToggleProps())}
                        className="px-4 py-3 text-left font-semibold text-sm tracking-wide select-none"
                        aria-label={column.isSorted ? `Trié par ${column.render("Header")} ${column.isSortedDesc ? "décroissant" : "croissant"}` : `Trier par ${column.render("Header")}`}
                      >
                        <div className="flex items-center gap-1">
                          {column.render("Header") === "ImageProfil" ? "Photo" :
                           column.render("Header") === "FullName" ? "Nom Complet" :
                           column.render("Header") === "Cin" ? "CIN" :
                           column.render("Header") === "EmailPro" ? "Email Pro" :
                           column.render("Header") === "TelPro" ? "Téléphone Pro" :
                           column.render("Header") === "selection" ? "" :
                           column.render("Header")}
                          <span>
                            {column.isSorted ? (
                              column.isSortedDesc ? (
                                <Icon icon="heroicons-outline:chevron-down" className="inline text-white text-xs" />
                              ) : (
                                <Icon icon="heroicons-outline:chevron-up" className="inline text-white text-xs" />
                              )
                            ) : ""}
                          </span>
                        </div>
                      </th>
                    ))}
                  </tr>
                ))}
              </thead>
              <tbody
                className="bg-white divide-y divide-blue-50"
                {...getTableBodyProps()}
              >
                {page.map((row, idx) => {
                  prepareRow(row);
                  return (
                    <tr
                      {...row.getRowProps()}
                      className={
                        idx % 2 === 0
                          ? "bg-blue-50 hover:bg-blue-100 transition"
                          : "bg-white hover:bg-blue-50 transition"
                      }
                    >
                      {row.cells.map((cell) => (
                        <td
                          {...cell.getCellProps()}
                          className="px-4 py-2 align-middle text-sm"
                        >
                          {cell.render("Cell")}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
        {/* Pagination premium */}
        <div className="flex flex-col md:flex-row md:space-y-0 space-y-5 justify-between mt-6 items-center">
          <div className="flex items-center space-x-3 rtl:space-x-reverse">
            <select
              className="form-control py-2 rounded-xl shadow border-0 bg-blue-50 text-blue-700 font-medium focus:ring-2 focus:ring-blue-300 transition w-28"
              value={pageSize}
              onChange={(e) => setPageSize(Number(e.target.value))}
            >
              {[6, 16, 32].map((pageSize) => (
                <option key={pageSize} value={pageSize}>
                  Afficher {pageSize}
                </option>
              ))}
            </select>
            <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
              Page <span>{pageIndex + 1} sur {pageOptions.length}</span>
            </span>
          </div>
          <ul className="flex items-center space-x-2 rtl:space-x-reverse">
            <li>
              <button
                className={`rounded-full p-2 bg-blue-100 text-blue-600 shadow hover:bg-blue-200 transition ${!canPreviousPage ? "opacity-50 cursor-not-allowed" : ""}`}
                onClick={() => gotoPage(0)}
                disabled={!canPreviousPage}
              >
                <Icon icon="heroicons:chevron-double-left-solid" />
              </button>
            </li>
            <li>
              <button
                className={`rounded-full p-2 bg-blue-100 text-blue-600 shadow hover:bg-blue-200 transition ${!canPreviousPage ? "opacity-50 cursor-not-allowed" : ""}`}
                onClick={() => previousPage()}
                disabled={!canPreviousPage}
              >
                <Icon icon="heroicons:chevron-left-solid" />
              </button>
            </li>
            <li>
              <button
                className={`rounded-full p-2 bg-blue-100 text-blue-600 shadow hover:bg-blue-200 transition ${!canNextPage ? "opacity-50 cursor-not-allowed" : ""}`}
                onClick={() => nextPage()}
                disabled={!canNextPage}
              >
                <Icon icon="heroicons:chevron-right-solid" />
              </button>
            </li>
            <li>
              <button
                className={`rounded-full p-2 bg-blue-100 text-blue-600 shadow hover:bg-blue-200 transition ${!canNextPage ? "opacity-50 cursor-not-allowed" : ""}`}
                onClick={() => gotoPage(pageCount - 1)}
                disabled={!canNextPage}
              >
                <Icon icon="heroicons:chevron-double-right-solid" />
              </button>
            </li>
          </ul>
        </div>
      </Card>
    </div>
  );
};

export default ProfessionalInformation;