import React from "react";
import Input from "@mui/joy/Input";
import Button from "@mui/joy/Button";
import "../css/SearchBar.css";
import Search from "../assets/buscar.png";

function SearchBar({ searchQuery, onSearchChange, onSearch }) {
  const handleKeyDown = (e) => {
    if (e.key === "Enter") onSearch();
  };

  return (
    <div className="search-bar">
      <Input
        sx={{ width: "37vw", height: "3vh" }}
        type="text"
        placeholder="Buscar título..."
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <Button
        sx={{
          backgroundColor: "white",
          "&:hover": { backgroundColor: "#D4D4D4" },
        }}
        type="submit"
        className="BuscarBtn"
        onClick={onSearch}
      >
        <img src={Search} className="searchImg" alt="Buscar" />
      </Button>
    </div>
  );
}

export default SearchBar;
