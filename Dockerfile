# Etapa 1: compilar el sitio. Necesita Node y todas las dependencias.
FROM node:26-alpine AS build
WORKDIR /app

# Primero solo la lista de dependencias: si no cambia, Docker reutiliza la instalación.
COPY package.json package-lock.json ./
RUN npm ci

# Después, el resto del proyecto (menos lo que excluye .dockerignore).
COPY . .

# Vite escribe esta dirección dentro del código al compilar.
ARG VITE_CONTACT_ENDPOINT
RUN npm run build

# Etapa 2: la imagen final. Solo un servidor web y los archivos compilados.
FROM nginx:stable-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
