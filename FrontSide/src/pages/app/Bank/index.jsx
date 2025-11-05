import React, { useMemo } from "react";
import Card from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";
import {
  useTable,
  useSortBy,
  useGlobalFilter,
  usePagination,
} from "react-table";
import GlobalFilter from "../../table/react-tables/GlobalFilter";
import { useGetBankInfoQuery } from "@/store/api/infoBankApi/bankInfoApiSlice";

import UpdateBank from "./updateBank";
// import DeleteBank from "./deleteBank";

const Bank = ({ title = "Informations Bancaires" }) => {
  const { data: apiData, isError, isLoading, refetch } = useGetBankInfoQuery();

  const handleUpdateSuccess = () => {
    refetch();
  };

  const actionColumn = {
    Header: "action",
    accessor: "action",
    Cell: (row) => {
      return (
        <div className="flex space-x-3 rtl:space-x-reverse">
          <UpdateBank
            matricule={row.row.values.Matricule}
            onUpdateSuccess={handleUpdateSuccess}
          />
          {/* <DeleteBank
            matricule={row.row.values.Matricule}
            onDeleteSuccess={handleUpdateSuccess}
          /> */}
        </div>
      );
    },
  };

  const usersDataColumn =
    apiData &&
    Object.keys(apiData[0]).map((key) => ({
      title: key.charAt(0).toUpperCase() + key.slice(1),
      dataIndex: key,
      key: key,
    }));

  const tableColumns =
    usersDataColumn &&
    usersDataColumn
      .map((column, index) => ({
        Header: column.title,
        accessor: column.dataIndex,
        Cell: (row) => {
          if (column.dataIndex === "RibDansDossier") {
            const value = row?.cell?.value;
            return <span>{value === 1 ? "OUI" : "NON"}</span>;
          }
          return <span>{row?.cell?.value}</span>;
        },
      }))
      .concat(actionColumn);

  const columns = useMemo(() => tableColumns || [], [apiData]);
  const data = useMemo(() => apiData, [apiData]);

  const tableInstance = useTable(
    {
      columns,
      data,
    },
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
  return (
    <>
      {/* Header moderne */}
      <div className="flex items-center gap-4 mb-8 p-4 bg-gradient-to-r from-blue-100 via-white to-cyan-100 rounded-2xl shadow-xl">
        <div className="bg-blue-600 text-white rounded-full p-3 text-3xl shadow-lg">
          <Icon icon="heroicons-outline:banknotes" />
        </div>
        <div>
          <h1 className="text-2xl font-extrabold text-blue-900 mb-1">{title}</h1>
          <p className="text-gray-500 text-sm">Gestion centralisée des informations bancaires collaborateurs</p>
        </div>
      </div>
      <Card gradient>
        <div className="md:flex justify-between items-center mb-6">
          <div className="flex items-center gap-4">
            <h4 className="card-title text-lg font-bold text-blue-800 flex items-center gap-2">
              <Icon icon="heroicons-outline:banknotes" className="text-blue-500 text-xl" />
              Liste des comptes bancaires
            </h4>
          </div>
          <div>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-400">
                <Icon icon="heroicons-outline:magnifying-glass" className="text-lg" />
              </span>
              <GlobalFilter
                placeholder="Rechercher"
                filter={globalFilter}
                setFilter={setGlobalFilter}
                className="rounded-xl shadow border-0 bg-white"
              />
            </div>
          </div>
        </div>
        <div className="overflow-x-auto -mx-6">
          <div className="inline-block min-w-full align-middle">
            <div className="overflow-hidden rounded-2xl shadow-lg">
              <table
                className="min-w-full divide-y divide-blue-100 table-fixed bg-white dark:bg-slate-800"
                {...getTableProps}
              >
                <thead className="bg-gradient-to-r from-blue-200 via-cyan-100 to-blue-100">
                  {headerGroups.map((headerGroup) => (
                    <tr {...headerGroup.getHeaderGroupProps()}>
                      {headerGroup.headers.map((column) => (
                        <th
                          {...column.getHeaderProps(
                            column.getSortByToggleProps()
                          )}
                          scope="col"
                          className="table-th text-blue-900 font-semibold text-sm px-4 py-3"
                        >
                          {column.render("Header")}
                          <span>
                            {column.isSorted
                              ? column.isSortedDesc
                                ? " 🔽"
                                : " 🔼"
                              : ""}
                          </span>
                        </th>
                      ))}
                    </tr>
                  ))}
                </thead>
                <tbody
                  className="bg-white divide-y divide-blue-50 dark:bg-slate-800 dark:divide-slate-700"
                  {...getTableBodyProps}
                >
                  {page.map((row) => {
                    prepareRow(row);
                    return (
                      <tr
                        {...row.getRowProps()}
                        className="hover:bg-blue-50 dark:hover:bg-slate-700 transition"
                      >
                        {row.cells.map((cell) => (
                          <td {...cell.getCellProps()} className="table-td px-4 py-2">
                            {cell.column.id === "RibDansDossier" ? (
                              <span className={`inline-block px-2 py-1 rounded-full text-xs font-bold ${cell.value === 1 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                {cell.value === 1 ? 'OUI' : 'NON'}
                              </span>
                            ) : cell.column.id === "action" ? (
                              <div className="flex gap-2">
                                {cell.render("Cell")}
                              </div>
                            ) : (
                              cell.render("Cell")
                            )}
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
        <div className="md:flex md:space-y-0 space-y-5 justify-between mt-6 items-center">
          <div className="flex items-center space-x-3 rtl:space-x-reverse">
            <select
              className="form-control py-2 w-max rounded-xl border-blue-200"
              value={pageSize}
              onChange={(e) => setPageSize(Number(e.target.value))}
            >
              {[10, 25, 50].map((pageSize) => (
                <option key={pageSize} value={pageSize}>
                  Afficher {pageSize}
                </option>
              ))}
            </select>
            <span className="text-sm font-medium text-blue-700">
              Page <span>{pageIndex + 1} sur {pageOptions.length}</span>
            </span>
          </div>
          <ul className="flex items-center space-x-3 rtl:space-x-reverse">
            <li>
              <button
                className={`rounded-full p-2 bg-blue-100 text-blue-700 hover:bg-blue-200 transition ${!canPreviousPage ? "opacity-50 cursor-not-allowed" : ""}`}
                onClick={() => gotoPage(0)}
                disabled={!canPreviousPage}
              >
                <Icon icon="heroicons:chevron-double-left-solid" />
              </button>
            </li>
            <li>
              <button
                className={`rounded-full p-2 bg-blue-100 text-blue-700 hover:bg-blue-200 transition ${!canPreviousPage ? "opacity-50 cursor-not-allowed" : ""}`}
                onClick={() => previousPage()}
                disabled={!canPreviousPage}
              >
                <Icon icon="heroicons:chevron-left-solid" />
              </button>
            </li>
            <li>
              <button
                className={`rounded-full p-2 bg-blue-100 text-blue-700 hover:bg-blue-200 transition ${!canNextPage ? "opacity-50 cursor-not-allowed" : ""}`}
                onClick={() => nextPage()}
                disabled={!canNextPage}
              >
                <Icon icon="heroicons:chevron-right-solid" />
              </button>
            </li>
            <li>
              <button
                className={`rounded-full p-2 bg-blue-100 text-blue-700 hover:bg-blue-200 transition ${!canNextPage ? "opacity-50 cursor-not-allowed" : ""}`}
                onClick={() => gotoPage(pageCount - 1)}
                disabled={!canNextPage}
              >
                <Icon icon="heroicons:chevron-double-right-solid" />
              </button>
            </li>
          </ul>
        </div>
      </Card>
    </>
  );
};

export default Bank;
