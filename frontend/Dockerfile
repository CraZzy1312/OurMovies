# Etapa 1: construir la app con Vite
FROM node:18 AS builder

# Crea el directorio de trabajo dentro del contenedor
WORKDIR /app

# Copia los archivos del proyecto
COPY package*.json ./
COPY vite.config.* ./
COPY . .

# Instala dependencias
RUN npm install

# Construye el proyecto
RUN npm run build

# Etapa 2: servir con NGINX
FROM nginx:stable-alpine

# Elimina el contenido por defecto de nginx
RUN rm -rf /usr/share/nginx/html/*

# Copia archivos construidos desde el builder
COPY --from=builder /app/dist /usr/share/nginx/html

# (opcional) Si usas React Router con Vite:
# COPY nginx.conf /etc/nginx/nginx.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
