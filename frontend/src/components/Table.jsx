import * as React from "react";
import { styled } from "@mui/material/styles";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import Button from "@mui/joy/Button";
import Rating from "./Rating.jsx";

import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import EditIcon from "@mui/icons-material/Edit";
import SvgIcon from "@mui/material/SvgIcon";

const fuente =
  'Lato, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif';

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: "#D14B4B",
    color: theme.palette.common.black,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": {
    backgroundColor: theme.palette.action.hover,
  },
  // hide last border
  "&:last-child td, &:last-child th": {
    border: 0,
  },
}));

function createData(title, state, natiPts, emmaPts, comments) {
  return { title, state, natiPts, emmaPts, comments };
}

const rows = [
  createData(
    "Spider-Man: Into the Spiderverse",
    "En proceso",
    2.5,
    3,
    "Muy larga, nos aburrimos rápido "
  ),
  createData(
    "Lilo & Stitch",
    "Pendiente",
    0,
    0,
    "Muy ansiosos (Nati) por verla"
  ),
  createData("Mickey 17", "Vista", 4.5, 5, "Primera salida al cine"),
  createData("Severance", "Vista", 3, 5, "Nos encanta Helly (sólo a Emma 😡)"),
  createData("Pequeña señorita Sunshine", "Vista", 5, 4.5, "Para reflexionar"),
];

export default function CustomizedTables() {
  return (
    <TableContainer
      component={Paper}
      sx={{ width: "75vw", marginTop: "4vh", height: "41.186vh" }}
    >
      <Table aria-label="customized table">
        <TableHead>
          <TableRow>
            <StyledTableCell sx={{ fontFamily: fuente, fontSize: "1vw" }}>
              Título
            </StyledTableCell>
            <StyledTableCell
              sx={{ fontFamily: fuente, fontSize: "1vw" }}
              align="left"
            >
              Estado
            </StyledTableCell>
            <StyledTableCell
              sx={{ fontFamily: fuente, fontSize: "1vw" }}
              align="left"
            >
              Puntuación de Nati
            </StyledTableCell>
            <StyledTableCell
              sx={{ fontFamily: fuente, fontSize: "1vw" }}
              align="left"
            >
              Puntuación de Emma
            </StyledTableCell>
            <StyledTableCell
              sx={{ fontFamily: fuente, fontSize: "1vw", width: "18vw" }}
              align="left"
            >
              Comentarios
            </StyledTableCell>
            <StyledTableCell
              sx={{ fontFamily: fuente, fontSize: "1vw" }}
              align="center"
            >
              Acciones
            </StyledTableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row, index) => (
            <StyledTableRow key={row.title}>
              <StyledTableCell
                sx={{ fontFamily: fuente }}
                component="th"
                scope="row"
              >
                {row.title}
              </StyledTableCell>
              <StyledTableCell sx={{ fontFamily: fuente }} align="left">
                {row.state}
              </StyledTableCell>
              <StyledTableCell sx={{ fontFamily: fuente }} align="left">
                <Rating readOnly={true}></Rating>{" "}
              </StyledTableCell>
              <StyledTableCell sx={{ fontFamily: fuente }} align="left">
                <Rating readOnly={true}></Rating>
              </StyledTableCell>
              <StyledTableCell sx={{ fontFamily: fuente }} align="left">
                {row.comments}
              </StyledTableCell>
              <StyledTableCell sx={{ fontFamily: fuente }} align="right">
                <Button
                  sx={{
                    backgroundColor: "transparent",
                    width: "2vw",
                    "&:hover": {
                      backgroundColor: "#D4D4D4",
                    },
                  }}
                  onClick={() => ManejarEditar(index)}
                >
                  <SvgIcon>
                    <EditIcon sx={{ color: "blue" }} />
                  </SvgIcon>
                </Button>
                <Button
                  sx={{
                    marginLeft: "4px",
                    backgroundColor: "transparent",
                    width: "2vw",
                    "&:hover": {
                      backgroundColor: "#D4D4D4",
                    },
                  }}
                  onClick={() => ManejarBorrar(index)}
                >
                  <SvgIcon>
                    <DeleteOutlineIcon sx={{ color: "red" }} />
                  </SvgIcon>
                </Button>
              </StyledTableCell>
            </StyledTableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
