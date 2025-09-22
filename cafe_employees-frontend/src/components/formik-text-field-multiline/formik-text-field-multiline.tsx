import React from "react";
import { TextField } from "@mui/material";
import { useField, ErrorMessage } from "formik";

import "./formik-text-field-multiline.scss";

const FormikTextFieldMultiline: React.FC<any> = ({ options, ...props }) => {
  const [field] = useField(props.field.name);

  return (
    <>
      <TextField
        row
        multiline
        {...props}
        id={field.name}
        name={field.name}
        value={field.value}
        onChange={field.onChange}
        onBlur={field.onBlur}
        rows={5}
      ></TextField>
      <ErrorMessage
        name={field.name}
        component="div"
        className="error-message"
      />
    </>
  );
};

export default FormikTextFieldMultiline;
