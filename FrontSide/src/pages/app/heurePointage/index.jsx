import React, { useEffect, useMemo, useState } from "react";
import Card from "@/components/ui/Card";
import { useTable, useSortBy, useGlobalFilter, usePagination } from "react-table";
import GlobalFilter from "../../table/react-tables/GlobalFilter";
import {
  useGetPointageNormalInfoQuery,
  useGetPointageFilterDatesQuery,
} from "@/store/api/pointageApi/pointageInfoApiSlice";
import { useGetPosteInfoQuery } from "@/store/api/usersInfoApi/userInfoApiSlice";
import AddHeure from "./AddHeure";
import UpdateHeurePointage from "./updateHeurePointage";
import DeleteHeurePointage from "./deleteHeurePointage";

const HeurePointage = () => {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [result, setResult] = useState([]);
  const [successMessage, setSuccessMessage] = useState(""); 

  const { data: apiData, refetch } = useGetPointageNormalInfoQuery();
  const { data: usersData } = useGetPosteInfoQuery();

  const { data: filteredData } = useGetPointageFilterDatesQuery(
    { startDate, endDate },
    { skip: !startDate || !endDate }
  );

  useEffect(() => {
    if (startDate && endDate) {
      setResult(filteredData || []);
    } else {
      setResult(apiData || []);
    }
  }, [startDate, endDate, apiData, filteredData]);

 
  const fetchData = () => {
    refetch(); 
  };

  const handleSuccess = (message) => {
    setSuccessMessage(message);
    setTimeout(() => {
      setSuccessMessage("");
    }, 3000);
  };

  const actionColumn = {
    Header: "Action",
    accessor: "action",
    Cell: (row) => (
      <div className="flex space-x-3 rtl:space-x-reverse">
        <UpdateHeurePointage
          matricule={row.row.values.Matricule}
          datejour={row.row.values.DateJour}
          onUpdateSuccess={() => {
            fetchData(); 
            handleSuccess("Heure updated successfully!");
          }}
        />
        <DeleteHeurePointage
          matricule={row.row.values.Matricule}
          datejour={row.row.values.DateJour}
          onUpdateSuccess={() => {
            fetchData();
          }}
        />
      </div>
    ),
  };

  const usersDataColumn =
    result.length > 0 &&
    Object.keys(result[0]).map((key) => ({
      title: key.charAt(0).toUpperCase() + key.slice(1),
      dataIndex: key,
      key: key,
    }));

  const tableColumns = useMemo(() => {
    const columns =
      usersDataColumn &&
      usersDataColumn.map((column) => ({
        Header: column.title,
        accessor: column.dataIndex,
        Cell: ({ cell: { value } }) => <>{value}</>,
      }));
    return columns ? [...columns, actionColumn] : [];
  }, [usersDataColumn]);

  const columns = useMemo(() => tableColumns || [], [result]);
  const data = useMemo(() => result, [result]);

  const tableInstance = useTable(
    {
      columns,
      data,
      initialState: { pageIndex: 0, pageSize: 10 },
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
    state,
    setGlobalFilter,
    prepareRow,
    setPageSize,
  } = tableInstance;

  const { globalFilter, pageIndex, pageSize } = state;

  return (
    <Card>
      {successMessage && (
        <div className="bg-green-200 text-green-800 p-2 rounded">
          {successMessage}
        </div>
      )}
      <div className="md:flex justify-between items-center mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:gap-4 space-y-1">
          <AddHeure onUpdateSuccess={fetchData} />
          <span>Start</span>
          <input
            type="date"
            onChange={(e) => setStartDate(e.target.value)}
          />
          <span>End</span>
          <input
            type="date"
            onChange={(e) => setEndDate(e.target.value)}
          />
        </div>
        <div className="mt-4 md:mt-0">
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
                        {...column.getHeaderProps(column.getSortByToggleProps())}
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
                    <tr
                      className="even:bg-slate-50 dark:even:bg-slate-700"
                      {...row.getRowProps()}
                    >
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
              {pageIndex + 1} sur {Math.ceil(result.length / pageSize)}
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

export default HeurePointage;
