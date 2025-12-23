// // // // // // // // // import React, { useContext } from "react";
// // // // // // // // // import { AreaContext } from "../context/AreaContext";

// // // // // // // // // const AreaCard = ({ problem }) => {
// // // // // // // // //   const { incrementProblem } = useContext(AreaContext);

// // // // // // // // //   return (
// // // // // // // // //     <div
// // // // // // // // //       className="p-4 bg-white rounded-lg shadow-md hover:scale-105 transition-transform cursor-pointer"
// // // // // // // // //       onClick={() => incrementProblem(problem.name)}
// // // // // // // // //     >
// // // // // // // // //       <h3 className="font-semibold text-gray-700">{problem.name}</h3>
// // // // // // // // //       <p className="text-blue-600 font-bold text-xl">{problem.value}</p>
// // // // // // // // //     </div>
// // // // // // // // //   );
// // // // // // // // // };

// // // // // // // // // export default AreaCard;

// // // // // // // // import React, { useContext } from "react";
// // // // // // // // import { AreaContext } from "../context/AreaContext";

// // // // // // // // const AreaCard = ({ problem }) => {
// // // // // // // //   const { incrementProblem } = useContext(AreaContext);

// // // // // // // //   // Determine border color based on problem count
// // // // // // // //   const getBorderColor = (value) => {
// // // // // // // //     if (value > 15) return "#e74c3c"; // Red = critical
// // // // // // // //     if (value > 8) return "#f1c40f"; // Yellow = moderate
// // // // // // // //     return "#2ecc71"; // Green = stable
// // // // // // // //   };

// // // // // // // //   const cardStyle = {
// // // // // // // //     border: `4px solid ${getBorderColor(problem.value)}`,
// // // // // // // //     borderRadius: "15px",
// // // // // // // //     padding: "20px",
// // // // // // // //     backgroundColor: "#fff",
// // // // // // // //     boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
// // // // // // // //     cursor: "pointer",
// // // // // // // //     transition: "transform 0.3s ease, box-shadow 0.3s ease",
// // // // // // // //     aspectRatio: "1 / 1",
// // // // // // // //     display: "flex",
// // // // // // // //     flexDirection: "column",
// // // // // // // //     justifyContent: "center",
// // // // // // // //     alignItems: "center",
// // // // // // // //     textAlign: "center",
// // // // // // // //     flex: "1 1 300px", // for 2 cards per row
// // // // // // // //     margin: "10px",
// // // // // // // //   };

// // // // // // // //   const containerStyle = {
// // // // // // // //     display: "flex",
// // // // // // // //     flexWrap: "wrap",
// // // // // // // //     justifyContent: "center",
// // // // // // // //   };

// // // // // // // //   return (
// // // // // // // //     <div style={containerStyle}>
// // // // // // // //       <div
// // // // // // // //         style={cardStyle}
// // // // // // // //         onClick={() => incrementProblem(problem.name)}
// // // // // // // //         onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
// // // // // // // //         onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
// // // // // // // //       >
// // // // // // // //         <h3
// // // // // // // //           style={{
// // // // // // // //             fontSize: "1.5rem",
// // // // // // // //             fontWeight: "600",
// // // // // // // //             marginBottom: "10px",
// // // // // // // //           }}
// // // // // // // //         >
// // // // // // // //           {problem.name}
// // // // // // // //         </h3>
// // // // // // // //         <p style={{ fontSize: "1.3rem", fontWeight: "bold", color: "#0077cc" }}>
// // // // // // // //           {problem.value} Issues
// // // // // // // //         </p>
// // // // // // // //       </div>
// // // // // // // //     </div>
// // // // // // // //   );
// // // // // // // // };

// // // // // // // // export default AreaCard;

// // // // // // // import React, { useContext } from "react";
// // // // // // // import { AreaContext } from "../context/AreaContext";

// // // // // // // const AreaCard = ({ problem }) => {
// // // // // // //   const { incrementProblem } = useContext(AreaContext);

// // // // // // //   // Determine border color based on problem count
// // // // // // //   const getBorderColor = (value) => {
// // // // // // //     if (value > 15) return "#e74c3c"; // Red = critical
// // // // // // //     if (value > 8) return "#f1c40f"; // Yellow = moderate
// // // // // // //     return "#2ecc71"; // Green = stable
// // // // // // //   };

// // // // // // //   const cardStyle = {
// // // // // // //     border: `4px solid ${getBorderColor(problem.value)}`,
// // // // // // //     borderRadius: "12px",
// // // // // // //     padding: "15px",
// // // // // // //     backgroundColor: "#1e1e2f", // Dark background
// // // // // // //     color: "#ffffff", // White text for contrast
// // // // // // //     boxShadow: "0 4px 15px rgba(0,0,0,0.3)",
// // // // // // //     cursor: "pointer",
// // // // // // //     transition: "transform 0.3s ease, box-shadow 0.3s ease",
// // // // // // //     aspectRatio: "1 / 1",
// // // // // // //     display: "flex",
// // // // // // //     flexDirection: "column",
// // // // // // //     justifyContent: "center",
// // // // // // //     alignItems: "center",
// // // // // // //     textAlign: "center",
// // // // // // //     flex: "2 1 200px", // smaller width so 2+ cards fit per row
// // // // // // //     margin: "10px",
// // // // // // //     minWidth: "200px", // ensure cards don't shrink too much
// // // // // // //     maxWidth: "200px", // control max size
// // // // // // //     minHeight: "200px",
// // // // // // //   };

// // // // // // //   const containerStyle = {
// // // // // // //     display: "flex",
// // // // // // //     flexWrap: "wrap",
// // // // // // //     justifyContent: "center",
// // // // // // //     gap: "20px",
// // // // // // //     padding: "20px",
// // // // // // //     backgroundColor: "#121212", // page dark background
// // // // // // //     minHeight: "100vh",
// // // // // // //   };

// // // // // // //   return (
// // // // // // //     <div style={containerStyle}>
// // // // // // //       <div
// // // // // // //         style={cardStyle}
// // // // // // //         onClick={() => incrementProblem(problem.name)}
// // // // // // //         onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
// // // // // // //         onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
// // // // // // //       >
// // // // // // //         <h3
// // // // // // //           style={{
// // // // // // //             fontSize: "1.3rem",
// // // // // // //             fontWeight: "600",
// // // // // // //             marginBottom: "10px",
// // // // // // //           }}
// // // // // // //         >
// // // // // // //           {problem.name}
// // // // // // //         </h3>
// // // // // // //         <p style={{ fontSize: "1.2rem", fontWeight: "bold", color: "#00bfff" }}>
// // // // // // //           {problem.value} Issues
// // // // // // //         </p>
// // // // // // //       </div>
// // // // // // //     </div>
// // // // // // //   );
// // // // // // // };

// // // // // // // export default AreaCard;

// // // // // // import React, { useContext } from "react";
// // // // // // import { AreaContext } from "../context/AreaContext";

// // // // // // const AreaCard = ({ problem }) => {
// // // // // //   const { incrementProblem } = useContext(AreaContext);

// // // // // //   // Color based on problem count
// // // // // //   const getBorderColor = (value) => {
// // // // // //     if (value > 15) return "#e74c3c"; // Red = critical
// // // // // //     if (value > 8) return "#f1c40f"; // Yellow = moderate
// // // // // //     return "#2ecc71"; // Green = stable
// // // // // //   };

// // // // // //   const cardStyle = {
// // // // // //     border: `3px solid ${getBorderColor(problem.value)}`,
// // // // // //     borderRadius: "12px",
// // // // // //     backgroundColor: "#1e1e2f",
// // // // // //     color: "#fff",
// // // // // //     width: "180px", // fixed width
// // // // // //     height: "120px", // small height
// // // // // //     display: "flex",
// // // // // //     flexDirection: "column",
// // // // // //     justifyContent: "center",
// // // // // //     alignItems: "center",
// // // // // //     textAlign: "center",
// // // // // //     marginRight: "15px",
// // // // // //     cursor: "pointer",
// // // // // //     transition: "transform 0.3s ease, box-shadow 0.3s ease",
// // // // // //     flexShrink: 0, // prevents shrinking
// // // // // //   };

// // // // // //   const containerStyle = {
// // // // // //     display: "flex",
// // // // // //     overflowX: "auto", // horizontal scroll
// // // // // //     padding: "20px",
// // // // // //     gap: "10px",
// // // // // //     backgroundColor: "#121212",
// // // // // //     width: "100%",
// // // // // //   };

// // // // // //   return (
// // // // // //     <div style={containerStyle}>
// // // // // //       <div
// // // // // //         style={cardStyle}
// // // // // //         onClick={() => incrementProblem(problem.name)}
// // // // // //         onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.08)")}
// // // // // //         onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
// // // // // //       >
// // // // // //         <h3
// // // // // //           style={{ fontSize: "1rem", fontWeight: "600", marginBottom: "5px" }}
// // // // // //         >
// // // // // //           {problem.name}
// // // // // //         </h3>
// // // // // //         <p style={{ fontSize: "1rem", fontWeight: "bold", color: "#00bfff" }}>
// // // // // //           {problem.value} Issues
// // // // // //         </p>
// // // // // //       </div>
// // // // // //     </div>
// // // // // //   );
// // // // // // };

// // // // // // export default AreaCard;

// // // // // import React, { useContext } from "react";
// // // // // import { AreaContext } from "../context/AreaContext";

// // // // // const AreaCard = ({ problem }) => {
// // // // //   const { incrementProblem } = useContext(AreaContext);

// // // // //   const getBorderColor = (value) => {
// // // // //     if (value > 15) return "#e74c3c"; // Red
// // // // //     if (value > 8) return "#f1c40f"; // Yellow
// // // // //     return "#2ecc71"; // Green
// // // // //   };

// // // // //   const cardStyle = {
// // // // //     borderRadius: "12px",
// // // // //     backgroundColor: "#1e1e2f",
// // // // //     color: "#fff",
// // // // //     width: "180px",
// // // // //     height: "120px",
// // // // //     display: "flex",
// // // // //     flexDirection: "column",
// // // // //     justifyContent: "center",
// // // // //     alignItems: "center",
// // // // //     textAlign: "center",
// // // // //     marginRight: "15px",
// // // // //     cursor: "pointer",
// // // // //     transition: "transform 0.3s ease, box-shadow 0.3s ease, border 0.3s ease",
// // // // //     flexShrink: 0,
// // // // //     border: `3px solid ${getBorderColor(problem.value)}`, // default border
// // // // //   };

// // // // //   const containerStyle = {
// // // // //     display: "flex",
// // // // //     overflowX: "auto",
// // // // //     padding: "20px",
// // // // //     gap: "10px",
// // // // //     backgroundColor: "#121212",
// // // // //     width: "100%",
// // // // //   };

// // // // //   // Border hover effect
// // // // //   const handleMouseEnter = (e) => {
// // // // //     e.currentTarget.style.transform = "scale(1.08)";
// // // // //     e.currentTarget.style.border = `3px solid #00ffff`; // glowing border on hover
// // // // //     e.currentTarget.style.boxShadow = "0 0 15px #00ffff";
// // // // //   };

// // // // //   const handleMouseLeave = (e) => {
// // // // //     e.currentTarget.style.transform = "scale(1)";
// // // // //     e.currentTarget.style.border = `3px solid ${getBorderColor(problem.value)}`;
// // // // //     e.currentTarget.style.boxShadow = "0 4px 15px rgba(0,0,0,0.3)";
// // // // //   };

// // // // //   return (
// // // // //     <div style={containerStyle}>
// // // // //       <div
// // // // //         style={cardStyle}
// // // // //         onClick={() => incrementProblem(problem.name)}
// // // // //         onMouseEnter={handleMouseEnter}
// // // // //         onMouseLeave={handleMouseLeave}
// // // // //       >
// // // // //         <h3
// // // // //           style={{ fontSize: "1rem", fontWeight: "600", marginBottom: "5px" }}
// // // // //         >
// // // // //           {problem.name}
// // // // //         </h3>
// // // // //         <p style={{ fontSize: "1rem", fontWeight: "bold", color: "#00bfff" }}>
// // // // //           {problem.value} Issues
// // // // //         </p>
// // // // //       </div>
// // // // //     </div>
// // // // //   );
// // // // // };

// // // // // export default AreaCard;

// // // // import React, { useContext } from "react";
// // // // import { AreaContext } from "../context/AreaContext";

// // // // const AreaCard = ({ problem }) => {
// // // //   const { incrementProblem } = useContext(AreaContext);

// // // //   const getBorderColor = (value) => {
// // // //     if (value > 15) return "#e74c3c";
// // // //     if (value > 8) return "#f1c40f";
// // // //     return "#2ecc71";
// // // //   };

// // // //   const cardStyle = {
// // // //     borderRadius: "12px",
// // // //     backgroundColor: "#1e1e2f",
// // // //     color: "#fff",
// // // //     width: "180px",
// // // //     height: "120px",
// // // //     display: "flex",
// // // //     flexDirection: "column",
// // // //     justifyContent: "center",
// // // //     alignItems: "center",
// // // //     textAlign: "center",
// // // //     margin: "10px",
// // // //     cursor: "pointer",
// // // //     transition: "transform 0.3s ease, box-shadow 0.3s ease, border 0.3s ease",
// // // //     border: `3px solid ${getBorderColor(problem.value)}`,
// // // //     flexShrink: 0,
// // // //   };

// // // //   const handleMouseEnter = (e) => {
// // // //     e.currentTarget.style.transform = "scale(1.08)";
// // // //     e.currentTarget.style.border = `3px solid #00ffff`;
// // // //     e.currentTarget.style.boxShadow = "0 0 15px #00ffff";
// // // //   };

// // // //   const handleMouseLeave = (e) => {
// // // //     e.currentTarget.style.transform = "scale(1)";
// // // //     e.currentTarget.style.border = `3px solid ${getBorderColor(problem.value)}`;
// // // //     e.currentTarget.style.boxShadow = "0 4px 15px rgba(0,0,0,0.3)";
// // // //   };

// // // //   return (
// // // //     <div
// // // //       style={cardStyle}
// // // //       onClick={() => incrementProblem(problem.name)}
// // // //       onMouseEnter={handleMouseEnter}
// // // //       onMouseLeave={handleMouseLeave}
// // // //     >
// // // //       <h3 style={{ fontSize: "1rem", fontWeight: "600", marginBottom: "5px" }}>
// // // //         {problem.name}
// // // //       </h3>
// // // //       <p style={{ fontSize: "1rem", fontWeight: "bold", color: "#00bfff" }}>
// // // //         {problem.value} Issues
// // // //       </p>
// // // //     </div>
// // // //   );
// // // // };

// // // // export default AreaCard;

// // // import React, { useContext } from "react";
// // // import { AreaContext } from "../context/AreaContext";

// // // const AreaCard = ({ problem }) => {
// // //   const { incrementProblem } = useContext(AreaContext);

// // //   const getBorderColor = (value) => {
// // //     if (value > 15) return "#e74c3c";
// // //     if (value > 8) return "#f1c40f";
// // //     return "#2ecc71";
// // //   };

// // //   const cardStyle = {
// // //     borderRadius: "12px",
// // //     backgroundColor: "#1e1e2f",
// // //     color: "#fff",
// // //     width: "180px",
// // //     height: "120px",
// // //     display: "flex",
// // //     flexDirection: "column",
// // //     justifyContent: "center",
// // //     alignItems: "center",
// // //     textAlign: "center",
// // //     margin: "10px",
// // //     cursor: "pointer",
// // //     transition: "transform 0.3s ease, box-shadow 0.3s ease, border 0.3s ease",
// // //     border: `3px solid ${getBorderColor(problem.value)}`,
// // //     flexShrink: 0,
// // //   };

// // //   const handleMouseEnter = (e) => {
// // //     e.currentTarget.style.transform = "scale(1.08)";
// // //     e.currentTarget.style.border = "3px solid #00ffff";
// // //     e.currentTarget.style.boxShadow = "0 0 15px #00ffff";
// // //   };

// // //   const handleMouseLeave = (e) => {
// // //     e.currentTarget.style.transform = "scale(1)";
// // //     e.currentTarget.style.border = `3px solid ${getBorderColor(problem.value)}`;
// // //     e.currentTarget.style.boxShadow = "0 4px 15px rgba(0,0,0,0.3)";
// // //   };

// // //   return (
// // //     <div
// // //       style={cardStyle}
// // //       onClick={() => incrementProblem(problem.name)}
// // //       onMouseEnter={handleMouseEnter}
// // //       onMouseLeave={handleMouseLeave}
// // //     >
// // //       <h3 style={{ fontSize: "1rem", fontWeight: "600", marginBottom: "5px" }}>
// // //         {problem.name}
// // //       </h3>
// // //       <p style={{ fontSize: "1rem", fontWeight: "bold", color: "#00bfff" }}>
// // //         {problem.value} Issues
// // //       </p>
// // //     </div>
// // //   );
// // // };

// // // export default AreaCard;

// // import React, { useContext } from "react";
// // import { AreaContext } from "../context/AreaContext";

// // const AreaCard = ({ problem }) => {
// //   const { incrementProblem, problems } = useContext(AreaContext);

// //   const getBorderColor = (value) => {
// //     if (value > 15) return "#e74c3c";
// //     if (value > 8) return "#f1c40f";
// //     return "#2ecc71";
// //   };

// //   // Calculate max value for progress scaling
// //   const maxValue = Math.max(...problems.map((p) => p.value));
// //   const progressPercent = Math.round((problem.value / maxValue) * 100);

// //   const cardStyle = {
// //     borderRadius: "12px",
// //     backgroundColor: "#1e1e2f",
// //     color: "#fff",
// //     width: "180px",
// //     height: "150px", // increased to fit progress bar
// //     display: "flex",
// //     flexDirection: "column",
// //     justifyContent: "space-between",
// //     alignItems: "center",
// //     textAlign: "center",
// //     margin: "10px",
// //     cursor: "pointer",
// //     transition: "transform 0.3s ease, box-shadow 0.3s ease, border 0.3s ease",
// //     border: `3px solid ${getBorderColor(problem.value)}`,
// //     flexShrink: 0,
// //     padding: "10px",
// //   };

// //   const handleMouseEnter = (e) => {
// //     e.currentTarget.style.transform = "scale(1.08)";
// //     e.currentTarget.style.border = "3px solid #00ffff";
// //     e.currentTarget.style.boxShadow = "0 0 15px #00ffff";
// //   };

// //   const handleMouseLeave = (e) => {
// //     e.currentTarget.style.transform = "scale(1)";
// //     e.currentTarget.style.border = `3px solid ${getBorderColor(problem.value)}`;
// //     e.currentTarget.style.boxShadow = "0 4px 15px rgba(0,0,0,0.3)";
// //   };

// //   return (
// //     <div
// //       style={cardStyle}
// //       onClick={() => incrementProblem(problem.name)}
// //       onMouseEnter={handleMouseEnter}
// //       onMouseLeave={handleMouseLeave}
// //     >
// //       <div>
// //         <h3
// //           style={{ fontSize: "1rem", fontWeight: "600", marginBottom: "5px" }}
// //         >
// //           {problem.name}
// //         </h3>
// //         <p style={{ fontSize: "1rem", fontWeight: "bold", color: "#00bfff" }}>
// //           {problem.value} Issues
// //         </p>
// //       </div>

// //       {/* Progress Bar */}
// //       <div
// //         style={{
// //           width: "100%",
// //           height: "12px",
// //           backgroundColor: "#333",
// //           borderRadius: "6px",
// //           overflow: "hidden",
// //         }}
// //       >
// //         <div
// //           style={{
// //             width: `${progressPercent}%`,
// //             height: "100%",
// //             backgroundColor: "#00bfff",
// //             transition: "width 0.5s ease",
// //           }}
// //         ></div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default AreaCard;

// import React, { useContext } from "react";
// import { AreaContext } from "../context/AreaContext";

// const AreaCard = ({ problem }) => {
//   const { incrementProblem, decrementProblem, data } = useContext(AreaContext);

//   // Maximum value in this area for progress calculation
//   const maxValue = Math.max(...data.map((p) => p.value));
//   const progressPercent = maxValue
//     ? Math.round((problem.value / maxValue) * 100)
//     : 0;

//   const cardStyle = {
//     borderRadius: "12px",
//     backgroundColor: "#1e1e2f",
//     color: "#fff",
//     width: "180px",
//     height: "160px",
//     display: "flex",
//     flexDirection: "column",
//     justifyContent: "space-between",
//     alignItems: "center",
//     textAlign: "center",
//     margin: "10px",
//     cursor: "pointer",
//     border: `3px solid ${problem.color}`,
//     flexShrink: 0,
//     padding: "10px",
//     transition: "transform 0.3s ease, box-shadow 0.3s ease, border 0.3s ease",
//   };

//   const handleMouseEnter = (e) => {
//     e.currentTarget.style.transform = "scale(1.08)";
//     e.currentTarget.style.boxShadow = `0 0 15px ${problem.color}`;
//   };

//   const handleMouseLeave = (e) => {
//     e.currentTarget.style.transform = "scale(1)";
//     e.currentTarget.style.boxShadow = "0 4px 15px rgba(0,0,0,0.3)";
//   };

//   return (
//     <div
//       style={cardStyle}
//       onMouseEnter={handleMouseEnter}
//       onMouseLeave={handleMouseLeave}
//     >
//       <div>
//         <h3
//           style={{ fontSize: "1rem", fontWeight: "600", marginBottom: "5px" }}
//         >
//           {problem.name}
//         </h3>
//         <p style={{ fontSize: "1rem", fontWeight: "bold", color: "#00bfff" }}>
//           {problem.value} Issues
//         </p>
//       </div>

//       {/* Progress Bar */}
//       <div
//         style={{
//           width: "100%",
//           height: "12px",
//           backgroundColor: "#333",
//           borderRadius: "6px",
//           overflow: "hidden",
//         }}
//       >
//         <div
//           style={{
//             width: `${progressPercent}%`,
//             height: "100%",
//             backgroundColor: problem.color,
//             transition: "width 0.5s ease",
//           }}
//         ></div>
//       </div>

//       {/* Increment / Decrement Buttons */}
//       <div style={{ display: "flex", gap: "10px", marginTop: "8px" }}>
//         <button
//           onClick={() => incrementProblem(problem.name)}
//           style={{ padding: "4px 8px", borderRadius: "6px", cursor: "pointer" }}
//         >
//           +
//         </button>
//         <button
//           onClick={() => decrementProblem(problem.name)}
//           style={{ padding: "4px 8px", borderRadius: "6px", cursor: "pointer" }}
//         >
//           -
//         </button>
//       </div>
//     </div>
//   );
// };

// export default AreaCard;

import React, { useContext } from "react";
import { AreaContext } from "../context/AreaContext";

const AreaCard = ({ areaName, problem }) => {
  const { incrementProblem, decrementProblem, getColor } =
    useContext(AreaContext);

  const color = getColor(problem.value);
  const progress = Math.min((problem.value / 15) * 100, 100);

  return (
    <div
      style={{
        border: `3px solid ${color}`,
        borderRadius: "12px",
        backgroundColor: "#1e1e2f",
        color: "#fff",
        width: "200px",
        height: "150px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px",
        textAlign: "center",
        transition: "transform 0.3s, box-shadow 0.3s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "scale(1.08)";
        e.currentTarget.style.boxShadow = `0 0 15px ${color}`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "scale(1)";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      <h3 style={{ fontSize: "1rem", fontWeight: "600" }}>{problem.name}</h3>
      <p style={{ fontWeight: "bold", color }}>{problem.value} Issues</p>

      {/* Progress Bar */}
      <div
        style={{
          width: "100%",
          height: "10px",
          backgroundColor: "#333",
          borderRadius: "6px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${progress}%`,
            height: "100%",
            backgroundColor: color,
            transition: "width 0.3s",
          }}
        ></div>
      </div>

      <div style={{ display: "flex", gap: "10px" }}>
        <button
          onClick={() => incrementProblem(areaName, problem.name)}
          style={{
            padding: "3px 8px",
            borderRadius: "5px",
            cursor: "pointer",
            backgroundColor: "#2ecc71",
          }}
        >
          +
        </button>
        <button
          onClick={() => decrementProblem(areaName, problem.name)}
          style={{
            padding: "3px 8px",
            borderRadius: "5px",
            cursor: "pointer",
            backgroundColor: "#e74c3c",
          }}
        >
          –
        </button>
      </div>
    </div>
  );
};

export default AreaCard;
