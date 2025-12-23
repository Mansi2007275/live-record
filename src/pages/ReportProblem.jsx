// import React from "react";

// const ReportProblem = () => {
//   return (
//     <div className="p-6">
//       <h2 className="text-2xl font-bold mb-4">Report a New Problem</h2>
//       <form className="max-w-lg bg-white p-6 rounded shadow-md">
//         <label className="block mb-2 font-semibold">Problem Type</label>
//         <select className="border rounded w-full p-2 mb-4">
//           <option>Roads & Potholes</option>
//           <option>Solid Waste</option>
//           <option>Water Supply</option>
//           <option>Traffic Congestion</option>
//           <option>Cleanliness</option>
//         </select>

//         <label className="block mb-2 font-semibold">Description</label>
//         <textarea
//           className="border rounded w-full p-2 mb-4"
//           rows="3"
//           placeholder="Describe the issue..."
//         ></textarea>

//         <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
//           Submit
//         </button>
//       </form>
//     </div>
//   );
// };

// export default ReportProblem;

import React, { useState, useContext } from "react";
import { AreaContext } from "../context/AreaContext.jsx";
import "./ReportProblem.css";

const ReportProblem = () => {
  const { incrementProblem } = useContext(AreaContext);

  const [formData, setFormData] = useState({
    area: "",
    category: "",
    description: "",
    severity: 5,
    anonymous: false,
    date: "",
    location: "",
    image: null,
  });

  const [preview, setPreview] = useState(null);
  const [progress, setProgress] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  // handle field changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  // handle image upload
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setFormData({ ...formData, image: file });
    setPreview(URL.createObjectURL(file));
  };

  // handle location auto-detect
  const handleLocationDetect = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        const { latitude, longitude } = pos.coords;
        setFormData({
          ...formData,
          location: `Lat: ${latitude.toFixed(3)}, Lng: ${longitude.toFixed(3)}`,
        });
      });
    } else {
      alert("Geolocation not supported in your browser");
    }
  };

  // handle submit
  const handleSubmit = (e) => {
    e.preventDefault();
    setProgress(20);

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          incrementProblem(formData.category);
          setSubmitted(true);
          return 100;
        }
        return prev + 20;
      });
    }, 300);
  };

  return (
    <div className="report-container">
      <h2>📝 Report a Problem</h2>
      <p className="subtitle">
        Help make Ghaziabad better by reporting issues.
      </p>

      <form className="report-form" onSubmit={handleSubmit}>
        {/* Area Selection */}
        <label>
          Select Area:
          <select
            name="area"
            value={formData.area}
            onChange={handleChange}
            required
          >
            <option value="">-- Choose Area --</option>
            <option value="Nandgram">Nandgram</option>
            <option value="Indirapuram">Indirapuram</option>
            <option value="Vasundhara">Vasundhara</option>
            <option value="Kaushambi">Kaushambi</option>
            <option value="Raj Nagar">Raj Nagar</option>
          </select>
        </label>

        {/* Category Selection */}
        <label>
          Problem Type:
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">-- Choose Type --</option>
            <option value="Traffic">🚗 Traffic</option>
            <option value="Road">🛣️ Road</option>
            <option value="Electricity">💡 Electricity</option>
            <option value="Waste">🗑️ Waste</option>
            <option value="Pollution">🌫️ Pollution</option>
          </select>
        </label>

        {/* Description */}
        <label>
          Describe the Issue:
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="3"
            placeholder="Briefly describe the issue..."
            required
          />
        </label>

        {/* Severity Slider */}
        <label>
          Severity Level: {formData.severity}/10
          <input
            type="range"
            name="severity"
            min="1"
            max="10"
            value={formData.severity}
            onChange={handleChange}
          />
        </label>

        {/* Date Picker */}
        <label>
          Date Observed:
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />
        </label>

        {/* Location */}
        <label>
          Location:
          <div className="location-group">
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="Auto-detect or enter manually"
            />
            <button
              type="button"
              className="detect-btn"
              onClick={handleLocationDetect}
            >
              📍 Detect
            </button>
          </div>
        </label>

        {/* Photo Upload */}
        <label>
          Upload Photo:
          <input type="file" accept="image/*" onChange={handleImageChange} />
        </label>
        {preview && <img src={preview} alt="Preview" className="preview" />}

        {/* Anonymous */}
        <label className="checkbox-label">
          <input
            type="checkbox"
            name="anonymous"
            checked={formData.anonymous}
            onChange={handleChange}
          />
          Submit Anonymously
        </label>

        {/* Progress Bar */}
        {progress > 0 && (
          <div className="progress-bar">
            <div className="progress" style={{ width: `${progress}%` }}></div>
          </div>
        )}

        {/* Submit Button */}
        <button type="submit" className="submit-btn">
          🚀 Submit Report
        </button>
      </form>

      {/* Thank You Popup */}
      {submitted && (
        <div className="thankyou-popup">
          <h3>✅ Report Submitted!</h3>
          <p>Thank you for contributing to a better Ghaziabad!</p>
        </div>
      )}
    </div>
  );
};

export default ReportProblem;
