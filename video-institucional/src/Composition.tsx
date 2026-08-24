import { Composition } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { VIDEO } from "./brand";
import { FEATURES } from "./data";
import { Intro } from "./scenes/Intro";
import { Objective } from "./scenes/Objective";
import { FeatureScene } from "./scenes/FeatureScene";
import { Closing } from "./scenes/Closing";

const TRANSITION_FRAMES = 20;

const SCENE_DURATIONS = {
  intro: 240,
  objective: 210,
  feature: 330,
  closing: 400,
};

// Duración total = suma de escenas - solapes de las transiciones (deben dar 3600f / 120s a 30fps)
export const TOTAL_DURATION =
  SCENE_DURATIONS.intro +
  SCENE_DURATIONS.objective +
  SCENE_DURATIONS.feature * FEATURES.length +
  SCENE_DURATIONS.closing -
  TRANSITION_FRAMES * (2 + FEATURES.length);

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
            durationInFrames={SCENE_DURATIONS.feature}
          >
            <FeatureScene feature={feature} index={index} total={FEATURES.length} />
          </TransitionSeries.Sequence>
        </>
      ))}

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
