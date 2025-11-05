import React, { useMemo, useState, useEffect } from "react";
import Card from "@/components/ui/Card";
import pdfIcon from "@/assets/images/logo/pdf-icon.jpg";

import {
  useTable,
  useSortBy,
  useGlobalFilter,
  usePagination,
} from "react-table";
import GlobalFilter from "../../table/react-tables/GlobalFilter";
import {
  useGetEtatInfoQuery,
  useGetEtatDePresanceByFilterDateQuery,
} from "@/store/api/etatPresenceApi/etatInfoApiSlice";

import DeleteEtat from "./deleteEtat";
import AddEtat from "./addEtat";
import ImportEtat from "./importEtat";
import UpdateEtat from "./updateEtat";
import ImportJustif from "./importJustif";

import { baseUrlDownloadJustifPDF } from "@/store/api/apiSlice";

const EtatPresence = ({ title = "" }) => {
  const { data: apiData, isError, isLoading, refetch } = useGetEtatInfoQuery();

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const { data: filteredData, refetch: refetchFilteredData } =
    useGetEtatDePresanceByFilterDateQuery(
      { startDate, endDate },
      { skip: !startDate || !endDate }
    );

  useEffect(() => {
    if (startDate && endDate) {
      refetchFilteredData();
    }
  }, [startDate, endDate, refetchFilteredData]);

  const handleUpdateSuccess = () => {
    refetch();
    refetchFilteredData();
  };

  const actionColumn = {
    Header: "Action",
    accessor: "action",
    Cell: (row) => {
      return (
        <div className="flex space-x-3 rtl:space-x-reverse">
          <UpdateEtat
            idEt={row.row.values.idEDP}
            onUpdateSuccess={handleUpdateSuccess}
          />
          <DeleteEtat
            idEt={row.row.values.idEDP}
            onDeleteSuccess={handleUpdateSuccess}
          />
          <ImportJustif
            matricule={row.row.values.Matricule}
            dateJourEtat={row.row.values.DateJourEtat}
            onUpdateSuccess={handleUpdateSuccess}
          />
        </div>
      );
    },
  };

  const openPDFJustif = (matricule, dateJourEtat) => {
    window.open(
      `${baseUrlDownloadJustifPDF}Matricule=${matricule}&DateJourEtat=${dateJourEtat}`,
      "_blank"
    );
  };

  const downloadColumn = {
    Header: "Voir Justif",
    accessor: "download",
    Cell: (row) => {
      const { Matricule, DateJourEtat } = row.row.original;
      return (
        <button onClick={() => openPDFJustif(Matricule, DateJourEtat)}>
          <img
            src={pdfIcon} 
            alt="PDF"
            style={{ width: "30px", height: "30px" }}
          />
        </button>
      );
    },
  };

  const statusColorMap = {
    Present: "bg-green-200",
    Absent: "bg-red-200",
    Teletravail: "bg-blue-200",
    Autorisation: "bg-yellow-200",
    "Jour Recuperation": "bg-purple-200",
    "Demi Jour Recuperation": "bg-pink-200",
    Conge: "bg-orange-200",
    "Conge Paye": "bg-teal-200",
    "Conge Special": "bg-indigo-200",
    "Conge Sans Solde": "bg-gray-200",
    Demission: "bg-red-300",
    FPE: "bg-blue-300",
  };

  const usersDataColumn =
    apiData &&
    Object.keys(apiData[0])
      .filter((key) => key !== "Justif")
      .map((key) => ({
        title: key.charAt(0).toUpperCase() + key.slice(1),
        dataIndex: key,
        key: key,
      }));

  const tableColumns =
    usersDataColumn &&
    usersDataColumn
      .map((column) => {
        if (
          column.dataIndex === "idEDP" ||
          column.dataIndex === "Matricule" ||
          column.dataIndex === "FullName" ||
          column.dataIndex === "DateJourEtat" ||
          column.dataIndex === "EtatDePresance"
        ) {
          return {
            Header: column.title,
            accessor: column.dataIndex,
            Cell: (row) => {
              const status = row.cell.value;
              const statusClass = statusColorMap[status] || ""; 
              return (
                <span className={`${statusClass} p-2 rounded`}>
                  {status}
                </span>
              );
            },
          };
        } else {
          return null;
        }
      })
      .concat([downloadColumn, actionColumn]);

  const columns = useMemo(() => tableColumns || [], [apiData]);
  const data = useMemo(() => (startDate && endDate ? filteredData : apiData) || [], [
    apiData,
    filteredData,
    startDate,
    endDate,
  ]);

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
    prepareRow,
    setGlobalFilter,
  } = tableInstance;

  const { globalFilter, pageIndex, pageSize } = state;

  return (
    <Card>
      <div className="md:flex justify-between items-center mb-6">
        <div className="flex items-center gap-4">
          <h4 className="card-title">{title}</h4>
          <ImportEtat onAddSuccess={handleUpdateSuccess} />
          <AddEtat onAddSuccess={handleUpdateSuccess} />
        </div>
        <div className="flex items-center gap-4">
          {/* Date Filter Section */}
          <div className="flex items-center">
            <span className="mr-2">Start:</span>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="form-control mr-4"
            />
          </div>
          <div className="flex items-center">
            <span className="mr-2">End:</span>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="form-control mr-4"
            />
          </div>
          <GlobalFilter
            placeholder="Recherche"
            filter={globalFilter}
            setFilter={setGlobalFilter}
          />
        </div>
      </div>
      <div className="overflow-x-auto -mx-6">
        <div className="inline-block min-w-full align-middle">
          <div className="overflow-hidden">
            <table
              className="min-w-full divide-y divide-slate-100 table-fixed dark:divide-slate-700"
              {...getTableProps()}
            >
              <thead className="bg-slate-200 dark:bg-slate-700">
                {headerGroups.map((headerGroup) => (
                  <tr {...headerGroup.getHeaderGroupProps()}>
                    {headerGroup.headers.map((column) => (
                      <th
                        {...column.getHeaderProps(
                          column.getSortByToggleProps()
                        )}
                        scope="col"
                        className="table-th"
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
                className="bg-white divide-y divide-slate-100 dark:bg-slate-800 dark:divide-slate-700"
                {...getTableBodyProps()}
              >
                {page.map((row) => {
                  prepareRow(row);
                  return (
                    <tr {...row.getRowProps()}>
                      {row.cells.map((cell) => (
                        <td {...cell.getCellProps()} className="table-td">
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
      <div className="md:flex md:space-y-0 space-y-5 justify-between mt-6 items-center">
        <div className="flex items-center space-x-3 rtl:space-x-reverse">
          <span>
            Page{" "}
            <strong>
              {pageIndex + 1} sur {pageOptions.length}
            </strong>{" "}
          </span>
          <select
            className="btn"
            value={pageSize}
            onChange={(e) => {
              setPageSize(Number(e.target.value));
            }}
          >
            {[10, 25, 50, 100].map((size) => (
              <option key={size} value={size}>
                Afficher {size}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-center space-x-3 rtl:space-x-reverse">
          <button
            onClick={() => previousPage()}
            disabled={!canPreviousPage}
            className="btn"
          >
            Précédent
          </button>
          <button
            onClick={() => nextPage()}
            disabled={!canNextPage}
            className="btn"
          >
            Suivant
          </button>
        </div>
      </div>
    </Card>
  );
};

export default EtatPresence;
