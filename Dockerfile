# Etapa 1: Usar imagen de Nginx para servir archivos estáticos
FROM nginx:alpine

# Establecer el directorio de trabajo
WORKDIR /usr/share/nginx/html

# Copiar los archivos del proyecto al contenedor
COPY main.html .
COPY styles.css .
COPY script.js .

# Copiar configuración personalizada de Nginx (opcional pero recomendado)
COPY nginx.conf /etc/nginx/nginx.conf

# Exponer el puerto 80
EXPOSE 80

# Comando para iniciar Nginx
CMD ["nginx", "-g", "daemon off;"]
