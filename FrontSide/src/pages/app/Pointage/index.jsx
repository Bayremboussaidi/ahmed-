import React, { useMemo, useState } from "react";
import Card from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";
import {
  useTable,
  useSortBy,
  useGlobalFilter,
  usePagination,
} from "react-table";
import GlobalFilter from "../../table/react-tables/GlobalFilter";
import { useGetPointageInfoQuery } from "@/store/api/pointageApi/pointageInfoApiSlice";
import UpdatePointage from "./UpdatePointage";
import AddPointage from "./AddPointage";
import DeletePointageRetard from "./deletePointageRetard";
import Textinput from "@/components/ui/Textinput";

const Pointage = ({ title = "Pointage" }) => {
  const {
    data: apiData,
    isError,
    isLoading,
    refetch,
  } = useGetPointageInfoQuery();

  const handleUpdateSuccess = () => {
    refetch();
  };

  const [selectedStartDate, setSelectedStartDate] = useState("");
  const [selectedEndDate, setSelectedEndDate] = useState("");
  const [firstHour, setFirstHour] = useState("");
  const [lastHour, setLastHour] = useState("");
  const [firstHourFullName, setFirstHourName] = useState("");
  const [lastHourFullName, setLastHourName] = useState("");

  const actionColumn = {
    Header: "Action",
    accessor: "action",
    Cell: (row) => {
      return (
        <div className="flex space-x-3 rtl:space-x-reverse">
          <UpdatePointage
            matricule={row.row.values.Matricule}
            datejour={row.row.values.DateJour}
            onUpdateSuccess={handleUpdateSuccess}
          />
          <DeletePointageRetard
          matricule={row.row.values.Matricule}
          datejour={row.row.values.DateJour}
          onUpdateSuccess={handleUpdateSuccess}
        />
        </div>
      );
    },
  };

  const usersDataColumn =
    apiData && apiData.length > 0
      ? Object.keys(apiData[0]).map((key) => ({
          title: key.charAt(0).toUpperCase() + key.slice(1),
          dataIndex: key,
          key: key,
        }))
      : [];

  const tableColumns = useMemo(() => {
    const columns =
      usersDataColumn.map((column) => {
        return {
          Header: column.title,
          accessor: column.dataIndex,
          Cell: ({ cell: { value } }) => {
            let cellClassName =
              "inline-block px-3 min-w-[90px] text-center mx-auto py-1 rounded-[999px] bg-opacity-25";
            if (value === "Ponctuel") {
              cellClassName += " text-success-700 bg-success-500";
            } else if (value === "Retard") {
              cellClassName += " text-danger-500 bg-danger-500";
            } else if (value === "En Avance") {
              cellClassName += " text-blue-600 bg-blue-600";
            } else if (value === "Absent") {
              cellClassName += " text-blue-600 bg-sky-400";
            }
            return (
              <span className="block w-full">
                <span className={cellClassName}>{value}</span>
              </span>
            );
          },
        };
      });
    return [...columns, actionColumn];
  }, [usersDataColumn]);

  const columns = useMemo(() => tableColumns || [], [apiData]);
  const data = useMemo(() => apiData || [], [apiData]);

  const filteredData = useMemo(() => {
    if (selectedStartDate && selectedEndDate) {
      const filteredRows = data.filter((row) => {
        const date = new Date(row.DateJour);
        return date >= new Date(selectedStartDate) && date <= new Date(selectedEndDate);
      });

      if (filteredRows.length > 0) {
        const heureDepArray = filteredRows.map((row) => {
          const [hours, minutes, seconds] = row.HeureDep.split(":");
          const timestamp = new Date(0, 0, 0, hours, minutes, seconds).getTime();
          return {
            timestamp,
            fullName: row.FullName,
          };
        });

        const firstHourObject = heureDepArray.reduce((min, current) =>
          current.timestamp < min.timestamp ? current : min
        );
        const lastHourObject = heureDepArray.reduce((max, current) =>
          current.timestamp > max.timestamp ? current : max
        );

        const firstHour = new Date(firstHourObject.timestamp).toLocaleTimeString(
          "en-US",
          { hour12: false }
        );
        const lastHour = new Date(lastHourObject.timestamp).toLocaleTimeString(
          "en-US",
          { hour12: false }
        );

        setFirstHour(firstHour);
        setFirstHourName(firstHourObject.fullName);
        setLastHour(lastHour);
        setLastHourName(lastHourObject.fullName);
      } else {
        setFirstHour("");
        setFirstHourName("");
        setLastHour("");
        setLastHourName("");
      }
      return filteredRows;
    }
    return data;
  }, [data, selectedStartDate, selectedEndDate]);

  const tableInstance = useTable(
    {
      columns,
      data: filteredData || data,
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
    pageOptions,
    setPageSize,
    state,
    prepareRow,
    setGlobalFilter,
    gotoPage,
  } = tableInstance;

  const { globalFilter, pageIndex, pageSize } = state;

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (isError) {
    return <div>Error loading data</div>;
  }

  return (
    <Card>
      <div className="md:flex justify-between items-center mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:gap-10">
          <AddPointage onUpdateSuccess={handleUpdateSuccess} />
          <div className="flex space-x-4">
            <span>Start</span>
            <Textinput
              className="mt-4 md:mt-0"
              type="date"
              onChange={(e) => setSelectedStartDate(e.target.value)}
            />
            <span>End</span>
            <Textinput
              className="mt-4 md:mt-0"
              type="date"
              onChange={(e) => setSelectedEndDate(e.target.value)}
            />
          </div>
        </div>
        <div className="mt-4 md:mt-0">
          <GlobalFilter
            placeholder="Recherche"
            filter={globalFilter}
            setFilter={setGlobalFilter}
          />
        </div>
      </div>

      {firstHour && lastHour && (
        <span className="mb-4 grid md:grid-cols-3 grid-cols-2 col-span-2 gap-12">
          <span className="inline-block px-3 min-w-[90px] text-center mx-auto py-1 rounded-[999px] bg-opacity-25 text-success-700 bg-success-500">
            {firstHourFullName} Premier arrivé {firstHour}
          </span>
          <span className="inline-block px-3 min-w-[90px] text-center mx-auto py-1 rounded-[999px] bg-opacity-25 text-blue-500 bg-blue-500">
            {lastHourFullName} Dernière entrée {lastHour}
          </span>
        </span>
      )}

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
                        className="table-th"
                      >
                        {column.render("Header")}
                        <span>
                          {column.isSorted ? (column.isSortedDesc ? " 🔽" : " 🔼") : ""}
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
      onClick={() => gotoPage(0)} 
      disabled={!canPreviousPage}
      className="btn"
    >
      Première
    </button>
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
    <button
      onClick={() => gotoPage(pageOptions.length - 1)}
      disabled={!canNextPage}
      className="btn"
    >
      Dernière
    </button>
  </div>
</div>

    </Card>
  );
};

export default Pointage;
