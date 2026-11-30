# Portfolio — Jean Pierre Crespin Huaman

Portfolio personal estático construido con **Next.js 16 (`output: 'export'`)**, **React 19**, **TypeScript** y **Tailwind CSS v4**, sin backend y preparado para desplegarse directamente en **GitHub Pages**.

## Desarrollo local

```bash
pnpm install
pnpm dev
```

## Validación y build estático

```bash
pnpm typecheck
pnpm build
```

El build genera los archivos estáticos listos para servir en la carpeta `out/`.

## Despliegue en GitHub Pages

El repositorio incluye el workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), que se ejecuta automáticamente al hacer `push` a `main`:

1. Sube la carpeta `website-style-request` como raíz de tu repositorio en GitHub (por ejemplo `JeanPierreCrespin.github.io` o un repositorio de proyecto como `porfolio`).
2. En GitHub, abre **Settings → Pages → Build and deployment** y selecciona **GitHub Actions** como fuente (`Source`).
3. Haz push a `main`. El workflow configura `NEXT_PUBLIC_BASE_PATH` automáticamente según el nombre del repositorio y publica la carpeta `./out`.
