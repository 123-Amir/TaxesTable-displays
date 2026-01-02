import { useState, useEffect } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  ColumnDef,
  SortingState,
  ColumnFiltersState,
} from '@tanstack/react-table';
import type { Tax } from '../types/tax';
import { taxApi } from '../api/taxApi';

export const useTaxesTable = () => {
  const [data, setData] = useState<Tax[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [globalFilter, setGlobalFilter] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const taxes = await taxApi.getTaxes();
        setData(taxes);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to fetch taxes';
        setError(message);
        setData([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const columns: ColumnDef<Tax>[] = [
    {
      accessorKey: 'id',
      header: 'ID',
      cell: (info) => info.getValue(),
      size: 80,
    },
    {
      accessorKey: 'name',
      header: 'Name',
      cell: (info) => info.getValue(),
    },
    {
      accessorKey: 'country',
      header: 'Country',
      cell: (info) => info.getValue(),
    },
    {
      accessorKey: 'tax',
      header: 'Tax Rate',
      cell: (info) => {
        const value = info.getValue();
        return value !== undefined && value !== null ? `${value}%` : 'N/A';
      },
    },
    {
      accessorKey: 'date',
      header: 'Date',
      cell: (info) => {
        const date = info.getValue();
        return date ? new Date(date as string).toLocaleDateString() : 'N/A';
      },
    },
    {
      accessorKey: 'createdAt',
      header: 'Created At',
      cell: (info) => new Date(info.getValue() as string).toLocaleDateString(),
    },
    {
      id: 'actions',
      header: 'Actions',
      cell: (info) => {
        const tax = info.row.original;
        return `Edit-${tax.id}`;
      },
      size: 60,
    },
  ];

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      columnFilters,
      globalFilter,
    },
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: {
      pagination: {
        pageSize: 10,
      },
    },
  });

  return {
    table,
    loading,
    error,
    globalFilter,
    setGlobalFilter,
  };
};
