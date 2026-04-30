import "../css/CrearPelicula.css";
import { useState } from "react";
import Textarea from "@mui/joy/Textarea";
import Button from "@mui/joy/Button";
import Input from "@mui/joy/Input";
import Rating from "./Rating.jsx";
import ComboBox from "./ComboBox.jsx";

import addMovieImg from "../assets/add-record.png";

// Espacio para añadir peliculas al sistema
function CrearPelicula() {
  return (
    <div className="CrearPelicula">
      <h2>Título</h2>
      <Input
        className="titulo"
        type="text"
        placeholder="Título de la película o serie..."
        size="sm"
      />
      <div className="Estado-Calificacion">
        <div>
          <h2>Estado</h2>
          <ComboBox></ComboBox>
        </div>
        <div>
          {" "}
          <h2>Nati califica con</h2>
          <Rating></Rating>
        </div>

        <div>
          {" "}
          <h2>Emma califica con</h2>
          <Rating></Rating>
        </div>
      </div>
      <h2>Comentarios</h2>
      <div className="Comentarios">
        <Textarea
          className="textarea"
          placeholder="Escribir comentarios..."
          maxLength="200"
          size="sm"
        />
        <Button
          sx={{
            backgroundColor: "#eec061",
            "&:hover": {
              backgroundColor: "#CE9F3D",
            },
            borderRadius: "13px",
          }}
          className="AddMovie"
        >
          <img className="addMovieImg" src={addMovieImg} alt="" />
        </Button>
      </div>
    </div>
  );
}

export default CrearPelicula;
