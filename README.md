<p align="center">
  <b>⛩️ ZenAnime</b><br>
  <sub>Buscá y mirá anime sin publicidad — scraping server-side de múltiples fuentes.</sub>
</p>

<p align="center">
  <img src="screenshot.png" alt="ZenAnime" width="600">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js_16-000000?style=flat&logo=next.js&logoColor=white" alt="Next.js">
  <img src="https://img.shields.io/badge/React-61DAFB?style=flat&logo=react&logoColor=black" alt="React">
  <img src="https://img.shields.io/badge/Tailwind-06B6D4?style=flat&logo=tailwindcss&logoColor=white" alt="Tailwind">
  <img src="https://img.shields.io/badge/Deploy-Cloudflare-F38020?style=flat&logo=cloudflare&logoColor=white" alt="Cloudflare">
</p>

---

## Qué hace

Web para buscar y reproducir anime sin publicidad. El servidor hace **scraping en vivo** de las fuentes (JKAnime y AnimeFLV) y consulta la API de **Jikan** (MyAnimeList) para los metadatos: sinopsis, puntaje, géneros, estudios y más.

## Funcionalidades

- **Búsqueda** de anime combinando múltiples fuentes (corrige typos con Jikan).
- **Detalle** del anime: sinopsis, puntaje, géneros y estudios.
- **Reproducción** de episodios con lista de capítulos.
- **Videos** extraídos por episodio.
- Scraping server-side con `fetch`.
- Cache en memoria para no repetir peticiones.

## Uso local

```bash
npm install
npm run dev:vinext      # http://localhost:3001
```

## Tecnologías

| Capa | Stack |
|------|-------|
| Framework | Next.js 16 (App Router) sobre vinext |
| Hosting | Cloudflare Workers |
| UI | React 19 |
| Estilos | Tailwind CSS |
| Scraping | Cheerio + `fetch` |
| Metadatos | Jikan API (MyAnimeList) |

---

> [!WARNING]
> **Solo uso educativo.** Este proyecto existe únicamente para aprender desarrollo web, scraping y APIs. No está afiliado ni respaldado por ningún sitio de streaming. Su uso puede violar los Términos de Servicio de sitios de terceros; el usuario es responsable de cumplir las leyes de su jurisdicción. No se recomienda usarlo para consumir contenido con derechos de autor.

---

<p align="center"><sub>Hecho con ❤️ por <a href="https://github.com/anthoniriv">Anthoni Rivera</a></sub></p>
