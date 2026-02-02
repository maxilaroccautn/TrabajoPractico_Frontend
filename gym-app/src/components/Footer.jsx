import React from 'react';
import '../App.css';


function Footer() {
  return (
    <footer className="text-center" style={{ backgroundColor: "#D7FB00" }}>
    <small>
      <span style={{ color: "black", fontWeight: "bold" }}>© CONAN GYM</span>
      <span className="m-4" style={{ color: "black", fontWeight: "bold" }}>-</span>
      <a href="tel:113" style={{ color: "black", fontWeight: "bold" }}> <span className="fa fa-phone"></span> 351-236-1648 </a>
      <span className="m-4" style={{ color: "black", fontWeight: "bold" }}>-</span>
      <span style={{ color: "black", fontWeight: "bold" }}>Seguinos en</span>
      <a
        className="redes"
        href="https://www.facebook.com"
        style={{"backgroundColor": "#2962ff"}}
        target="_blank"
      >
        <i title="Facebook" className="fab fa-facebook-f"></i>
      </a>
      <a
        className="redes"
        href="https://twitter.com"
        style={{"backgroundColor": "#5ba4d6"}}
        target="_blank"
      >
        <i title="Twitter" className="fab fa-twitter"></i>
      </a>
      <a
        className="redes"
        style={{"backgroundColor": "#ec4c51"}}
        href="https://www.instagram.com"
        target="_blank"
      >
        <i title="Instagram" className="fab fa-instagram"></i>
      </a>
      <a
        className="redes"
        style={{"backgroundColor": "#00e676"}}
        href="https://www.whatsapp.com"
        target="_blank"
      >
        <i title="Whatsapp" className="fab fa-whatsapp"></i>
      </a>
    </small>
  </footer>

  );
}
export { Footer };
