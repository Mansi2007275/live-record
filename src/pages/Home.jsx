// // // import { useContext } from "react";
// // // import { AreaContext } from "../context/AreaContext.jsx";
// // // import AreaCard from "../components/AreaCard.jsx";
// // // import {
// // //   BarChart,
// // //   Bar,
// // //   XAxis,
// // //   YAxis,
// // //   Tooltip,
// // //   CartesianGrid,
// // //   LabelList,
// // // } from "recharts";

// // // const Home = () => {
// // //   const { area, setArea, data } = useContext(AreaContext);

// // //   return (
// // //     <div className="p-6">
// // //       <h2 className="text-2xl font-bold mb-2">
// // //         Ghaziabad Area Problem Tracker
// // //       </h2>
// // //       <p className="text-gray-600 mb-6">
// // //         Visualizing community issues for a better tomorrow.
// // //       </p>

// // //       <div className="bg-white p-4 rounded-lg shadow mb-6 max-w-lg">
// // //         <label className="font-semibold">Select Area: </label>
// // //         <select
// // //           value={area}
// // //           onChange={(e) => setArea(e.target.value)}
// // //           className="border rounded p-2 ml-2"
// // //         >
// // //           <option>Raj Nagar Extension</option>
// // //           <option>Indirapuram</option>
// // //           <option>Vasundhara</option>
// // //         </select>
// // //       </div>

// // //       <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
// // //         {data.map((p) => (
// // //           <AreaCard key={p.name} problem={p} />
// // //         ))}
// // //       </div>

// // //       <div className="bg-white p-6 rounded-lg shadow-md">
// // //         <h3 className="text-xl font-semibold mb-4">Problem Report Graph</h3>
// // //         <BarChart width={600} height={300} data={data}>
// // //           <CartesianGrid strokeDasharray="3 3" />
// // //           <XAxis dataKey="name" />
// // //           <YAxis />
// // //           <Tooltip />
// // //           <Bar dataKey="value">
// // //             <LabelList dataKey="value" position="top" />
// // //             {data.map((entry, index) => (
// // //               <Bar key={index} dataKey="value" fill={entry.color} />
// // //             ))}
// // //           </Bar>
// // //         </BarChart>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default Home;

// // import { useContext } from "react";
// // import { AreaContext } from "../context/AreaContext.jsx";
// // import AreaCard from "../components/AreaCard.jsx";
// // import {
// //   BarChart,
// //   Bar,
// //   XAxis,
// //   YAxis,
// //   Tooltip,
// //   CartesianGrid,
// //   LabelList,
// // } from "recharts";

// // const Home = () => {
// //   const { area, setArea, data } = useContext(AreaContext);

// //   return (
// //     <div
// //       style={{
// //         padding: "24px",
// //         backgroundColor: "#121212",
// //         minHeight: "100vh",
// //         color: "#fff",
// //       }}
// //     >
// //       <h2 style={{ fontSize: "2rem", fontWeight: "bold", marginBottom: "8px" }}>
// //         Ghaziabad Area Problem Tracker
// //       </h2>
// //       <p style={{ color: "#ccc", marginBottom: "24px" }}>
// //         Visualizing community issues for a better tomorrow.
// //       </p>

// //       {/* Area selection */}
// //       <div
// //         style={{
// //           backgroundColor: "#1e1e2f",
// //           padding: "12px",
// //           borderRadius: "8px",
// //           marginBottom: "24px",
// //         }}
// //       >
// //         <label style={{ fontWeight: "600" }}>Select Area: </label>
// //         <select
// //           value={area}
// //           onChange={(e) => setArea(e.target.value)}
// //           style={{
// //             marginLeft: "8px",
// //             padding: "6px",
// //             borderRadius: "6px",
// //             border: "1px solid #ccc",
// //           }}
// //         >
// //           <option>Raj Nagar Extension</option>
// //           <option>Indirapuram</option>
// //           <option>Vasundhara</option>
// //         </select>
// //       </div>

// //       {/* Area Cards */}
// //       <div
// //         style={{
// //           display: "flex",
// //           flexWrap: "wrap",
// //           gap: "16px",
// //           marginBottom: "32px",
// //         }}
// //       >
// //         {data && data.length > 0 ? (
// //           data.map((p) => <AreaCard key={p.name} problem={p} />)
// //         ) : (
// //           <p>No problems available for this area.</p>
// //         )}
// //       </div>

// //       {/* Bar Chart */}
// //       <div
// //         style={{
// //           backgroundColor: "#1e1e2f",
// //           padding: "24px",
// //           borderRadius: "12px",
// //         }}
// //       >
// //         <h3
// //           style={{
// //             fontSize: "1.5rem",
// //             fontWeight: "600",
// //             marginBottom: "16px",
// //           }}
// //         >
// //           Problem Report Graph
// //         </h3>
// //         {data && data.length > 0 ? (
// //           <BarChart width={600} height={300} data={data}>
// //             <CartesianGrid strokeDasharray="3 3" />
// //             <XAxis dataKey="name" />
// //             <YAxis />
// //             <Tooltip />
// //             <Bar dataKey="value">
// //               <LabelList dataKey="value" position="top" />
// //               {data.map((entry, index) => (
// //                 <Bar key={index} dataKey="value" fill={entry.color} />
// //               ))}
// //             </Bar>
// //           </BarChart>
// //         ) : (
// //           <p>No data to display.</p>
// //         )}
// //       </div>
// //     </div>
// //   );
// // };

// // export default Home;

// import { useContext } from "react";
// import { AreaContext } from "../context/AreaContext";
// import AreaCard from "../components/AreaCard.jsx";
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   Tooltip,
//   CartesianGrid,
//   LabelList,
// } from "recharts";

// const Home = () => {
//   const { area, setArea, data } = useContext(AreaContext);

//   return (
//     <div
//       style={{
//         padding: "24px",
//         backgroundColor: "#121212",
//         minHeight: "100vh",
//         color: "#fff",
//       }}
//     >
//       <h2 style={{ fontSize: "2rem", fontWeight: "bold", marginBottom: "8px" }}>
//         Ghaziabad Area Problem Tracker
//       </h2>
//       <p style={{ color: "#ccc", marginBottom: "24px" }}>
//         Visualizing community issues for a better tomorrow.
//       </p>

//       {/* Area selection */}
//       <div
//         style={{
//           backgroundColor: "#1e1e2f",
//           padding: "12px",
//           borderRadius: "8px",
//           marginBottom: "24px",
//         }}
//       >
//         <label style={{ fontWeight: "600" }}>Select Area: </label>
//         <select
//           value={area}
//           onChange={(e) => setArea(e.target.value)}
//           style={{
//             marginLeft: "8px",
//             padding: "6px",
//             borderRadius: "6px",
//             border: "1px solid #ccc",
//           }}
//         >
//           <option>Raj Nagar Extension</option>
//           <option>Indirapuram</option>
//           <option>Vasundhara</option>
//         </select>
//       </div>

//       {/* Area Cards */}
//       <div
//         style={{
//           display: "flex",
//           flexWrap: "wrap",
//           gap: "16px",
//           marginBottom: "32px",
//         }}
//       >
//         {data && data.length > 0 ? (
//           data.map((p) => <AreaCard key={p.name} problem={p} />)
//         ) : (
//           <p>No problems available for this area.</p>
//         )}
//       </div>

//       {/* Bar Chart */}
//       <div
//         style={{
//           backgroundColor: "#1e1e2f",
//           padding: "24px",
//           borderRadius: "12px",
//         }}
//       >
//         <h3
//           style={{
//             fontSize: "1.5rem",
//             fontWeight: "600",
//             marginBottom: "16px",
//           }}
//         >
//           Problem Report Graph
//         </h3>
//         {data && data.length > 0 ? (
//           <BarChart width={600} height={300} data={data}>
//             <CartesianGrid strokeDasharray="3 3" />
//             <XAxis dataKey="name" />
//             <YAxis />
//             <Tooltip />
//             <Bar dataKey="value">
//               <LabelList dataKey="value" position="top" />
//               {data.map((entry, index) => (
//                 <Bar key={index} dataKey="value" fill={entry.color} />
//               ))}
//             </Bar>
//           </BarChart>
//         ) : (
//           <p>No data to display.</p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Home;

import { useContext } from "react";
import { AreaContext } from "../context/AreaContext";
import AreaCard from "../components/AreaCard.jsx";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  LabelList,
} from "recharts";

const Home = () => {
  const { areas, selectedArea, setSelectedArea, getColor } =
    useContext(AreaContext);
  const data = selectedArea ? areas[selectedArea] : [];

  return (
    <div
      style={{
        backgroundColor: "#121212",
        color: "#fff",
        minHeight: "100vh",
        padding: "30px",
      }}
    >
      <h2
        style={{ fontSize: "2rem", fontWeight: "bold", marginBottom: "20px" }}
      >
        Area Problem Tracker
      </h2>

      {/* Area Selection */}
      <div style={{ marginBottom: "30px" }}>
        <label style={{ fontWeight: "600", marginRight: "10px" }}>
          Select Area:
        </label>
        <select
          value={selectedArea}
          onChange={(e) => setSelectedArea(e.target.value)}
          style={{
            padding: "8px 12px",
            borderRadius: "6px",
            backgroundColor: "#1e1e2f",
            color: "#fff",
            border: "1px solid #444",
          }}
        >
          <option value="">-- Select Area --</option>
          {Object.keys(areas).map((area) => (
            <option key={area} value={area}>
              {area}
            </option>
          ))}
        </select>
      </div>

      {/* Show only if an area is selected */}
      {selectedArea && (
        <>
          {/* Cards */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "20px",
              marginBottom: "40px",
            }}
          >
            {data.map((p, index) => (
              <AreaCard key={index} areaName={selectedArea} problem={p} />
            ))}
          </div>

          {/* Graph */}
          <div
            style={{
              backgroundColor: "#1e1e2f",
              padding: "25px",
              borderRadius: "12px",
            }}
          >
            <h3 style={{ marginBottom: "15px" }}>
              {selectedArea} - Problem Overview
            </h3>
            <BarChart width={700} height={300} data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value">
                <LabelList dataKey="value" position="top" />
                {data.map((entry, index) => (
                  <Bar
                    key={index}
                    dataKey="value"
                    fill={getColor(entry.value)}
                  />
                ))}
              </Bar>
            </BarChart>
          </div>
        </>
      )}
    </div>
  );
};

export default Home;
