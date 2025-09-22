import React from "react";
import IconButton from "@mui/material/IconButton";
import DeleteIcon from "@mui/icons-material/Delete";

const DeleteButtonRenderer: React.FC<any> = (props) => {
  /**
   * On button click, inform parent component to delete row.
   */
  const handleClick = () => {
    const targetRow = props.node.data;
    props.onDelete(targetRow);
  };

  return (
    <div>
      <IconButton aria-label="delete" onClick={handleClick}>
        <DeleteIcon></DeleteIcon>
      </IconButton>
    </div>
  );
};

export default DeleteButtonRenderer;
