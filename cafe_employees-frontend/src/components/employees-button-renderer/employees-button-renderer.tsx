import React from "react";
import IconButton from "@mui/material/IconButton";
import PersonIcon from "@mui/icons-material/Person";

const EmployeesButtonRenderer: React.FC<any> = (props) => {
  /**
   * On button click, inform parent component to delete row.
   */
  const handleClick = () => {
    const targetRow = props.node.data;
    props.onViewEmployees(targetRow);
  };

  return (
    <div>
      <IconButton aria-label="employees" onClick={handleClick}>
        <PersonIcon></PersonIcon>
      </IconButton>
    </div>
  );
};

export default EmployeesButtonRenderer;
