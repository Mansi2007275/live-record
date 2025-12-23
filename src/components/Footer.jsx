// const Footer = () => {
//   return (
//     <footer className="bg-gray-800 text-white text-center p-3 mt-10">
//       <p>© 2025 Ghaziabad Problem Tracker | Built with ❤️ using React + Vite</p>
//     </footer>
//   );
// };

// export default Footer;

import React from "react";

const Footer = () => {
  const iconStyle = {
    margin: "0 8px",
    color: "#fff",
    textDecoration: "none",
  };

  return (
    <footer
      style={{
        backgroundColor: "#1e1e2f",
        color: "#fff",
        textAlign: "center",
        padding: "20px",
        marginTop: "40px",
      }}
    >
      <p style={{ marginBottom: "12px" }}>
        © 2025 Ghaziabad Problem Tracker | Built by ❤️ Mansi yadav using React +
        Vite
      </p>

      <p style={{ marginBottom: "8px", fontWeight: "600" }}>Contact Me:</p>

      <div>
        <a
          href="mailto:yadavmansi0111207@gmail.com"
          style={iconStyle}
          target="_blank"
          rel="noopener noreferrer"
        >
          Email
        </a>
        <a
          href="https://github.com/Mansi2007275"
          style={iconStyle}
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/mansi-yadav-/"
          style={iconStyle}
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
        <a
          href="https://discord.com/users/your-discord-id"
          style={iconStyle}
          target="_blank"
          rel="noopener noreferrer"
        >
          Discord
        </a>
        <a
          href="https://www.facebook.com/your-facebook-id"
          style={iconStyle}
          target="_blank"
          rel="noopener noreferrer"
        >
          Facebook
        </a>
      </div>
    </footer>
  );
};

export default Footer;
