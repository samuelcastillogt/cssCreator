import type { Metadata } from "next";
import ReactNativeConverter from "../components/ReactNativeConverter";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "React Native Converter | CSS Creator",
  description:
    "Transforma tus reglas CSS en objetos StyleSheet.create coherentes con los lineamientos de React Native en segundos.",
  keywords: [
    "react native",
    "stylesheet create",
    "convertir css",
    "css to react native",
    "rn styles",
  ],
};

const heroPoints = [
  {
    title: "Parsing inteligente",
    content:
      "Detecta selectores, limpia comentarios y capitaliza propiedades para que tus estilos sigan las convenciones camelCase sin esfuerzo.",
  },
  {
    title: "Unidades adaptadas",
    content:
      "Convierte valores en px y números a escala nativa, separa márgenes y paddings compuestos y marca los casos que requieren ajuste manual.",
  },
  {
    title: "Código listo",
    content:
      "Obtén el bloque completo con la importación de StyleSheet y copia en un click para integrarlo en tu componente RN.",
  },
];

const bestPractices = [
  {
    title: "Define un selector por bloque",
    description:
      "El convertidor toma el primer selector disponible y lo usa como nombre en el StyleSheet. Mantén tus snippets acotados para mayor claridad.",
  },
  {
    title: "Revisa propiedades no soportadas",
    description:
      "Sombras complejas, filtros y porcentajes generan avisos para que ajustes manualmente con alternativas compatibles en React Native.",
  },
  {
    title: "Integra tokens",
    description:
      "Sustituye colores o tamaños finales por constantes de tu design system una vez pegues la salida en tu proyecto.",
  },
];

export default function ReactNativePage() {
  return (
    <>
      <section className="seo-hero" aria-labelledby="rn-hero-title">
        <p className="seo-eyebrow">Utilidad para React Native</p>
        <h2 id="rn-hero-title">Convierte CSS clásico en StyleSheet.create mantenible</h2>
        <p>
          Simplifica la migración de maquetas web hacia proyectos móviles. Pega tus reglas favoritas y obtén un objeto listo para usar
          en React Native, con advertencias sobre propiedades que necesitan tratamiento especial.
        </p>
        <ul className="seo-list">
          {heroPoints.map((point) => (
            <li key={point.title}>
              <strong>{point.title}:</strong> {point.content}
            </li>
          ))}
        </ul>
      </section>

      <ReactNativeConverter />

      <section className="seo-grid" aria-labelledby="rn-best-practices">
        <h2 id="rn-best-practices">Buenas prácticas para llevar estilos a React Native</h2>
        <div className="seo-grid-cards">
          {bestPractices.map((practice) => (
            <article key={practice.title} className="seo-card">
              <h3>{practice.title}</h3>
              <p>{practice.description}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
