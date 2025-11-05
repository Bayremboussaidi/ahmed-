import React, { useMemo } from "react";
import Card from "@/components/ui/Card";
import { Icon } from "@iconify/react";
import {
  useTable,
  useSortBy,
  useGlobalFilter,
  usePagination,
} from "react-table";
import GlobalFilter from "../../table/react-tables/GlobalFilter";
import { useGetGestionUsersInfoQuery } from "@/store/api/gestionUsersApi/gestionUsersInfoApiSlice";
import UpdateUser from "./UpdateUser";

const Users = ({ title = "Gestion Utilisateurs" }) => {
  const {
    data: apiData,
    isError,
    isLoading,
    refetch,
  } = useGetGestionUsersInfoQuery();

  const handleUpdateSuccess = () => {
    refetch();
  };

  const actionColumn = {
    Header: "Action",
    accessor: "action",
    Cell: ({ row }) => (
      <div className="flex space-x-3">
        <UpdateUser
          user={row.values.Matricule}
          onUpdateSuccess={handleUpdateSuccess}
        />
      </div>
    ),
  };

  const usersDataColumn = useMemo(
    () =>
      apiData &&
      Object.keys(apiData[0]).map((key) => ({
        title: key.charAt(0).toUpperCase() + key.slice(1),
        dataIndex: key,
        key: key,
      })),
    [apiData]
  );

  const tableColumns = useMemo(
    () =>
      usersDataColumn &&
      usersDataColumn
        .map((column) => ({
          Header: column.title,
          accessor: column.dataIndex,
          Cell: ({ cell }) => {
            let cellClassName = "px-3 py-1 rounded-full text-center font-medium";
            if (column.dataIndex === "StatusAccount") {
              const value = cell.value;
              cellClassName += value === 1
                ? " bg-green-100 text-green-700"
                : " bg-red-100 text-red-700";
              return <span className={cellClassName}>{value === 1 ? "ACTIVE" : "INACTIVE"}</span>;
            } else if (column.dataIndex === "Password") {
              return <span className={`${cellClassName} bg-blue-100 text-blue-700`}>•••••••••••</span>;
            }
            return <span>{cell.value}</span>;
          },
        }))
        .concat(actionColumn),
    [usersDataColumn]
  );

  const columns = useMemo(() => tableColumns || [], [tableColumns]);
  const data = useMemo(() => apiData || [], [apiData]);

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
    usePagination
  );

  const { globalFilter, pageIndex, pageSize } = state;

  return (
    <div className="max-w-7xl mx-auto px-2 md:px-6 py-6">
      {/* Header premium */}
      <div className="rounded-2xl shadow-lg bg-gradient-to-r from-blue-500 via-blue-400 to-green-400 p-6 mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="bg-white bg-opacity-80 rounded-full p-3 shadow">
            <Icon icon="heroicons-outline:users" className="text-3xl text-blue-500" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-white drop-shadow">Gestion des utilisateurs</h1>
            <p className="text-white text-opacity-90 mt-1">Visualisez, recherchez et gérez les comptes utilisateurs de la plateforme.</p>
          </div>
        </div>
        <GlobalFilter
          placeholder="Rechercher un utilisateur..."
          filter={globalFilter}
          setFilter={setGlobalFilter}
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
            Une erreur est survenue lors du chargement des données. {" "}
            <button
              onClick={refetch}
              className="underline hover:text-red-900"
            >
              Réessayer
            </button>
          </div>
        )}
        {!isLoading && !isError && (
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
                      >
                        <div className="flex items-center gap-1">
                          {column.render("Header")}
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

export default Users;