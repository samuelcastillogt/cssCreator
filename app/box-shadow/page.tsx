import type { Metadata } from "next";
import BoxShadowStudio from "../components/BoxShadowStudio";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Box Shadow Studio | CSS Creator",
  description:
    "Construye sombras externas, inset y efectos de neumorfismo optimizados para interfaces profesionales y documenta el CSS sin esfuerzo.",
  keywords: [
    "box shadow generator",
    "sombra css",
    "neumorphism",
    "shadow builder",
    "herramienta frontend",
  ],
};

const shadowBenefits = [
  {
    title: "Control vectorial",
    text: "Modifica offsets, blur y spread con sliders precisos y previsualiza el resultado en un lienzo oscuro que replica entornos reales.",
  },
  {
    title: "Soporte para neumorfismo",
    text: "Activa pares de luces y sombras balanceadas para tarjetas o componentes táctiles sin memorizar fórmulas complejas.",
  },
  {
    title: "Documentación inmediata",
    text: "Exporta el bloque CSS completo con valores de color y radio listos para tus guías de estilo o repositorios de componentes.",
  },
];

const shadowTips = [
  {
    title: "Probar diferentes superficies",
    description: "Combina el color de superficie con la intensidad de la sombra para simular tarjetas claras, dashboards oscuros o layouts mixtos.",
  },
  {
    title: "Verificar accesibilidad",
    description: "Utiliza el modo inset para validar estados de foco y campos activos donde la sombra influye en la percepción del usuario.",
  },
  {
    title: "Guardar presets",
    description: "Copia los valores preferidos en tu colección personal y reutilízalos como tokens en tu librería de componentes.",
  },
];

export default function BoxShadowPage() {
  return (
    <>
      <section className="seo-hero" aria-labelledby="shadow-hero-title">
        <p className="seo-eyebrow">Generador de sombras CSS</p>
        <h2 id="shadow-hero-title">Sombras calibradas para productos listos para producción</h2>
        <p>
          Ajusta cada parámetro de <code>box-shadow</code> con la precisión que exige un equipo de frontend. Define modos inset, superficies,
          neumorfismo y radios sin abandonar el navegador, asegurando consistencia entre diseño y desarrollo.
        </p>
        <ul className="seo-list">
          {shadowBenefits.map((benefit) => (
            <li key={benefit.title}>
              <strong>{benefit.title}:</strong> {benefit.text}
            </li>
          ))}
        </ul>
      </section>

      <BoxShadowStudio />

      <section className="seo-grid" aria-labelledby="shadow-tips">
        <h2 id="shadow-tips">Buenas prácticas para diseñar sombras útiles</h2>
        <div className="seo-grid-cards">
          {shadowTips.map((tip) => (
            <article key={tip.title} className="seo-card">
              <h3>{tip.title}</h3>
              <p>{tip.description}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
