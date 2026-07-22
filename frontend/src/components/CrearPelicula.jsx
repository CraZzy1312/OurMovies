import "../css/CrearPelicula.css";
import { useState, useEffect } from "react";
import Textarea from "@mui/joy/Textarea";
import Button from "@mui/joy/Button";
import Input from "@mui/joy/Input";
import Alert from "@mui/joy/Alert";
import Rating from "./Rating.jsx";
import ComboBox from "./ComboBox.jsx";
import { createPelicula, updatePelicula } from "../services/peliculasService.js";
import addMovieImg from "../assets/add-record.png";

function CrearPelicula({ editingPelicula, onCancelEdit, onSave }) {
  const [titulo, setTitulo] = useState("");
  const [idEstado, setIdEstado] = useState("");
  const [natiPts, setNatiPts] = useState(0);
  const [emmaPts, setEmmaPts] = useState(0);
  const [comentarios, setComentarios] = useState("");
  const [errores, setErrores] = useState({});
  const [cargando, setCargando] = useState(false);

  const isEditing = !!editingPelicula;

  useEffect(() => {
    if (editingPelicula) {
      setTitulo(editingPelicula.titulo);
      setIdEstado(editingPelicula.id_estado);
      setNatiPts(editingPelicula.nati_pts);
      setEmmaPts(editingPelicula.emma_pts);
      setComentarios(editingPelicula.comentarios);
    } else {
      setTitulo("");
      setIdEstado("");
      setNatiPts(0);
      setEmmaPts(0);
      setComentarios("");
    }
    setErrores({});
  }, [editingPelicula]);

  async function handleSubmit() {
    const data = {
      titulo: titulo.trim(),
      id_estado: idEstado,
      nati_pts: natiPts,
      emma_pts: emmaPts,
      comentarios: comentarios.trim(),
    };

    setCargando(true);
    setErrores({});

    try {
      if (isEditing) {
        await updatePelicula(editingPelicula.id, data);
      } else {
        await createPelicula(data);
      }
      onSave();
      setTitulo("");
      setIdEstado("");
      setNatiPts(0);
      setEmmaPts(0);
      setComentarios("");
    } catch (err) {
      if (typeof err === "object" && err !== null) {
        setErrores(err);
      }
    } finally {
      setCargando(false);
    }
  }

  return (
    <div className="CrearPelicula">
      <h2>Título</h2>
      <Input
        className="titulo"
        type="text"
        placeholder="Título de la película o serie..."
        size="sm"
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
      />
      {errores.titulo && <Alert color="danger" size="sm">{errores.titulo}</Alert>}

      <div className="Estado-Calificacion">
        <div>
          <h2>Estado</h2>
          <ComboBox value={idEstado} onChange={(e) => setIdEstado(e.target.value)} />
          {errores.id_estado && <Alert color="danger" size="sm">{errores.id_estado}</Alert>}
        </div>
        <div>
          <h2>Nati califica con</h2>
          <Rating value={natiPts} onChange={(e, val) => setNatiPts(val)} />
          {errores.nati_pts && <Alert color="danger" size="sm">{errores.nati_pts}</Alert>}
        </div>
        <div>
          <h2>Emma califica con</h2>
          <Rating value={emmaPts} onChange={(e, val) => setEmmaPts(val)} />
          {errores.emma_pts && <Alert color="danger" size="sm">{errores.emma_pts}</Alert>}
        </div>
      </div>

      <h2>Comentarios</h2>
      <div className="Comentarios">
        <div style={{ flex: 1 }}>
          <Textarea
            className="textarea"
            placeholder="Escribir comentarios..."
            maxLength="500"
            size="sm"
            value={comentarios}
            onChange={(e) => setComentarios(e.target.value)}
          />
          {errores.comentarios && <Alert color="danger" size="sm">{errores.comentarios}</Alert>}
        </div>
        <div style={{ display: "flex", gap: "8px", alignItems: "end" }}>
          {isEditing && (
            <Button
              sx={{
                backgroundColor: "#888",
                "&:hover": { backgroundColor: "#666" },
                borderRadius: "13px",
                color: "white",
              }}
              onClick={onCancelEdit}
            >
              Cancelar
            </Button>
          )}
          <Button
            sx={{
              backgroundColor: "#eec061",
              "&:hover": { backgroundColor: "#CE9F3D" },
              borderRadius: "13px",
            }}
            className="AddMovie"
            onClick={handleSubmit}
            disabled={cargando}
          >
            <img className="addMovieImg" src={addMovieImg} alt={isEditing ? "Guardar" : "Agregar"} />
          </Button>
        </div>
      </div>
    </div>
  );
}

export default CrearPelicula;
