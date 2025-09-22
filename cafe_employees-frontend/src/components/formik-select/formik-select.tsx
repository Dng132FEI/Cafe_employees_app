import React from "react";
import { Select, FormControl, MenuItem, InputLabel } from "@mui/material";
import { useField, ErrorMessage } from "formik";

import "./formik-select.scss";

const FormikSelect: React.FC<any> = ({ options, ...props }) => {
  const [field, meta] = useField(props.field.name);

  return (
    <FormControl error={meta.touched && meta.error} {...props}>
      <InputLabel id={`${field.name}-label`}>{props.label}</InputLabel>
      <Select
        labelId={`${field.name}-label`}
        id={field.name}
        name={field.name}
        value={field.value || ""}
        onChange={field.onChange}
        onBlur={field.onBlur}
        label={props.label}
      >
        {options.map((option: { label: string; value: string }) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </Select>
      <ErrorMessage
        name={field.name}
        component="div"
        className="error-message"
      />
    </FormControl>
  );
};

export default FormikSelect;
