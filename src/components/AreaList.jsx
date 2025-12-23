// import React, { useContext } from "react";
// import { AreaContext } from "../context/AreaContext.jsx";
// import AreaCard from "./AreaCard.jsx";

// const AreaList = () => {
//   const { problems } = useContext(AreaContext);

//   const containerStyle = {
//     display: "flex",
//     flexWrap: "wrap", // allows wrapping to second row if needed
//     justifyContent: "center",
//     gap: "15px",
//     backgroundColor: "#121212",
//     padding: "20px",
//   };

//   return (
//     <div style={containerStyle}>
//       {problems.map((problem) => (
//         <AreaCard key={problem.name} problem={problem} />
//       ))}
//     </div>
//   );
// };

// export default AreaList;

import React, { useContext } from "react";
import { AreaContext } from "../context/AreaContext";
import AreaCard from "./AreaCard";

const AreaList = () => {
  const { problems } = useContext(AreaContext);

  const containerStyle = {
    display: "flex",
    flexWrap: "wrap", // allows wrapping to 2nd row if needed
    justifyContent: "center",
    gap: "15px",
    backgroundColor: "#121212",
    padding: "20px",
    width: "100%",
  };

  if (!problems) return null; // Safety check

  return (
    <div style={containerStyle}>
      {problems.map((problem) => (
        <AreaCard key={problem.name} problem={problem} />
      ))}
    </div>
  );
};

export default AreaList;
