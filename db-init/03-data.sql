INSERT INTO ESTADO (estado)
VALUES ('Visto'), ('Por ver'), ('Abandonada'), ('En proceso'), ('Repetida');


INSERT INTO PELICULA (titulo, id_estado, nati_pts, emma_pts, comentarios)
VALUES ('Spiderman No Way Home', 1, 4.5, 5.0, 'Una gran película de superhéroes con un gran villano.'),
       ('The Matrix', 1, 4.0, 4.5, 'Un clásico de la ciencia ficción con una trama intrigante.'), 
       ('Inception', 2, 4.8, 4.9, 'Una película que te hace cuestionar la realidad.'), 
       ('Interstellar', 3, 4.7, 4.8, 'Una obra maestra visual y emocional.'), 
       ('The Godfather', 1, 5.0, 5.0, 'Un clásico del cine que nunca pasa de moda.');
