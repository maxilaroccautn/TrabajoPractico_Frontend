import React from 'react';
import '../App.css';
import buffImage from "../assets/buff.png";
import { Link } from "react-router-dom";

function Inicio() {
  return (
    <div className="mt-4 p-5 rounded" style={{ 
        backgroundImage: `url(${buffImage})`,
        backgroundSize: "contain",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundColor: "#171F2F", }}>

      <h1 className="titulo-animado" style={{ color: "#D7FB00", textAlign: "center", fontFamily: "Trebuchet MS", fontWeight: "bold" }}>
        CONAN GYM
      </h1>

      <h3 className="frase-animada1" style={{ color: "#D7FB00", textAlign: "center", fontFamily: "Trebuchet MS", fontWeight: "bold" }}>
        Entrená para sacar tu león interior
      </h3><hr></hr>

      <p className="frase-animada2" style={{ color: "white", fontFamily: "Trebuchet MS" }}>
        Este gimnasio ofrece un ambiente de entrenamiento seguro y moderno, equipado con los mejores equipos y herramientas para que puedas alcanzar tus objetivos de fitness.
      </p>

      <p className="frase-animada3" style={{ color: "white", fontFamily: "Trebuchet MS" }}>
        Disponemos de múltiples espacios para entrenar, incluyendo salas de pesas, de cardio, de yoga y de entrenamiento funcional. Además, contamos con un equipo de entrenadores experimentados y capacitados para ayudarte a crear un plan de entrenamiento personalizado.
      </p>

      <p className="frase-animada4" style={{ color: "white", fontFamily: "Trebuchet MS" }}>
        Para mantenernos actualizados y ofrecer los mejores servicios, hemos implementado tecnologías de vanguardia como NodeJs, Express, WebApiRest, Swagger, Sequelize y Sqlite en nuestro backend, y Single Page Application, HTML, CSS, Bootstrap, NodeJs, Javascript y React en nuestro frontend.
      </p>

      <p className="frase-animada5" style={{ color: "white", fontFamily: "Trebuchet MS" }}>
        No dudes en llamarnos ante cualquier inconveniente o duda que tengas, ofrecemos el mejor servicio al mejor precio.
      </p><hr></hr>

      <h5 className="frase-animada6" style={{ color: "#D7FB00", fontFamily: "Trebuchet MS", textAlign: "center" }}>
        En este lugar se transpira DETERMINACIÓN y sacamos tu LEÓN interior.
      </h5><hr></hr>

      <Link to="/gym/miembros" className="btn btn-lg btn-ver-miembros" style={{ 
          backgroundColor: "#D7FB00", 
          borderColor: "white", 
          borderWidth: 1,
          fontFamily: "Trebuchet MS"
      }}>
        <i className="fa fa-search" style={{ color: "black" }}></i> 
        <span style={{ color: "black" }}> Ver Miembros del Gimnasio</span> 
      </Link> 
    </div>
  );
}

export { Inicio };