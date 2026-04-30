import "../css/Home.css";
import CrearPelicula from "./CrearPelicula";
import logo from "../assets/Our Movies logo.png";
import Table from "./Table";
import SearchBar from "./SearchBar.jsx";
function Home() {
  return (
    <>
      <div className="parte-superior">
        <CrearPelicula></CrearPelicula>
        <img className="logo" src={logo} alt="" />
      </div>
      <div className="parte-inferior">
        <div className="conjunto-tabla">
          <SearchBar></SearchBar>
          <Table></Table>
        </div>
      </div>
      <div className="footer">Hecho por Emma con mucho amor para Nati</div>
    </>
  );
}

export default Home;
