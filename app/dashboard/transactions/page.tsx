"use client";

import React, { useMemo, useState } from "react";
import {
  CheckCircle2,
  Clock3,
  Download,
  FileText,
  RotateCcw,
  Search,
  X,
  AlertCircle,
  RefreshCw,
} from "lucide-react";

import {
  transactions as initialTransactions,
  Transaction,
  TransactionStatus,
} from "@/app/Data";

type FilterStatus = "All" | TransactionStatus;

const FILTERS: FilterStatus[] = [
  "All",
  "Successful",
  "Failed",
  "Reversed",
  "Pending",
];

const ITEMS_PER_PAGE = 8;

const TransactionsPage = () => {
  const [transactionList, setTransactionList] =
    useState<Transaction[]>(initialTransactions);

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] =
    useState<FilterStatus>("All");

  const [selectedTransaction, setSelectedTransaction] =
    useState<Transaction | null>(null);

  const [currentPage, setCurrentPage] = useState(1);

  const [isRefreshing, setIsRefreshing] = useState(false);

  // =========================================
  // FILTER TRANSACTIONS
  // =========================================

  const filteredTransactions = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return transactionList.filter((transaction) => {
      const matchesStatus =
        statusFilter === "All" ||
        transaction.status === statusFilter;

      const matchesSearch =
        !query ||
        transaction.id.toLowerCase().includes(query) ||
        transaction.terminal.toLowerCase().includes(query) ||
        transaction.route.toLowerCase().includes(query);

      return matchesStatus && matchesSearch;
    });
  }, [transactionList, searchQuery, statusFilter]);

  // =========================================
  // PAGINATION
  // =========================================

  const totalPages = Math.max(
    1,
    Math.ceil(filteredTransactions.length / ITEMS_PER_PAGE)
  );

  const paginatedTransactions = useMemo(() => {
    const start =
      (currentPage - 1) * ITEMS_PER_PAGE;

    return filteredTransactions.slice(
      start,
      start + ITEMS_PER_PAGE
    );
  }, [filteredTransactions, currentPage]);

  // =========================================
  // CURRENCY
  // =========================================

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      minimumFractionDigits: 2,
    }).format(amount);
  };

  // =========================================
  // STATUS STYLING
  // =========================================

  const getStatusClasses = (
    status: TransactionStatus
  ) => {
    switch (status) {
      case "Successful":
        return "border-green-500 bg-green-100 text-green-600";

      case "Failed":
        return "border-red-500 bg-red-100 text-red-600";

      case "Reversed":
        return "border-purple-500 bg-purple-100 text-purple-600";

      case "Pending":
        return "border-amber-500 bg-amber-100 text-amber-600";

      default:
        return "border-black bg-gray-100 text-black";
    }
  };

  // =========================================
  // STATUS ICON
  // =========================================

  const StatusIcon = ({
    status,
  }: {
    status: TransactionStatus;
  }) => {
    switch (status) {
      case "Successful":
        return <CheckCircle2 size={14} />;

      case "Failed":
        return <AlertCircle size={14} />;

      case "Reversed":
        return <RotateCcw size={14} />;

      case "Pending":
        return <Clock3 size={14} />;

      default:
        return null;
    }
  };

  // =========================================
  // SEARCH / FILTER RESET
  // =========================================

  const handleSearch = (
    value: string
  ) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handleFilter = (
    filter: FilterStatus
  ) => {
    setStatusFilter(filter);
    setCurrentPage(1);
  };

  // =========================================
  // REFRESH
  // =========================================

  const handleRefresh = () => {
    setIsRefreshing(true);

    setTimeout(() => {
      setIsRefreshing(false);
    }, 800);
  };

  // =========================================
  // REFUND
  // =========================================

  const handleRefund = () => {
    if (!selectedTransaction) return;

    if (
      selectedTransaction.status === "Reversed"
    ) {
      return;
    }

    setTimeout(() => {
      setTransactionList((current) =>
        current.map((transaction) =>
          transaction.id ===
          selectedTransaction.id
            ? {
                ...transaction,
                status: "Reversed",
              }
            : transaction
        )
      );

      setSelectedTransaction((current) =>
        current
          ? {
              ...current,
              status: "Reversed",
            }
          : null
      );
    }, 500);
  };

  // =========================================
  // DOWNLOAD RECEIPT
  // =========================================

  const handleDownloadReceipt = () => {
    if (!selectedTransaction) return;

    const receipt = `
TAPLINE MERCHANT
TRANSACTION RECEIPT
--------------------------------

Transaction ID: ${selectedTransaction.id}
Date & Time: Today, ${selectedTransaction.time}
Terminal ID: ${selectedTransaction.terminal}
Route: ${selectedTransaction.route}

Amount: ${formatCurrency(
      selectedTransaction.amount
    )}

Status: ${selectedTransaction.status}

Processing Fee (1.5%): -${formatCurrency(
      selectedTransaction.amount * 0.015
    )}

--------------------------------
Thank you for using Tapline.
`;

    const blob = new Blob([receipt], {
      type: "text/plain",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = `${selectedTransaction.id}-receipt.txt`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F9FAF3] px-3 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
      {/* ========================================= */}
      {/* TRANSACTION LEDGER */}
      {/* ========================================= */}

      <section className="flex h-[calc(100dvh-2rem)] max-h-[900px] min-h-0 w-full max-w-7xl min-w-0 flex-col overflow-hidden border-2 border-black bg-[#F9FAF3] shadow-[6px_6px_0_0_#14151A] sm:h-[calc(100dvh-3rem)] lg:h-[calc(100dvh-4rem)]">

        {/* ======================================= */}
        {/* HEADER / SEARCH / FILTERS */}
        {/* ======================================= */}

        <div className="border-b-2 border-black bg-[#F4F5EF] p-4">

          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

            {/* Search */}
            <div className="relative w-full lg:max-w-md">

              <Search
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
              />

              <input
                type="text"
                value={searchQuery}
                onChange={(e) =>
                  handleSearch(e.target.value)
                }
                placeholder="Search ID, Terminal or Route..."
                className="
                  h-9
                  w-full
                  border
                  border-black
                  bg-[#F9FAF3]
                  pl-9
                  pr-4
                  font-mono
                  text-xs
                  text-[#14151A]
                  outline-none
                  placeholder:text-gray-400
                  focus:ring-2
                  focus:ring-yellow-400
                "
              />
            </div>

            {/* Filters */}
            <div className="flex gap-2 overflow-x-auto pb-1">

              {FILTERS.map((filter) => {
                const active =
                  statusFilter === filter;

                return (
                  <button
                    key={filter}
                    onClick={() =>
                      handleFilter(filter)
                    }
                    className={`
                      whitespace-nowrap
                      border
                      border-black
                      px-3
                      py-1.5
                      font-mono
                      text-[10px]
                      font-bold
                      transition-all
                      hover:scale-102
                      active:scale-95
                      ${
                        active
                          ? "bg-[#14151A] text-white"
                          : "bg-[#F9FAF3] text-[#14151A] hover:bg-yellow-400"
                      }
                    `}
                  >
                    {filter}
                  </button>
                );
              })}

            </div>

          </div>
        </div>

        {/* ======================================= */}
        {/* TABLE */}
        {/* ======================================= */}

        <div className="relative flex-1 overflow-auto">

          {/* Refresh overlay */}
          {isRefreshing && (
            <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#F9FAF3]/70 backdrop-blur-[1px]">
              <RefreshCw
                size={30}
                className="animate-spin text-[#14151A]"
              />
            </div>
          )}

          <table className="w-full min-w-0 table-fixed border-collapse text-left">

            {/* TABLE HEADER */}

            <thead className="sticky top-0 z-10 bg-[#F0F1EB] shadow-[0_2px_0_0_rgba(20,21,26,0.1)]">

              <tr className="border-b border-black/20">

                <th className="w-[24%] px-2 py-3 font-mono text-[9px] font-bold uppercase tracking-widest text-gray-500 sm:w-auto sm:px-4">
                  ID
                </th>

                <th className="hidden px-3 py-3 font-mono text-[9px] font-bold uppercase tracking-widest text-gray-500 sm:table-cell">
                  Time
                </th>

                <th className="w-[24%] px-2 py-3 font-mono text-[9px] font-bold uppercase tracking-widest text-gray-500 sm:w-auto sm:px-3">
                  Terminal
                </th>

                <th className="hidden px-3 py-3 font-mono text-[9px] font-bold uppercase tracking-widest text-gray-500 sm:table-cell">
                  Route
                </th>

                <th className="w-[25%] px-2 py-3 text-right font-mono text-[9px] font-bold uppercase tracking-widest text-gray-500 sm:w-auto sm:px-3">
                  Amount
                </th>

                <th className="w-[27%] px-2 py-3 text-right font-mono text-[9px] font-bold uppercase tracking-widest text-gray-500 sm:w-auto sm:px-4">
                  Status
                </th>

              </tr>

            </thead>

            {/* TABLE BODY */}

            <tbody>

              {paginatedTransactions.map(
                (transaction) => {

                  const failed =
                    transaction.status === "Failed";

                  return (
                    <tr
                      key={transaction.id}
                      onClick={() =>
                        setSelectedTransaction(
                          transaction
                        )
                      }
                      className={`
                        cursor-pointer
                        border-b
                        border-black/10
                        transition-colors
                        ${
                          failed
                            ? "bg-red-50 hover:bg-red-100"
                            : "hover:bg-[#E8E9E2]"
                        }
                      `}
                    >

                      {/* ID */}

                      <td className="max-w-0 overflow-hidden text-ellipsis whitespace-nowrap px-2 py-3 font-mono text-[10px] font-bold text-[#14151A] sm:px-4 sm:text-xs">
                        {transaction.id}
                      </td>

                      {/* TIME */}

                      <td className="hidden whitespace-nowrap px-3 py-3 font-mono text-xs text-gray-600 sm:table-cell">
                        {transaction.time}
                      </td>

                      {/* TERMINAL */}

                      <td className="max-w-0 overflow-hidden px-2 py-3 sm:px-3">

                        <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">

                          <span className="min-w-0 truncate font-mono text-[10px] font-bold sm:text-xs">
                            {transaction.terminal}
                          </span>

                          <span
                            className={`
                              h-2
                              w-2
                              rounded-full
                              ${
                                transaction.terminalStatus ===
                                "online"
                                  ? "bg-green-500"
                                  : "bg-red-500"
                              }
                            `}
                          />

                        </div>

                      </td>

                      {/* ROUTE */}

                      <td className="hidden max-w-0 overflow-hidden text-ellipsis whitespace-nowrap px-3 py-3 font-mono text-xs text-gray-600 sm:table-cell">
                        {transaction.route}
                      </td>

                      {/* AMOUNT */}

                      <td className="whitespace-nowrap px-2 py-3 text-right font-mono text-[10px] font-bold sm:px-3 sm:text-xs">
                        {formatCurrency(
                          transaction.amount
                        )}
                      </td>

                      {/* STATUS */}

                      <td className="px-2 py-3 text-right sm:px-4">

                        <span
                          className={`
                            inline-flex
                            items-center
                            gap-1
                            border
                            px-2
                            py-1
                            font-mono
                            text-[8px]
                            font-bold
                            uppercase
                            leading-tight
                            tracking-wide
                            sm:gap-1.5
                            sm:text-[9px]
                            sm:tracking-widest
                            ${getStatusClasses(
                              transaction.status
                            )}
                          `}
                        >
                          <StatusIcon
                            status={
                              transaction.status
                            }
                          />

                          {transaction.status}
                        </span>

                      </td>

                    </tr>
                  );
                }
              )}

              {/* EMPTY STATE */}

              {paginatedTransactions.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="h-[300px] text-center"
                  >
                    <div className="flex flex-col items-center justify-center gap-2 text-gray-500">

                      <Search size={25} />

                      <p className="font-mono text-xs">
                        No transactions found matching
                        your criteria.
                      </p>

                    </div>
                  </td>
                </tr>
              )}

            </tbody>

          </table>
        </div>

        {/* ======================================= */}
        {/* FOOTER / PAGINATION */}
        {/* ======================================= */}

        <div className="flex items-center justify-between border-t border-black/20 bg-[#F0F1EB] px-3 py-2">

          <span className="font-mono text-[10px] text-gray-500">
            Showing {filteredTransactions.length}{" "}
            results
          </span>

          <div className="flex gap-2">

            <button
              onClick={() =>
                setCurrentPage((page) =>
                  Math.max(1, page - 1)
                )
              }
              disabled={currentPage === 1}
              className="
                border
                border-black
                bg-[#F9FAF3]
                px-3
                py-1
                font-mono
                text-[10px]
                transition-colors
                hover:bg-yellow-400
                disabled:cursor-not-allowed
                disabled:opacity-40
              "
            >
              Prev
            </button>

            <button
              onClick={() =>
                setCurrentPage((page) =>
                  Math.min(
                    totalPages,
                    page + 1
                  )
                )
              }
              disabled={
                currentPage === totalPages
              }
              className="
                border
                border-black
                bg-[#F9FAF3]
                px-3
                py-1
                font-mono
                text-[10px]
                transition-colors
                hover:bg-yellow-400
                disabled:cursor-not-allowed
                disabled:opacity-40
              "
            >
              Next
            </button>

          </div>
        </div>

      </section>

      {/* ========================================= */}
      {/* TRANSACTION DETAILS DRAWER */}
      {/* ========================================= */}

      {selectedTransaction && (
        <div
          className="
            fixed
            inset-0
            z-50
            flex
            justify-end
            bg-black/50
            backdrop-blur-sm
          "
          onClick={() =>
            setSelectedTransaction(null)
          }
        >

          <aside
            onClick={(e) =>
              e.stopPropagation()
            }
            className="
              flex
              h-full
              w-full
              max-w-md
              flex-col
              border-l-2
              border-black
              bg-[#F9FAF3]
              shadow-[-8px_0_0_0_#14151A]
            "
          >

            {/* DRAWER HEADER */}

            <div className="flex items-center justify-between border-b-2 border-black bg-[#F0F1EB] px-5 py-4">

              <h2 className="text-xl font-bold text-[#14151A]">
                Transaction Details
              </h2>

              <button
                onClick={() =>
                  setSelectedTransaction(
                    null
                  )
                }
                className="
                  flex
                  h-8
                  w-8
                  items-center
                  justify-center
                  transition-all
                  hover:bg-yellow-400
                  hover:rotate-90
                "
              >
                <X size={18} />
              </button>

            </div>

            {/* DRAWER CONTENT */}

            <div className="flex-1 overflow-y-auto p-5">

              <div className="flex flex-col gap-6">

                {/* AMOUNT */}

                <div className="border-2 border-black bg-[#EDEEE7] px-4 py-6 text-center shadow-[4px_4px_0_0_#14151A]">

                  <p className="font-mono text-[9px] uppercase tracking-widest text-gray-500">
                    Amount
                  </p>

                  <p className="mt-1 font-mono text-[32px] font-bold text-[#14151A]">
                    {formatCurrency(
                      selectedTransaction.amount
                    )}
                  </p>

                  <span
                    className={`
                      mt-3
                      inline-flex
                      items-center
                      gap-2
                      border
                      px-3
                      py-1
                      font-mono
                      text-[10px]
                      font-bold
                      uppercase
                      tracking-widest
                      ${getStatusClasses(
                        selectedTransaction.status
                      )}
                    `}
                  >
                    <StatusIcon
                      status={
                        selectedTransaction.status
                      }
                    />

                    {selectedTransaction.status}
                  </span>

                </div>

                {/* DETAILS */}

                <div className="grid grid-cols-2 gap-y-5 border-t border-black/20 pt-5">

                  <DetailLabel label="Transaction ID" />
                  <DetailValue
                    value={
                      selectedTransaction.id
                    }
                  />

                  <DetailLabel label="Date & Time" />
                  <DetailValue
                    value={`Today, ${selectedTransaction.time}`}
                  />

                  <DetailLabel label="Terminal ID" />
                  <DetailValue
                    value={
                      selectedTransaction.terminal
                    }
                  />

                  <DetailLabel label="Route" />
                  <DetailValue
                    value={
                      selectedTransaction.route
                    }
                  />

                  <DetailLabel label="Card Hash" />
                  <DetailValue value="**** **** **** 4921" />

                  <DetailLabel label="Processing Fee (1.5%)" />

                  <div className="text-right font-mono text-xs font-bold text-red-500">
                    -{" "}
                    {formatCurrency(
                      selectedTransaction.amount *
                        0.015
                    )}
                  </div>

                </div>

              </div>

            </div>

            {/* DRAWER ACTIONS */}

            <div className="flex flex-col gap-2 border-t-2 border-black bg-[#EDEEE7] p-4">

              {/* RECEIPT */}

              <button
                onClick={
                  handleDownloadReceipt
                }
                className="
                  flex
                  w-full
                  items-center
                  justify-center
                  gap-2
                  border
                  border-black
                  bg-[#F9FAF3]
                  px-4
                  py-2
                  font-mono
                  text-xs
                  font-bold
                  shadow-[2px_2px_0_0_#14151A]
                  transition-all
                  hover:bg-yellow-400
                  active:translate-x-[2px]
                  active:translate-y-[2px]
                  active:shadow-none
                "
              >
                <Download size={16} />
                Download Receipt
              </button>

              {/* REFUND */}

              <button
                onClick={handleRefund}
                disabled={
                  selectedTransaction.status ===
                  "Reversed"
                }
                className="
                  flex
                  w-full
                  items-center
                  justify-center
                  gap-2
                  border
                  border-red-500
                  px-4
                  py-2
                  font-mono
                  text-xs
                  font-bold
                  text-red-500
                  transition-all
                  hover:bg-red-50
                  disabled:cursor-not-allowed
                  disabled:opacity-40
                "
              >
                <RotateCcw size={16} />

                {selectedTransaction.status ===
                "Reversed"
                  ? "Already Refunded"
                  : "Issue Refund"}
              </button>

            </div>

          </aside>
        </div>
      )}
    </div>
  );
};

/* ============================================= */
/* DETAIL COMPONENTS                            */
/* ============================================= */

const DetailLabel = ({
  label,
}: {
  label: string;
}) => {
  return (
    <span className="font-mono text-[10px] uppercase tracking-wide text-gray-500">
      {label}
    </span>
  );
};

const DetailValue = ({
  value,
}: {
  value: string;
}) => {
  return (
    <span className="break-all text-right font-mono text-xs font-bold text-[#14151A]">
      {value}
    </span>
  );
};

export default TransactionsPage;