import React from "react";
import { useMemo } from "react";
import { AgGridReact } from "ag-grid-react";
import { TableDetailsParams } from "../../models/table-details.model";

const PAGINATION_PAGE_SIZE = 10;

/**
 * Table display reusable component.
 *
 *
 */
const TableDisplay = ({ rowData, colDefs, loading }: TableDetailsParams) => {
  const containerStyle = useMemo(() => ({ width: "100%", height: "100%" }), []);
  const gridStyle = useMemo(() => ({ height: "100%", width: "100%" }), []);

  return (
    <div style={containerStyle}>
      <div style={gridStyle}>
        <AgGridReact
          rowData={rowData}
          columnDefs={colDefs}
          loading={loading}
          pagination={true}
          paginationPageSize={PAGINATION_PAGE_SIZE}
        ></AgGridReact>
      </div>
    </div>
  );
};

export default TableDisplay;
