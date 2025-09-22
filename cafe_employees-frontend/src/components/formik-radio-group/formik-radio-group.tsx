import React, { useEffect } from "react";
import { RadioGroup, FormLabel, FormControlLabel, Radio } from "@mui/material";
import { makeStyles } from "@mui/styles";
import { useField, ErrorMessage } from "formik";

import "./formik-radio-group.scss";

const useStyles = makeStyles((theme: any) => ({
  leftAlignedLabel: {
    textAlign: "left",
    width: "100%", // Ensure the label takes full width for alignment
  },
}));

const FormikRadioGroup: React.FC<any> = ({ options, ...props }) => {
  const [field, meta] = useField(props.field.name);
  const classes = useStyles();

  return (
    <>
      <FormLabel
        id={`formik-label-${props.label}`}
        htmlFor={field.name}
        className={classes.leftAlignedLabel}
      >
        {props.label}
      </FormLabel>
      <RadioGroup
        row
        {...props}
        id={field.name}
        name={field.name}
        value={field.value}
        onChange={field.onChange}
        onBlur={field.onBlur}
        sx={{
          justifyContent: "center",
        }}
      >
        {options.map((option: { label: string; value: string }) => (
          <FormControlLabel
            data-testid={`radio-${option.value}`}
            key={option.value}
            value={option.value}
            control={<Radio />}
            label={option.label}
          />
        ))}
      </RadioGroup>
      <ErrorMessage
        name={field.name}
        component="div"
        className="error-message"
      />
    </>
  );
};

export default FormikRadioGroup;
