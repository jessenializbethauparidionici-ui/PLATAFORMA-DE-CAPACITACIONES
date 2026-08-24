export type Screenshot = {
  file: string;
  label: string;
};

// Capturas reales de la plataforma (proporcionadas por Jessenia) mostradas
// en la escena "Así se ve en la plataforma".
export const SCREENSHOTS: Screenshot[] = [
  { file: "01-programar-curso.png", label: "Programar Curso" },
  { file: "02-historial-safestart.png", label: "Historial SafeStart" },
  { file: "03-evalua-tu-estado.png", label: "Evalúa tu Estado" },
  { file: "04-pac-dashboard.png", label: "PAC — Programa Anual de Capacitaciones" },
  { file: "05-alertas.png", label: "Alertas de vencimiento" },
];
