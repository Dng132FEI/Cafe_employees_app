import React from "react";

import Typography from "@mui/material/Typography";

const LogoRenderer: React.FC<any> = (props) => {
  if (props.value) {
    return (
      <img
        className="cafe-listing-page__img-container"
        alt="Company logo"
        src={props.value}
      ></img>
    );
  } else {
    return <Typography variant="body1">No logo uploaded</Typography>;
  }
};

export default LogoRenderer;
