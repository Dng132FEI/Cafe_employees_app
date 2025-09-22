import React from "react";
import IconButton from "@mui/material/IconButton";
import EditSquareIcon from "@mui/icons-material/EditSquare";

const EditButtonRenderer: React.FC<any> = (props) => {
  /**
   * On button click, inform parent component to delete row.
   */
  const handleClick = () => {
    const targetRow = props.node.data;
    props.onEdit(targetRow);
  };

  return (
    <div>
      <IconButton aria-label="edit" onClick={handleClick}>
        <EditSquareIcon></EditSquareIcon>
      </IconButton>
    </div>
  );
};

export default EditButtonRenderer;
