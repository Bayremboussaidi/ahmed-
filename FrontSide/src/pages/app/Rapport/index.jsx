import React, { useEffect, useMemo, useState } from "react";
import Card from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";

import {
  useTable,
  useSortBy,
  useGlobalFilter,
  usePagination,
} from "react-table";
import GlobalFilter from "../../table/react-tables/GlobalFilter";
import { useGetAllPointageInfoByDateMutation } from "@/store/api/pointageApi/pointageInfoApiSlice";
import Flatpickr from "react-flatpickr";
import { TokenItem } from "@/store/TokenItem";

import axios from "axios";

const RapportPointage = () => {
  const [selectedDateRange, setSelectedDateRange] = useState([]);
  const [result, setResult] = useState(null);

  const [getPointageInfoByDate] = useGetAllPointageInfoByDateMutation();

  const fetchData = async () => {
    try {
      const dateStart = selectedDateRange[0];
      const dateEnd = selectedDateRange[1];
      const response = await getPointageInfoByDate({
        datestart: dateStart,
        dateend: dateEnd,
      });
      setResult(response.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const handleExportButtonClick = () => {
    axios({
      url: "http://erp.globalenr.com:3001/RH/Pointage/exportRapportPointage",
      method: "GET",
      responseType: "blob",
      headers: { Authorization: `Bearer ${TokenItem()}` },
    }).then((response) => {
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "Rapport.xlsx");
      document.body.appendChild(link);
      link.click();
    });
  };

  useEffect(() => {
    fetchData();
  }, [selectedDateRange]);

  const columns = useMemo(() => {
    if (!result || result.length === 0) return [];

    return Object.keys(result[0]).map((key) => ({
      Header: key.charAt(0).toUpperCase() + key.slice(1),
      accessor: key,
      Cell: ({ value }) => (key === "PrevisionSalaire" ? `${value} DT` : value),
    }));
  }, [result]);

  const data = useMemo(() => result || [], [result]);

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
      <Card>
        <div className="md:flex justify-between items-center mb-6">
          <div className="flex flex-col md:flex-row md:items-center md:gap-4 space-y-1">
            <div>
              <Flatpickr
                placeholder="Séléctionner Date "
                value={selectedDateRange}
                id="range-picker"
                className="form-control py-2"
                onChange={(date) => {
                  const adjustedDateRange = date.map((d) => {
                    const adjustedDate = new Date(d);
                    adjustedDate.setDate(adjustedDate.getDate() + 1);
                    return adjustedDate.toISOString().split("T")[0];
                  });
                  setSelectedDateRange(adjustedDateRange);
                }}
                options={{
                  mode: "range",
                  dateFormat: "Y-m-d",
                }}
              />
            </div>

            <button
              className="btn btn-outline-primary"
              onClick={handleExportButtonClick}
            >
              Exporter Rapport
            </button>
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
            <div className="overflow-hidden ">
              <table
                className="min-w-full divide-y divide-slate-100 table-fixed dark:divide-slate-700 "
                {...getTableProps}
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
                          className=" table-th "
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
                  {...getTableBodyProps}
                >
                  {page.map((row) => {
                    prepareRow(row);
                    return (
                      <tr
                        className=" even:bg-slate-50 dark:even:bg-slate-700"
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
          <div className=" flex items-center space-x-3 rtl:space-x-reverse">
            <select
              className="form-control py-2 w-max"
              value={pageSize}
              onChange={(e) => setPageSize(Number(e.target.value))}
            >
              {[10, 25, 50].map((pageSize) => (
                <option key={pageSize} value={pageSize}>
                  Show {pageSize}
                </option>
              ))}
            </select>
            <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
              Page{" "}
              <span>
                {pageIndex + 1} of {pageOptions.length}
              </span>
            </span>
          </div>
          <ul className="flex items-center  space-x-3  rtl:space-x-reverse">
            <li className="text-xl leading-4 text-slate-900 dark:text-white rtl:rotate-180">
              <button
                className={` ${
                  !canPreviousPage ? "opacity-50 cursor-not-allowed" : ""
                }`}
                onClick={() => gotoPage(0)}
                disabled={!canPreviousPage}
              >
                <Icon icon="heroicons:chevron-double-left-solid" />
              </button>
            </li>
            <li className="text-sm leading-4 text-slate-900 dark:text-white rtl:rotate-180">
              <button
                className={` ${
                  !canPreviousPage ? "opacity-50 cursor-not-allowed" : ""
                }`}
                onClick={() => previousPage()}
                disabled={!canPreviousPage}
              >
                Prev
              </button>
            </li>
            {pageOptions.map((page, pageIdx) => (
              <li key={pageIdx}>
                <button
                  href="#"
                  aria-current="page"
                  className={` ${
                    pageIdx === pageIndex
                      ? "bg-slate-900 dark:bg-slate-600  dark:text-slate-200 text-white font-medium "
                      : "bg-slate-100 dark:bg-slate-700 dark:text-slate-400 text-slate-900  font-normal  "
                  }    text-sm rounded leading-[16px] flex h-6 w-6 items-center justify-center transition-all duration-150`}
                  onClick={() => gotoPage(pageIdx)}
                >
                  {page + 1}
                </button>
              </li>
            ))}
            <li className="text-sm leading-4 text-slate-900 dark:text-white rtl:rotate-180">
              <button
                className={` ${
                  !canNextPage ? "opacity-50 cursor-not-allowed" : ""
                }`}
                onClick={() => nextPage()}
                disabled={!canNextPage}
              >
                Next
              </button>
            </li>
            <li className="text-xl leading-4 text-slate-900 dark:text-white rtl:rotate-180">
              <button
                onClick={() => gotoPage(pageCount - 1)}
                disabled={!canNextPage}
                className={` ${
                  !canNextPage ? "opacity-50 cursor-not-allowed" : ""
                }`}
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

export default RapportPointage;
