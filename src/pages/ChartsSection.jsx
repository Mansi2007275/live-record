// import React, { useContext, useState } from "react";
// import { AreaContext } from "../context/AreaContext.jsx";
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   PieChart,
//   Pie,
//   Cell,
//   LineChart,
//   Line,
//   Legend,
// } from "recharts";
// import "./Charts.css";

// const ChartsSection = () => {
//   const { data } = useContext(AreaContext);
//   const [chartType, setChartType] = useState("bar");

//   const COLORS = ["#00bfff", "#2ecc71", "#f1c40f", "#e74c3c", "#9b59b6"];

//   return (
//     <div className="charts-container">
//       <h2>📊 Area Problem Insights</h2>
//       <div className="chart-buttons">
//         <button onClick={() => setChartType("bar")}>Bar</button>
//         <button onClick={() => setChartType("pie")}>Pie</button>
//         <button onClick={() => setChartType("line")}>Line</button>
//       </div>

//       <div className="chart-wrapper">
//         {chartType === "bar" && (
//           <BarChart width={650} height={300} data={data}>
//             <CartesianGrid strokeDasharray="3 3" />
//             <XAxis dataKey="name" />
//             <YAxis />
//             <Tooltip />
//             <Bar dataKey="value" fill="#00bfff" radius={[8, 8, 0, 0]}>
//               {data.map((entry, index) => (
//                 <Cell
//                   key={`cell-${index}`}
//                   fill={COLORS[index % COLORS.length]}
//                 />
//               ))}
//             </Bar>
//           </BarChart>
//         )}

//         {chartType === "pie" && (
//           <PieChart width={400} height={300}>
//             <Pie
//               data={data}
//               dataKey="value"
//               nameKey="name"
//               outerRadius={120}
//               label
//             >
//               {data.map((entry, index) => (
//                 <Cell
//                   key={`cell-${index}`}
//                   fill={COLORS[index % COLORS.length]}
//                 />
//               ))}
//             </Pie>
//             <Tooltip />
//           </PieChart>
//         )}

//         {chartType === "line" && (
//           <LineChart width={650} height={300} data={data}>
//             <CartesianGrid strokeDasharray="3 3" />
//             <XAxis dataKey="name" />
//             <YAxis />
//             <Tooltip />
//             <Legend />
//             <Line
//               type="monotone"
//               dataKey="value"
//               stroke="#00bfff"
//               strokeWidth={3}
//               dot
//             />
//           </LineChart>
//         )}
//       </div>
//     </div>
//   );
// };

// export default ChartsSection;

// src/components/ChartsSection.jsx
// import React, { useContext, useState } from "react";
// import { AreaContext } from "../context/AreaContext.jsx";
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   PieChart,
//   Pie,
//   Cell,
//   LineChart,
//   Line,
//   Legend,
// } from "recharts";
// import "./ChartsSection.css"; // Optional CSS

// const ChartsSection = () => {
//   const { data } = useContext(AreaContext); // Make sure data exists
//   const [chartType, setChartType] = useState("bar");

//   const COLORS = ["#00bfff", "#2ecc71", "#f1c40f", "#e74c3c", "#9b59b6"];

//   if (!data || !data.length) {
//     return (
//       <p style={{ color: "#fff", textAlign: "center" }}>No data available</p>
//     );
//   }

//   return (
//     <div className="charts-container">
//       <h2>📊 Area Problem Insights</h2>

//       {/* Chart type buttons */}
//       <div className="chart-buttons">
//         <button onClick={() => setChartType("bar")}>Bar Chart</button>
//         <button onClick={() => setChartType("pie")}>Pie Chart</button>
//         <button onClick={() => setChartType("line")}>Line Chart</button>
//       </div>

//       <div className="chart-wrapper">
//         {chartType === "bar" && (
//           <BarChart width={650} height={300} data={data}>
//             <CartesianGrid strokeDasharray="3 3" />
//             <XAxis dataKey="name" />
//             <YAxis />
//             <Tooltip />
//             <Bar dataKey="value" radius={[8, 8, 0, 0]}>
//               {data.map((entry, index) => (
//                 <Cell
//                   key={`cell-${index}`}
//                   fill={COLORS[index % COLORS.length]}
//                 />
//               ))}
//             </Bar>
//           </BarChart>
//         )}

//         {chartType === "pie" && (
//           <PieChart width={400} height={300}>
//             <Pie
//               data={data}
//               dataKey="value"
//               nameKey="name"
//               outerRadius={120}
//               label
//             >
//               {data.map((entry, index) => (
//                 <Cell
//                   key={`cell-${index}`}
//                   fill={COLORS[index % COLORS.length]}
//                 />
//               ))}
//             </Pie>
//             <Tooltip />
//           </PieChart>
//         )}

//         {chartType === "line" && (
//           <LineChart width={650} height={300} data={data}>
//             <CartesianGrid strokeDasharray="3 3" />
//             <XAxis dataKey="name" />
//             <YAxis />
//             <Tooltip />
//             <Legend />
//             <Line
//               type="monotone"
//               dataKey="value"
//               stroke="#00bfff"
//               strokeWidth={3}
//               dot
//             />
//           </LineChart>
//         )}
//       </div>
//     </div>
//   );
// };

// export default ChartsSection;

import React, { useContext, useState } from "react";
import { AreaContext } from "../context/AreaContext.jsx";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend,
} from "recharts";
import "./ChartsSection.css";

const ChartsSection = () => {
  const { areas, selectedArea, setSelectedArea } = useContext(AreaContext);
  const [chartType, setChartType] = useState("bar");

  const COLORS = ["#00bfff", "#2ecc71", "#f1c40f", "#e74c3c", "#9b59b6"];

  const areaKeys = Object.keys(areas);
  const currentArea = selectedArea || areaKeys[0];
  const data = areas[currentArea];

  if (!data || !data.length) {
    return (
      <p style={{ color: "#fff", textAlign: "center" }}>No data available</p>
    );
  }

  return (
    <div className="charts-container">
      <h2>📊 Area Problem Insights</h2>

      {/* Area selection */}
      <div style={{ marginBottom: "15px" }}>
        <select
          value={currentArea}
          onChange={(e) => setSelectedArea(e.target.value)}
          style={{ padding: "8px 12px", borderRadius: "8px" }}
        >
          {areaKeys.map((area) => (
            <option key={area} value={area}>
              {area}
            </option>
          ))}
        </select>
      </div>

      {/* Chart type buttons */}
      <div className="chart-buttons">
        <button onClick={() => setChartType("bar")}>Bar Chart</button>
        <button onClick={() => setChartType("pie")}>Pie Chart</button>
        <button onClick={() => setChartType("line")}>Line Chart</button>
      </div>

      <div className="chart-wrapper">
        {chartType === "bar" && (
          <BarChart width={650} height={300} data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" radius={[8, 8, 0, 0]}>
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Bar>
          </BarChart>
        )}

        {chartType === "pie" && (
          <PieChart width={400} height={300}>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              outerRadius={120}
              label
            >
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        )}

        {chartType === "line" && (
          <LineChart width={650} height={300} data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line
              type="monotone"
              dataKey="value"
              stroke="#00bfff"
              strokeWidth={3}
              dot
            />
          </LineChart>
        )}
      </div>
    </div>
  );
};

export default ChartsSection;
