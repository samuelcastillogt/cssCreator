import type { Metadata } from "next";
import GradientStudio from "./components/GradientStudio";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Gradient Studio | CSS Creator",
  description:
    "Genera gradientes lineales, radiales y cónicos listos para producción con parámetros avanzados pensados para frontends profesionales.",
  keywords: [
    "generador de gradientes",
    "css gradients",
    "linear gradient",
    "radial gradient",
    "conic gradient",
    "herramienta para desarrolladores",
  ],
};

const gradientHighlights = [
  {
    title: "Cobertura completa",
    text: "Activa gradientes lineales, radiales o cónicos y ajusta ángulos en tiempo real sin pelear con la sintaxis.",
  },
  {
    title: "Paletas controladas",
    text: "Administra hasta tres colores con inputs sincrónicos para garantizar consistencia cromática en cada sistema de diseño.",
  },
  {
    title: "Salida confiable",
    text: "Copia CSS con fallback automático para navegadores legacy directamente en un bloque listo para pegar en tu repo.",
  },
];

const gradientUseCases = [
  {
    title: "Interfaces SaaS",
    description:
      "Define hero sections o barras de estado con gradientes suaves que respetan lineamientos de marca sin depender de herramientas de diseño externas.",
  },
  {
    title: "Design Systems",
    description:
      "Documenta tokens de color y ejemplos de uso exportando el CSS generado hacia tus librerías de componentes.",
  },
  {
    title: "Prototipos técnicos",
    description:
      "Itera sobre propuestas visuales directamente desde el navegador y comparte el snippet con tu equipo en segundos.",
  },
];

export default function Home() {
  return (
    <>
      <section className="seo-hero" aria-labelledby="gradient-hero-title">
        <p className="seo-eyebrow">Generador de gradientes CSS</p>
        <h2 id="gradient-hero-title">
          Gradientes coherentes para sistemas de diseño exigentes
        </h2>
        <p>
          Optimiza la creación de fondos y overlays con una interfaz creada para desarrolladores. El panel te permite
          explorar combinaciones cromáticas, validar contrastes y obtener código listo para integrarse en cualquier stack
          moderno sin pasos intermedios.
        </p>
        <ul className="seo-list">
          {gradientHighlights.map((item) => (
            <li key={item.title}>
              <strong>{item.title}:</strong> {item.text}
            </li>
          ))}
        </ul>
      </section>

      <GradientStudio />

      <section className="seo-grid" aria-labelledby="gradient-usecases">
        <h2 id="gradient-usecases">Cómo utiliza la comunidad Gradient Studio</h2>
        <div className="seo-grid-cards">
          {gradientUseCases.map((useCase) => (
            <article key={useCase.title} className="seo-card">
              <h3>{useCase.title}</h3>
              <p>{useCase.description}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
