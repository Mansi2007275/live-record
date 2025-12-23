// // import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// // import Navbar from "./components/Navbar.jsx";
// // import Footer from "./components/Footer.jsx";
// // import Home from "./pages/Home.jsx";
// // import About from "./pages/About.jsx";
// // import AreaDetails from "./pages/AreaDetails.jsx";
// // import ReportProblem from "./pages/ReportProblem.jsx";
// // import AreaList from "./components/AreaList.jsx";
// // import { AreaProvider } from "./context/AreaContext.jsx";
// // import "./App.css";

// // function App() {
// //   return (
// //     <AreaProvider>
// //       <Router>
// //         <Navbar />
// //         <Routes>
// //           <Route path="/" element={<Home />} />
// //           <Route path="/about" element={<About />} />
// //           <Route path="/details" element={<AreaDetails />} />
// //           <Route path="/report" element={<ReportProblem />} />
// //         </Routes>
// //         <AreaList />
// //         <Footer />
// //       </Router>
// //     </AreaProvider>
// //   );
// // }

// // export default App;

// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar.jsx";
// import Footer from "./components/Footer.jsx";
// import Home from "./pages/Home.jsx";
// import About from "./pages/About.jsx";
// import AreaDetails from "./pages/AreaDetails.jsx";
// import ReportProblem from "./pages/ReportProblem.jsx";
// import AreaList from "./components/AreaList.jsx"; // Make sure path is correct
// import { AreaProvider } from "./context/AreaContext.jsx";
// import "./App.css";

// function App() {
//   return (
//     <AreaProvider>
//       <Router>
//         <Navbar />
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/about" element={<About />} />
//           <Route path="/details" element={<AreaDetails />} />
//           <Route path="/report" element={<ReportProblem />} />
//         </Routes>

//         {/* AreaList shows the live problem cards */}
//         <AreaList />

//         <Footer />
//       </Router>
//     </AreaProvider>
//   );
// }

// export default App;

// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar.jsx";
// import Footer from "./components/Footer.jsx";
// import Home from "./pages/Home.jsx";
// import About from "./pages/About.jsx";
// import ChartsSection from "./pages/ChartsSection.jsx";

// import ReportProblem from "./pages/ReportProblem.jsx";
// import AreaList from "./components/AreaList.jsx"; // Since both are in components
// import { AreaProvider } from "./context/AreaContext.jsx";
// import "./App.css";

// function App() {
//   return (
//     <AreaProvider>
//       <Router>
//         <Navbar />
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/about" element={<About />} />
//           <Route path="/details" element={<ChartsSection />} />
//           <Route path="/report" element={<ReportProblem />} />
//         </Routes>

//         {/* AreaList shows the live problem cards */}
//         <AreaList />

//         <Footer />
//       </Router>
//     </AreaProvider>
//   );
// }

// export default App;

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import ChartsSection from "./pages/ChartsSection.jsx";
import ReportProblem from "./pages/ReportProblem.jsx";
import AreaList from "./components/AreaList.jsx";
import { AreaProvider } from "./context/AreaContext.jsx";
import "./App.css";

function App() {
  return (
    <AreaProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/details" element={<ChartsSection />} />
          <Route path="/report" element={<ReportProblem />} />
        </Routes>

        {/* Live problem cards */}
        <AreaList />

        <Footer />
      </Router>
    </AreaProvider>
  );
}
export default App;
