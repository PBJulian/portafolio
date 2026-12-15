# Portafolio — José Julian Pérez Bustamante

Sitio estático en Astro, publicado en GitHub Pages: https://pbjulian.github.io/portafolio/

## Desarrollo

```bash
npm install
npm run dev       # http://localhost:4321/portafolio/
npm run build     # astro check + compilación a dist/
npm run preview
```

## Contenido

Todo el contenido vive en `src/data/`:

- `projects.ts`: proyectos principales. Para agregar uno, añade un objeto al arreglo; la portada,
  la lista y la página `/proyectos/<slug>/` se generan solas. Las imágenes van en `src/assets/projects/`.
- `site.ts`: perfil, sobre mí, experiencia, formación, habilidades y otros proyectos.

Reglas: solo cifras verificables (CV o README de cada repo), sin teléfono, sin datos de clientes
y sin capturas de repositorios privados.

## Publicación

El workflow `.github/workflows/deploy.yml` compila y publica en cada push a `main`.
En el repositorio de GitHub: Settings → Pages → Source: **GitHub Actions**.

Si el repositorio no se llama `portafolio`, cambia `REPO` en `astro.config.mjs` y la ruta en `public/robots.txt`.
