/*
    * Movies Procedures *
    ---------------------
*/

CREATE PROCEDURE INSERT_PELICULA(
    TITULO VARCHAR(50),
    ID_ESTADO SMALLINT,
    NATI_PTS NUMERIC(2,1),
    EMMA_PTS NUMERIC(2,1),
    COMENTARIOS VARCHAR(500)
)

LANGUAGE plpgsql
AS $$

BEGIN
    INSERT INTO PELICULA (titulo, id_estado, natipts, emma_pts, notas)
    VALUES (TITULO, ID_ESTADO, NATI_PTS, EMMA_PTS, COMENTARIOS);
END;
$$;


CREATE FUNCTION GET_PELICULAS()
RETURNS SETOF PELICULA

LANGUAGE plpgsql
AS $$
BEGIN
    RETURN QUERY
    SELECT id_pelicula, titulo, id_estado, natipts, emma_pts, comentarios
    FROM PELICULA;
END;
$$;

CREATE PROCEDURE UPDATE_MOVIE(
    ID_PELICULA SMALLINT,
    TITULO VARCHAR(50),
    ID_ESTADO SMALLINT,
    NATI_PTS NUMERIC(2,1),
    EMMA_PTS NUMERIC(2,1),
    COMENTARIOS VARCHAR(500)
)
LANGUAGE plpgsql
AS $$
BEGIN
    UPDATE PELICULA
    SET titulo = TITULO,
        id_estado = ID_ESTADO,
        natipts = NATI_PTS,
        emma_pts = EMMA_PTS,
        comentarios = COMENTARIOS
    WHERE id_pelicula = ID_PELICULA;
END;
$$;



CREATE PROCEDURE DELETE_PELICULA(
    ID_PELICULA SMALLINT
)

LANGUAGE plpgsql
AS $$
BEGIN
    DELETE FROM PELICULA
    WHERE id_pelicula = ID_PELICULA;
END;
$$;

CREATE FUNCTION GET_PELICULA_BY_TITLE(
    TITULO VARCHAR(50)
)

RETURNS SETOF PELICULA
LANGUAGE plpgsql
AS $$
BEGIN
    RETURN QUERY
    SELECT id_pelicula, titulo, id_estado, natipts, emma_pts, comentarios
    FROM PELICULA
    WHERE titulo ILIKE '%' || TITULO || '%'
    ORDER BY titulo;
END;
$$;


/*
    * States Procedures *
    ---------------------
*/


CREATE FUNCTION GET_ESTADOS()
RETURNS SETOF ESTADO
LANGUAGE plpgsql
AS $$
BEGIN
    RETURN QUERY
    SELECT id_estado, estado
    FROM ESTADO
    ORDER BY estado;
END;
$$;