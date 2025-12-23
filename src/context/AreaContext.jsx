// // // import { createContext, useState } from "react";
// // // import { initialAreaData } from "../data/areaData";

// // // export const AreaContext = createContext();

// // // export const AreaProvider = ({ children }) => {
// // //   const [area, setArea] = useState("Raj Nagar Extension");
// // //   const [data, setData] = useState(initialAreaData);

// // //   const incrementProblem = (problemName) => {
// // //     setData((prev) =>
// // //       prev.map((p) =>
// // //         p.name === problemName ? { ...p, value: p.value + 10 } : p
// // //       )
// // //     );
// // //   };

// // //   return (
// // //     <AreaContext.Provider value={{ area, setArea, data, incrementProblem }}>
// // //       {children}
// // //     </AreaContext.Provider>
// // //   );
// // // };
// // import React, { createContext, useState } from "react";

// // export const AreaContext = createContext();

// // export const AreaProvider = ({ children }) => {
// //   const [problems, setProblems] = useState([
// //     { name: "Nandgram", value: 5 },
// //     { name: "Indirapuram", value: 8 },
// //     { name: "Vasundhara", value: 12 },
// //     { name: "Kaushambi", value: 3 },
// //     { name: "Raj Nagar", value: 10 },
// //   ]);

// //   const incrementProblem = (name) => {
// //     setProblems((prev) =>
// //       prev.map((p) => (p.name === name ? { ...p, value: p.value + 1 } : p))
// //     );
// //   };

// //   return (
// //     <AreaContext.Provider value={{ problems, incrementProblem }}>
// //       {children}
// //     </AreaContext.Provider>
// //   );
// // };

// import React, { createContext, useState } from "react";

// export const AreaContext = createContext();

// export const AreaProvider = ({ children }) => {
//   const [area, setArea] = useState("Raj Nagar Extension");

//   const [problems, setProblems] = useState([
//     {
//       name: "Raj Nagar Extension - Road",
//       value: 5,
//       color: "#2ecc71",
//       area: "Raj Nagar Extension",
//     },
//     {
//       name: "Raj Nagar Extension - Water",
//       value: 3,
//       color: "#f1c40f",
//       area: "Raj Nagar Extension",
//     },
//     {
//       name: "Indirapuram - Road",
//       value: 8,
//       color: "#e74c3c",
//       area: "Indirapuram",
//     },
//     {
//       name: "Indirapuram - Electricity",
//       value: 6,
//       color: "#f1c40f",
//       area: "Indirapuram",
//     },
//     {
//       name: "Vasundhara - Waste",
//       value: 12,
//       color: "#e74c3c",
//       area: "Vasundhara",
//     },
//   ]);

//   const incrementProblem = (name) => {
//     setProblems((prev) =>
//       prev.map((p) => (p.name === name ? { ...p, value: p.value + 1 } : p))
//     );
//   };

//   const decrementProblem = (name) => {
//     setProblems((prev) =>
//       prev.map((p) =>
//         p.name === name && p.value > 0 ? { ...p, value: p.value - 1 } : p
//       )
//     );
//   };

//   // Filter problems by selected area
//   const data = problems.filter((p) => p.area === area);

//   return (
//     <AreaContext.Provider
//       value={{
//         area,
//         setArea,
//         problems,
//         incrementProblem,
//         decrementProblem,
//         data,
//       }}
//     >
//       {children}
//     </AreaContext.Provider>
//   );
// };

import React, { createContext, useState } from "react";

export const AreaContext = createContext();

export const AreaProvider = ({ children }) => {
  const [selectedArea, setSelectedArea] = useState(""); // for dropdown
  const [areas, setAreas] = useState({
    Nandgram: [
      { name: "Traffic", value: 5 },
      { name: "Road", value: 4 },
      { name: "Electricity", value: 6 },
      { name: "Waste", value: 7 },
      { name: "Pollution", value: 3 },
    ],
    Indirapuram: [
      { name: "Traffic", value: 8 },
      { name: "Road", value: 6 },
      { name: "Electricity", value: 10 },
      { name: "Waste", value: 9 },
      { name: "Pollution", value: 4 },
    ],
    Vasundhara: [
      { name: "Traffic", value: 12 },
      { name: "Road", value: 9 },
      { name: "Electricity", value: 8 },
      { name: "Waste", value: 11 },
      { name: "Pollution", value: 6 },
    ],
    Kaushambi: [
      { name: "Traffic", value: 3 },
      { name: "Road", value: 4 },
      { name: "Electricity", value: 5 },
      { name: "Waste", value: 3 },
      { name: "Pollution", value: 2 },
    ],
    "Raj Nagar": [
      { name: "Traffic", value: 10 },
      { name: "Road", value: 9 },
      { name: "Electricity", value: 7 },
      { name: "Waste", value: 8 },
      { name: "Pollution", value: 5 },
    ],
  });

  const getColor = (value) => {
    if (value > 10) return "#e74c3c"; // red
    if (value > 5) return "#f1c40f"; // yellow
    return "#2ecc71"; // green
  };

  const incrementProblem = (area, name) => {
    setAreas((prev) => ({
      ...prev,
      [area]: prev[area].map((p) =>
        p.name === name ? { ...p, value: p.value + 1 } : p
      ),
    }));
  };

  const decrementProblem = (area, name) => {
    setAreas((prev) => ({
      ...prev,
      [area]: prev[area].map((p) =>
        p.name === name && p.value > 0 ? { ...p, value: p.value - 1 } : p
      ),
    }));
  };

  return (
    <AreaContext.Provider
      value={{
        areas,
        selectedArea,
        setSelectedArea,
        incrementProblem,
        decrementProblem,
        getColor,
      }}
    >
      {children}
    </AreaContext.Provider>
  );
};
