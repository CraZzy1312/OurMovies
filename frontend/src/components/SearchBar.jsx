import React from "react";
import Input from "@mui/joy/Input";
import Button from "@mui/joy/Button";
import Svg from "@mui/material/SvgIcon";
import "../css/SearchBar.css"; // Import your CSS file for styling
import Search from "../assets/buscar.png"; // Import the search icon

function SearchBar() {
  return (
    <div className="search-bar">
      <Input
        sx={{ width: "37vw", height: "3vh" }}
        type="text"
        placeholder="Buscar título..."
      />
      <Button
        sx={{
          backgroundColor: "white",
          "&:hover": { backgroundColor: "#D4D4D4" },
        }}
        type="submit"
        className="BuscarBtn"
      >
        <img src={Search} className="searchImg"></img>
      </Button>
    </div>
  );
}

export default SearchBar;
