import React, { useMemo, useState } from "react";
import Card from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";
import Button from "@/components/ui/Button";
import Tooltip from "@/components/ui/Tooltip";
import {
  useTable,
  useSortBy,
  useGlobalFilter,
  usePagination,
} from "react-table";
import GlobalFilter from "../../table/react-tables/GlobalFilter";
import {
  useDownloadContractPDFMutation,
  useGetContratInfoQuery,
} from "@/store/api/contratApi/contratInfoApiSlice";
import pdfIcon from "@/assets/images/logo/pdf-icon.jpg";
import { baseUrlDownload } from "@/store/api/apiSlice";
import UpdateContrat from "./updateContrat";

const Contrat = ({ title = "Contrat" }) => {
  const {
    data: apiData,
    isError,
    isLoading,
    refetch,
  } = useGetContratInfoQuery();
  const [getMatriculeContractFile] = useDownloadContractPDFMutation();
  const handleUpdateSuccess = () => { refetch(); };
  const [typeContratFilter, setTypeContratFilter] = useState("");
  const [statusContratFilter, setStatusContratFilter] = useState("");

  const actionColumn = {
    Header: "Action",
    accessor: "action",
    Cell: (row) => (
      <div className="flex space-x-3 rtl:space-x-reverse">
        <Tooltip content="Modifier le contrat">
          <UpdateContrat
            matricule={row.row.values.Matricule}
            onUpdateSuccess={handleUpdateSuccess}
            buttonClassName="bg-blue-100 text-blue-600 rounded-full p-2 shadow hover:bg-blue-200 transition"
            icon={<Icon icon="heroicons-outline:pencil-alt" className="text-lg" />}
          />
        </Tooltip>
      </div>
    ),
  };

  const usersDataColumn =
    apiData &&
    Object.keys(apiData[0]).map((key) => ({
      title: key.charAt(0).toUpperCase() + key.slice(1),
      dataIndex: key,
      key: key,
    }));

  const getStatusClassName = (status) => {
    switch (status) {
      case "TERMINER":
        return "bg-green-100 text-green-600 px-3 py-1 rounded-full font-semibold text-xs shadow";
      case "ACTUEL":
        return "bg-blue-100 text-blue-600 px-3 py-1 rounded-full font-semibold text-xs shadow";
      case "VIDE":
        return "bg-gray-100 text-gray-500 px-3 py-1 rounded-full font-semibold text-xs shadow";
      default:
        return "bg-gray-100 text-gray-500 px-3 py-1 rounded-full font-semibold text-xs shadow";
    }
  };

  const tableColumns =
    usersDataColumn &&
    usersDataColumn.map((column) => {
      return {
        Header: column.title,
        accessor: column.dataIndex,
        Cell: ({ cell: { value, row } }) => {
          const statusColumns = ["StatusContrat", "StatusContrat1", "StatusContrat2"];
          const isStatusColumn = statusColumns.includes(column.dataIndex);
          return isStatusColumn ? (
            <span className={getStatusClassName(value)}>{value}</span>
          ) : (
            <span>{value}</span>
          );
        },
      };
    });
  tableColumns?.push(actionColumn);

  const columns = useMemo(() => tableColumns || [], [apiData]);
  const data = useMemo(() => {
    if (!apiData) return [];
    return apiData.filter(item => {
      const typeMatches = typeContratFilter ? item.TypeContrat === typeContratFilter : true;
      const statusMatches = statusContratFilter ? item.StatusContrat === statusContratFilter : true;
      return typeMatches && statusMatches;
    });
  }, [apiData, typeContratFilter, statusContratFilter]);

  const tableInstance = useTable(
    { columns, data, initialState: { pageSize: 6 } },
    useGlobalFilter,
    useSortBy,
    usePagination
  );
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
  } = tableInstance;
  const { globalFilter, pageIndex, pageSize } = state;
  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error loading contracts</div>;

  return (
    <div className="max-w-7xl mx-auto px-2 md:px-6 py-6">
      {/* Header moderne */}
      <div className="rounded-2xl shadow-lg bg-gradient-to-r from-blue-500 via-blue-400 to-green-400 p-6 mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="bg-white bg-opacity-80 rounded-full p-3 shadow">
            <Icon icon="heroicons-outline:document-text" className="text-3xl text-blue-500" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-white drop-shadow">Gestion des contrats</h1>
            <p className="text-white text-opacity-90 mt-1">Visualisez, filtrez et gérez les contrats de travail de vos collaborateurs.</p>
          </div>
        </div>
        <Button className="bg-white bg-opacity-90 hover:bg-blue-100 text-blue-600 font-semibold rounded-xl shadow px-6 py-2 flex items-center gap-2 transition">
          <Icon icon="heroicons-outline:plus-circle" className="text-lg" />
          Nouveau contrat
        </Button>
      </div>
      {/* Carte principale */}
      <Card className="rounded-2xl shadow-xl border-0">
        {/* Filtres */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="relative">
              <Icon icon="heroicons-outline:filter" className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-400 text-lg" />
              <select
                className="form-control py-2 pl-10 pr-4 rounded-xl shadow border-0 bg-blue-50 text-blue-700 font-medium focus:ring-2 focus:ring-blue-300 transition w-48"
                value={typeContratFilter}
                onChange={(e) => setTypeContratFilter(e.target.value)}
              >
                <option value="">Tous les types de contrat</option>
                <option value="CIVP">CIVP</option>
                <option value="CIVP 2">CIVP 2</option>
                <option value="CDI">CDI</option>
                <option value="CDD">CDD</option>
                <option value="Non Déclaré">Non Déclaré</option>
              </select>
            </div>
            <div className="relative">
              <Icon icon="heroicons-outline:adjustments" className="absolute left-3 top-1/2 -translate-y-1/2 text-green-400 text-lg" />
              <select
                className="form-control py-2 pl-10 pr-4 rounded-xl shadow border-0 bg-green-50 text-green-700 font-medium focus:ring-2 focus:ring-green-300 transition w-56"
                value={statusContratFilter}
                onChange={(e) => setStatusContratFilter(e.target.value)}
              >
                <option value="">Tous les statuts de contrat</option>
                <option value="ACTUEL">ACTUEL</option>
                <option value="TERMINER">TERMINER</option>
              </select>
            </div>
          </div>
          <div className="w-full md:w-auto">
            <GlobalFilter
              placeholder="Rechercher"
              filter={globalFilter}
              setFilter={setGlobalFilter}
              className="rounded-xl shadow border-0 bg-white"
            />
          </div>
        </div>
        {/* Tableau */}
        <div className="overflow-x-auto -mx-2">
          <div className="inline-block min-w-full align-middle">
            <div className="overflow-hidden rounded-2xl shadow">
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
                          scope="col"
                          className="table-th px-4 py-3 text-left font-semibold text-sm tracking-wide select-none"
                        >
                          <div className="flex items-center gap-1">
                            {column.render("Header")}
                            <span>
                              {column.isSorted
                                ? column.isSortedDesc
                                  ? <Icon icon="heroicons-outline:chevron-down" className="inline text-white text-xs" />
                                  : <Icon icon="heroicons-outline:chevron-up" className="inline text-white text-xs" />
                                : ""}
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
                          <td {...cell.getCellProps()} className="table-td px-4 py-2 align-middle text-sm">
                            {cell.render("Cell")}
                          </td>
                        ))}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        {/* Pagination */}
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

export default Contrat;
