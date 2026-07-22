import { useState, useEffect, useCallback } from "react";
import "../css/Home.css";
import CrearPelicula from "./CrearPelicula";
import logo from "../assets/Our Movies logo.png";
import Table from "./Table";
import SearchBar from "./SearchBar.jsx";
import {
  getPeliculas,
  searchPeliculas,
  deletePelicula,
} from "../services/peliculasService.js";

function Home() {
  const [peliculas, setPeliculas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [editingPelicula, setEditingPelicula] = useState(null);

  const cargarPeliculas = useCallback(async () => {
    try {
      setCargando(true);
      let data;
      if (searchQuery.trim()) {
        data = await searchPeliculas(searchQuery);
      } else {
        data = await getPeliculas();
      }
      setPeliculas(data);
      setError(null);
    } catch {
      setError("Error al cargar las películas");
    } finally {
      setCargando(false);
    }
  }, [searchQuery]);

  useEffect(() => {
    cargarPeliculas();
  }, [cargarPeliculas]);

  async function handleSearch() {
    await cargarPeliculas();
  }

  async function handleDelete(id) {
    try {
      await deletePelicula(id);
      setPeliculas((prev) => prev.filter((p) => p.id !== id));
    } catch {
      setError("Error al eliminar la película");
    }
  }

  function handleEdit(pelicula) {
    setEditingPelicula(pelicula);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleSave() {
    setEditingPelicula(null);
    await cargarPeliculas();
  }

  function handleCancelEdit() {
    setEditingPelicula(null);
  }

  return (
    <>
      <div className="parte-superior">
        <CrearPelicula
          editingPelicula={editingPelicula}
          onCancelEdit={handleCancelEdit}
          onSave={handleSave}
        />
        <img className="logo" src={logo} alt="Our Movies logo" />
      </div>
      <div className="parte-inferior">
        <div className="conjunto-tabla">
          <SearchBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onSearch={handleSearch}
          />
          {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}
          <Table
            peliculas={peliculas}
            cargando={cargando}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </div>
      </div>
      <div className="footer">Hecho por Emma con mucho amor para Nati</div>
    </>
  );
}

export default Home;
