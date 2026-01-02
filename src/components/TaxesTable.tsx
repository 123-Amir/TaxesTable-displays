import { useState } from 'react';
import { flexRender } from '@tanstack/react-table';
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, Search, AlertCircle, Edit } from 'lucide-react';
import { useTaxesTable } from '../hooks/useTaxesTable';
import { EditTaxModal } from './EditTaxModal';
import type { Tax } from '../types/tax';
import IconButton from './ui/IconButton';
import { Input } from './ui/Input';

export const TaxesTable = () => {
  const { table, loading, error, globalFilter, setGlobalFilter } = useTaxesTable();
  const [selectedTax, setSelectedTax] = useState<Tax | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleEditClick = (tax: Tax) => {
    setSelectedTax(tax);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setSelectedTax(null);
  };

  const handleSave = (updatedTax: Tax) => {
    const currentData = table.options.data;
    const updatedData = currentData.map((item) =>
      item.id === updatedTax.id ? updatedTax : item
    );
    table.options.data = updatedData;
    table.resetRowSelection();
  };

  if (loading) {
    return (
      <div className="ds-loading-container">
        <div className="ds-loading-content">
          <div className="ds-loading-spinner"></div>
          <p className="ds-loading-text">Loading taxes...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="ds-error-container">
        <div className="ds-error-card">
          <div className="ds-error-header">
            <AlertCircle className="ds-error-icon" />
            <div>
              <h2 className="ds-error-title">Error Loading Taxes</h2>
              <p className="ds-error-message">{error}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const rowCount = table.getRowModel().rows.length;

  return (
    <div className="ds-page">
      <div className="ds-page-container">
        <div className="ds-page-header">
          <h1 className="ds-page-title">Taxes</h1>
          <p className="ds-page-subtitle">Manage and view tax information</p>
        </div>

        <div style={{ marginBottom: 'var(--spacing-4)' }}>
          <div className="ds-search-input-wrapper">
            <Search className="ds-search-icon" />
            <Input
              type="text"
              value={globalFilter ?? ''}
              onChange={(e) => setGlobalFilter(e.target.value)}
              placeholder="Search taxes..."
              className="ds-search-input"
            />
          </div>
        </div>

        <div className="ds-table-wrapper">
          <div style={{ overflowX: 'auto' }}>
            <table className="ds-table">
              <thead>
                {table.getHeaderGroups().map((headerGroup) => (
                  <tr key={headerGroup.id}>
                    {headerGroup.headers.map((header) => (
                      <th
                        key={header.id}
                        onClick={header.column.getToggleSortingHandler()}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)' }}>
                          {flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                          {header.column.getIsSorted() && (
                            <span className="ds-table-sort-indicator">
                              {header.column.getIsSorted() === 'asc' ? '↑' : '↓'}
                            </span>
                          )}
                        </div>
                      </th>
                    ))}
                  </tr>
                ))}
              </thead>
              <tbody>
                {rowCount > 0 ? (
                  table.getRowModel().rows.map((row) => (
                    <tr key={row.id}>
                      {row.getVisibleCells().map((cell) => (
                        <td key={cell.id}>
                          {cell.column.id === 'actions' ? (
                            <IconButton
                              onClick={() => handleEditClick(row.original)}
                              className="ds-table-action-button"
                              aria-label={`Edit tax ${row.original.id}`}
                              title="Edit"
                            >
                              <Edit className="ds-table-action-icon" />
                            </IconButton>
                          ) : (
                            flexRender(cell.column.columnDef.cell, cell.getContext())
                          )}
                        </td>
                      ))}
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={table.getAllColumns().length} className="ds-table-empty">
                      No taxes found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="ds-table-footer">
            <div>
              {rowCount > 0 ? (
                <>
                  Showing page {table.getState().pagination.pageIndex + 1} of{' '}
                  {table.getPageCount()} ({rowCount} results)
                </>
              ) : (
                'No results'
              )}
            </div>

            {rowCount > 0 && (
              <div className="ds-pagination">
                <button
                  onClick={() => table.setPageIndex(0)}
                  disabled={!table.getCanPreviousPage()}
                  className="ds-pagination-button"
                  aria-label="First page"
                >
                  <ChevronsLeft className="ds-pagination-icon" />
                </button>
                <button
                  onClick={() => table.previousPage()}
                  disabled={!table.getCanPreviousPage()}
                  className="ds-pagination-button"
                  aria-label="Previous page"
                >
                  <ChevronLeft className="ds-pagination-icon" />
                </button>
                <button
                  onClick={() => table.nextPage()}
                  disabled={!table.getCanNextPage()}
                  className="ds-pagination-button"
                  aria-label="Next page"
                >
                  <ChevronRight className="ds-pagination-icon" />
                </button>
                <button
                  onClick={() => table.setPageIndex(table.getPageCount() - 1)}
                  disabled={!table.getCanNextPage()}
                  className="ds-pagination-button"
                  aria-label="Last page"
                >
                  <ChevronsRight className="ds-pagination-icon" />
                </button>
              </div>
            )}
          </div>
        </div>

        {selectedTax && (
          <EditTaxModal
            tax={selectedTax}
            isOpen={isModalOpen}
            onClose={handleModalClose}
            onSave={handleSave}
          />
        )}
      </div>
    </div>
  );
};
