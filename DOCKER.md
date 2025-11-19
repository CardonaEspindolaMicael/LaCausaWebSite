# La Causa - Sitio Web

Sitio web profesional para La Causa, empresa de desarrollo de software boliviana.

## 📋 Requisitos

- Docker y Docker Compose instalados
- Puerto 80 disponible (o modificar en docker-compose.yml)

## 🚀 Despliegue Rápido

### Con Docker Compose (Recomendado)

```bash
# Descargar el proyecto
cd "Sitio Web"

# Construir e iniciar el contenedor
docker-compose up -d

# Ver logs en vivo
docker-compose logs -f lacausa-web

# Detener el contenedor
docker-compose down
```

**Acceso:** http://localhost

### Con Docker manualmente

```bash
# Construir imagen
docker build -t lacausa-website .

# Ejecutar contenedor
docker run -d -p 80:80 --name lacausa-website lacausa-website

# Ver logs
docker logs -f lacausa-website

# Detener
docker stop lacausa-website
docker rm lacausa-website
```

## 📁 Estructura

```
Sitio Web/
├── main.html              # Página principal
├── styles.css             # Estilos
├── script.js              # JavaScript (EmailJS integrado)
├── Dockerfile             # Configuración Docker
├── docker-compose.yml     # Orquestación de contenedores
├── nginx.conf             # Configuración de Nginx
├── .dockerignore          # Archivos a ignorar en Docker
└── .github/
    └── workflows/
        └── docker-build.yml  # CI/CD automático
```

## ⚙️ Configuración

### Archivo Dockerfile
- **Base:** nginx:alpine (ligero, ~40MB)
- **Puerto:** 80
- **Volumen:** Archivos estáticos en `/usr/share/nginx/html`

### nginx.conf
- Gzip compression habilitado
- Cache inteligente para archivos estáticos (30 días)
- Headers de seguridad
- Health check en `/health`

## 🔧 Variables de Entorno

El proyecto usa EmailJS con credenciales directas en `script.js`:
- `publicKey`: zXaUDkSuARycoZZxk
- `serviceId`: service_4u9jqnp
- `templateId_ToClient`: template_q042vca
- `templateId_ToAdmin`: template_tyz9sxl

## 📊 Monitoreo

Verificar que el contenedor está corriendo:

```bash
# Ver contenedores activos
docker-compose ps

# Verificar health check
curl http://localhost/health

# Ver logs
docker-compose logs lacausa-web
```

## 🌐 Despliegue en Producción

### Con Docker Hub

```bash
# Login
docker login

# Taggear imagen
docker tag lacausa-website username/lacausa-website:latest

# Push
docker push username/lacausa-website:latest
```

### Con AWS, Azure, o Google Cloud

Usar docker-compose.yml con ajustes de puerto y volúmenes según la plataforma.

## 🛡️ Seguridad

- Headers X-Frame-Options y X-Content-Type-Options configurados
- HTTPS recomendado en producción (agregar certificado SSL)
- Nginx se ejecuta como usuario `nginx`
- Archivos estáticos servidos como read-only

## 📝 Notas

- El sitio es completamente estático (SPA sin backend)
- EmailJS funciona con credenciales públicas (seguro para este caso)
- Nginx está configurado para redirigir errores 404 a main.html (para enrutamiento SPA)

## 🤝 Soporte

Para cambios o actualizaciones:
1. Editar archivos locales
2. Reconstruir: `docker-compose up -d --build`
3. Commit a Git (auto-despliega si tienes CI/CD)

---

**La Causa © 2025**
