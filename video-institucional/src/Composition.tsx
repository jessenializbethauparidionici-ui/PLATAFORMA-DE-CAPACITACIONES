import { Composition } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { VIDEO } from "./brand";
import { FEATURES } from "./data";
import { Intro } from "./scenes/Intro";
import { Objective } from "./scenes/Objective";
import { FeatureScene } from "./scenes/FeatureScene";
import { ScreenshotsShowcase } from "./scenes/ScreenshotsShowcase";
import { Closing } from "./scenes/Closing";

const TRANSITION_FRAMES = 20;

// Duraciones calculadas a partir de la narración (ver public/audio/durations.json
// y scripts/tts.py): audio + ~0.25s de entrada + ~0.6s de salida, en frames a 30fps.
const SCENE_DURATIONS = {
  intro: 487,
  objective: 509,
  screens: 580,
  closing: 738,
};

// Número de "huecos" de transición en la línea de tiempo: intro→objetivo,
// objetivo→feature1, entre cada feature, última feature→screens, screens→closing.
const TRANSITION_COUNT = 3 + FEATURES.length;

// Duración total = suma de escenas - solapes de las transiciones.
export const TOTAL_DURATION =
  SCENE_DURATIONS.intro +
  SCENE_DURATIONS.objective +
  FEATURES.reduce((sum, f) => sum + f.durationInFrames, 0) +
  SCENE_DURATIONS.screens +
  SCENE_DURATIONS.closing -
  TRANSITION_FRAMES * TRANSITION_COUNT;

const PlataformaVideo: React.FC = () => {
  return (
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.intro}>
        <Intro />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
      />

      <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.objective}>
        <Objective />
      </TransitionSeries.Sequence>

      {FEATURES.map((feature, index) => (
        <>
          <TransitionSeries.Transition
            key={`t-${feature.title}`}
            presentation={fade()}
            timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
          />
          <TransitionSeries.Sequence
            key={feature.title}
            durationInFrames={feature.durationInFrames}
          >
            <FeatureScene feature={feature} index={index} total={FEATURES.length} />
          </TransitionSeries.Sequence>
        </>
      ))}

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
      />

      <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.screens}>
        <ScreenshotsShowcase durationInFrames={SCENE_DURATIONS.screens} />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
      />

      <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.closing}>
        <Closing />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};

export const PlataformaComposition = () => {
  return (
    <Composition
      id="PlataformaCapacitaciones"
      component={PlataformaVideo}
      durationInFrames={TOTAL_DURATION}
      fps={VIDEO.fps}
      width={VIDEO.width}
      height={VIDEO.height}
    />
  );
};
