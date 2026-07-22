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
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";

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
  "&:last-child td, &:last-child th": {
    border: 0,
  },
}));

export default function CustomizedTables({ peliculas, cargando, onEdit, onDelete }) {
  if (cargando) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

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
          {peliculas.length === 0 ? (
            <StyledTableRow>
              <StyledTableCell colSpan={6} align="center">
                No hay películas cargadas
              </StyledTableCell>
            </StyledTableRow>
          ) : (
            peliculas.map((row) => (
              <StyledTableRow key={row.id}>
                <StyledTableCell
                  sx={{ fontFamily: fuente }}
                  component="th"
                  scope="row"
                >
                  {row.titulo}
                </StyledTableCell>
                <StyledTableCell sx={{ fontFamily: fuente }} align="left">
                  {row.estado}
                </StyledTableCell>
                <StyledTableCell sx={{ fontFamily: fuente }} align="left">
                  <Rating value={row.nati_pts} readOnly={true} />
                </StyledTableCell>
                <StyledTableCell sx={{ fontFamily: fuente }} align="left">
                  <Rating value={row.emma_pts} readOnly={true} />
                </StyledTableCell>
                <StyledTableCell sx={{ fontFamily: fuente }} align="left">
                  {row.comentarios}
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
                    onClick={() => onEdit(row)}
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
                    onClick={() => onDelete(row.id)}
                  >
                    <SvgIcon>
                      <DeleteOutlineIcon sx={{ color: "red" }} />
                    </SvgIcon>
                  </Button>
                </StyledTableCell>
              </StyledTableRow>
            ))
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
