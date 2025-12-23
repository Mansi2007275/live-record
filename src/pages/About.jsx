// // const About = () => {
// //   return (
// //     <div className="p-6">
// //       <h2 className="text-2xl font-bold mb-4">About This Project</h2>
// //       <p className="text-gray-700 leading-relaxed">
// //         The Ghaziabad Area Problem Tracker is a civic project aimed at
// //         visualizing local issues like potholes, solid waste, water supply, and
// //         traffic congestion. Residents can click to report problems, which
// //         dynamically updates the data visualization.
// //       </p>
// //     </div>
// //   );
// // };

// // export default About;

// import React from "react";
// import "./About.css";

// const About = () => {
//   return (
//     <div className="about-container">
//       <h1>About Live Area Problem Dashboard</h1>

//       <section className="about-section">
//         <h2>📌 Project Overview</h2>
//         <p>
//           The <strong>Live Area Problem Dashboard</strong> is a platform
//           designed to track and visualize ongoing problems in different areas of
//           a city. Citizens and authorities can monitor issues like traffic,
//           waste management, electricity, water supply, and pollution in
//           real-time.
//         </p>
//         <p>
//           The main goal is to provide timely information so that local problems
//           can be addressed quickly and efficiently, bridging the gap between
//           citizens reporting issues and authorities taking action.
//         </p>
//       </section>

//       <section className="about-section">
//         <h2>✨ Features</h2>
//         <ul>
//           <li>Live problem tracking in different areas.</li>
//           <li>Interactive bar, pie, and line charts for better insights.</li>
//           <li>Select areas to view detailed statistics.</li>
//           <li>Submit new problems and see instant updates.</li>
//           <li>Color-coded problem severity indicators.</li>
//           <li>User-friendly and responsive interface.</li>
//         </ul>
//       </section>

//       <section className="about-section">
//         <h2>🛠 Technology Stack</h2>
//         <ul>
//           <li>Frontend: React.js, CSS</li>
//           <li>Charts & Visualizations: Recharts</li>
//           <li>State Management: React Context API</li>
//           <li>Routing: React Router</li>
//           <li>
//             Optional Backend: Node.js, Express, or Firebase (for data
//             persistence)
//           </li>
//         </ul>
//       </section>

//       <section className="about-section">
//         <h2>🚀 How It Works</h2>
//         <ol>
//           <li>Select an area from the dropdown menu.</li>
//           <li>View live problems displayed as cards and charts.</li>
//           <li>Report new problems to update data instantly.</li>
//           <li>Authorities can monitor trends and plan interventions.</li>
//         </ol>
//       </section>

//       <section className="about-section">
//         <h2>💡 Future Enhancements</h2>
//         <ul>
//           <li>Push notifications for critical issues.</li>
//           <li>Admin dashboard for local authorities.</li>
//           <li>Geolocation map integration for precise problem locations.</li>
//           <li>Filters by problem type or severity.</li>
//           <li>Mobile app version for better accessibility.</li>
//         </ul>
//       </section>

//       <section className="about-section">
//         <h2>👩‍💻 About the Developer</h2>
//         <p>
//           Developed by <strong>Mansi Yadav</strong>, a passionate web developer
//           and technology enthusiast, aiming to improve community awareness and
//           civic engagement through real-time data visualization.
//         </p>
//         <p>
//           Check out the project on{" "}
//           <a
//             href="https://github.com/Mansi2007275"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             GitHub
//           </a>
//           .
//         </p>
//       </section>
//     </div>
//   );
// };

// export default About;

import React from "react";
import {
  FaLightbulb,
  FaTools,
  FaRocket,
  FaUsers,
  FaCode,
} from "react-icons/fa";
import "./About.css";

const About = () => {
  return (
    <div className="about-container">
      <h1>About Live Area Problem Dashboard</h1>

      <section className="about-section">
        <h2>📌 Project Overview</h2>
        <p>
          The <strong>Live Area Problem Dashboard</strong> is a platform to
          track and visualize ongoing issues in different areas of a city.
          Citizens and authorities can monitor traffic, waste, electricity,
          water supply, and pollution in real-time.
        </p>
        <p>
          It bridges the gap between problem reporting and timely resolution,
          empowering citizens and authorities to act faster.
        </p>
      </section>

      <section className="about-section">
        <h2>✨ Features</h2>
        <ul className="interactive-list">
          <li>
            <FaLightbulb className="icon" /> Live problem tracking in different
            areas
          </li>
          <li>
            <FaLightbulb className="icon" /> Interactive bar, pie, and line
            charts
          </li>
          <li>
            <FaLightbulb className="icon" /> Area selection dropdown for
            detailed stats
          </li>
          <li>
            <FaLightbulb className="icon" /> Submit new problems and see instant
            updates
          </li>
          <li>
            <FaLightbulb className="icon" /> Color-coded problem severity
            indicators
          </li>
          <li>
            <FaLightbulb className="icon" /> Responsive and user-friendly
            interface
          </li>
        </ul>
      </section>

      <section className="about-section">
        <h2>🛠 Technology Stack</h2>
        <ul className="interactive-list">
          <li>
            <FaTools className="icon" /> Frontend: React.js, CSS
          </li>
          <li>
            <FaTools className="icon" /> Charts: Recharts
          </li>
          <li>
            <FaTools className="icon" /> State Management: Context API
          </li>
          <li>
            <FaTools className="icon" /> Routing: React Router
          </li>
          <li>
            <FaTools className="icon" /> Backend (Optional): Node.js, Express,
            Firebase
          </li>
        </ul>
      </section>

      <section className="about-section">
        <h2>🚀 How It Works</h2>
        <ol className="interactive-list">
          <li>
            <FaRocket className="icon" /> Select an area from the dropdown menu
          </li>
          <li>
            <FaRocket className="icon" /> View live problems displayed as cards
            and charts
          </li>
          <li>
            <FaRocket className="icon" /> Report new problems to update data
            instantly
          </li>
          <li>
            <FaRocket className="icon" /> Authorities monitor trends and plan
            interventions
          </li>
        </ol>
      </section>

      <section className="about-section">
        <h2>💡 Future Enhancements</h2>
        <ul className="interactive-list">
          <li>
            <FaLightbulb className="icon" /> Push notifications for critical
            issues
          </li>
          <li>
            <FaLightbulb className="icon" /> Admin dashboard for authorities
          </li>
          <li>
            <FaLightbulb className="icon" /> Geolocation map integration
          </li>
          <li>
            <FaLightbulb className="icon" /> Filters by problem type or severity
          </li>
          <li>
            <FaLightbulb className="icon" /> Mobile app version
          </li>
        </ul>
      </section>

      <section className="about-section">
        <h2>👩‍💻 About the Developer</h2>
        <p>
          Developed by <strong>Mansi Yadav</strong>, a passionate web developer
          aiming to improve community awareness through real-time data
          visualization.
        </p>
        <p>
          Check the project on{" "}
          <a
            href="https://github.com/Mansi2007275"
            target="_blank"
            rel="noopener noreferrer"
            className="interactive-link"
          >
            GitHub
          </a>
        </p>
      </section>
    </div>
  );
};

export default About;
