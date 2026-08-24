import {
  ListChecks,
  Mail,
  Stethoscope,
  CalendarCheck2,
  IdCard,
  Megaphone,
  ShieldCheck,
  KeyRound,
  FileBarChart,
  type LucideIcon,
} from "lucide-react";
import { COLORS } from "./brand";

export type Feature = {
  eyebrow: string;
  title: string;
  description: string;
  Icon: LucideIcon;
  accent: string;
  audioFile: string;
  durationInFrames: number;
};

// durationInFrames = duración del audio narrado (public/audio/*.mp3, ver
// scripts/tts.py y public/audio/durations.json) + margen de entrada/salida,
// redondeado a frames a 30fps.
export const FEATURES: Feature[] = [
  {
    eyebrow: "Capacidad 1 de 9",
    title: "Control de cursos y autorizaciones",
    description:
      "Visualiza en un solo lugar el estado de cursos y autorizaciones de cada trabajador, con semáforo de vencimientos en tiempo real.",
    Icon: ListChecks,
    accent: COLORS.orange,
    audioFile: "f1.mp3",
    durationInFrames: 448,
  },
  {
    eyebrow: "Capacidad 2 de 9",
    title: "Alertas automáticas al correo",
    description:
      "La plataforma avisa por correo antes de que un curso o autorización venza, para que ningún plazo se pase por alto.",
    Icon: Mail,
    accent: COLORS.teal,
    audioFile: "f2.mp3",
    durationInFrames: 418,
  },
  {
    eyebrow: "Capacidad 3 de 9",
    title: "Alertas de EMOs",
    description:
      "Seguimiento y aviso oportuno de los Exámenes Médicos Ocupacionales de cada colaborador, antes de que venzan.",
    Icon: Stethoscope,
    accent: COLORS.orange,
    audioFile: "f3.mp3",
    durationInFrames: 307,
  },
  {
    eyebrow: "Capacidad 4 de 9",
    title: "Seguimiento al Programa Anual de Capacitaciones",
    description:
      "Controla el avance real del programa anual frente a lo planificado, módulo por módulo y trabajador por trabajador.",
    Icon: CalendarCheck2,
    accent: COLORS.teal,
    audioFile: "f4.mp3",
    durationInFrames: 356,
  },
  {
    eyebrow: "Capacidad 5 de 9",
    title: "Fotocheck de cursos del trabajador",
    description:
      "Genera y descarga el fotocheck con el estado de cursos y autorizaciones de cada trabajador, listo para imprimir.",
    Icon: IdCard,
    accent: COLORS.orange,
    audioFile: "f5.mp3",
    durationInFrames: 322,
  },
  {
    eyebrow: "Capacidad 6 de 9",
    title: "Control de charlas de seguridad",
    description:
      "Registra la asistencia y el cumplimiento de las charlas de seguridad de forma ordenada, trazable y siempre disponible.",
    Icon: Megaphone,
    accent: COLORS.teal,
    audioFile: "f6.mp3",
    durationInFrames: 353,
  },
  {
    eyebrow: "Capacidad 7 de 9",
    title: "Historias de SafeStart y Evalúa tu Estado",
    description:
      "Lleva el registro de las historias de SafeStart y del estado de cada trabajador, con avance visible módulo a módulo.",
    Icon: ShieldCheck,
    accent: COLORS.orange,
    audioFile: "f7.mp3",
    durationInFrames: 339,
  },
  {
    eyebrow: "Capacidad 8 de 9",
    title: "Ingreso con usuario y contraseña",
    description:
      "Acceso diferenciado para administradores y lectores, preservando la confidencialidad de la información del personal.",
    Icon: KeyRound,
    accent: COLORS.teal,
    audioFile: "f8.mp3",
    durationInFrames: 376,
  },
  {
    eyebrow: "Capacidad 9 de 9",
    title: "Reportes gerenciales al instante",
    description:
      "Genera reportes en PDF, Excel, WhatsApp y correo con un clic — listos para presentar a gerencia.",
    Icon: FileBarChart,
    accent: COLORS.orange,
    audioFile: "f9.mp3",
    durationInFrames: 402,
  },
];
