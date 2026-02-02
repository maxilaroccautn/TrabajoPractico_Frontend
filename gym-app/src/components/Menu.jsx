import React from "react";
import { NavLink } from "react-router-dom";
import leonIcon from "../assets/noun-lion-6639964.png";
import '../App.css'


function Menu() {
  return (
    <nav className="navbar navbar-dark bg-dark navbar-expand-md">
      <div className="container-fluid">
        <a className="navbar-brand" href="#!" style={{ color: "#D7FB00", fontFamily: "Trebuchet MS"}}>
          <img src={leonIcon} alt="León" style={{ width: '40px', color:"#D7FB00", height: '40px' }} />
          &nbsp;<i>CONAN GYM</i>
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav mr-auto">
            <li className="nav-item">
              <NavLink className="nav-link" to="/inicio">
                Inicio
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/gym/miembros">
                Miembros
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/gym/instructores">
                Instructores
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/gym/clases">
                Clases
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/gym/equipos">
                Equipos
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export {Menu};