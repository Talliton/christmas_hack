import {
  AbsoluteFill,
  OffthreadVideo,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from 'remotion';

const FPS = 30;
const s = (sec: number) => Math.round(sec * FPS);

const INK = '#17141f';
const BG = '#edecf4';
const MUTE = '#67626f';
const LAYERS = ['#f5b3a4', '#dba6de', '#93d8c3', '#ebcf90', '#a9bdf2'];

const FONT = "'Urbanist', 'SF Pro Display', system-ui, sans-serif";

const rise = (frame: number, delay = 0) => {
  const t = interpolate(frame - delay, [0, 18], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return { opacity: t, transform: `translateY(${(1 - t) * 26}px)` };
};

const Card = ({
  title,
  sub,
  chips,
}: {
  title: string;
  sub: string;
  chips?: boolean;
}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        background: INK,
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: FONT,
        color: '#fff',
      }}
    >
      {chips && (
        <div style={{ display: 'flex', gap: 14, marginBottom: 44, ...rise(f) }}>
          {LAYERS.map((c, i) => (
            <div
              key={c}
              style={{
                width: 22,
                height: 22,
                borderRadius: 7,
                background: c,
                transform: `translateY(${Math.sin((f + i * 9) / 14) * 5}px)`,
              }}
            />
          ))}
        </div>
      )}
      <div
        style={{
          fontSize: 86,
          fontWeight: 700,
          letterSpacing: '-0.03em',
          maxWidth: 1200,
          textAlign: 'center',
          lineHeight: 1.05,
          ...rise(f, 8),
        }}
      >
        {title}
      </div>
      <div
        style={{
          marginTop: 30,
          fontSize: 34,
          color: '#bdb8ae',
          fontWeight: 500,
          ...rise(f, 20),
        }}
      >
        {sub}
      </div>
    </AbsoluteFill>
  );
};

const Scene = ({
  clip,
  startAt,
  label,
  caption,
}: {
  clip: string;
  startAt: number;
  label: string;
  caption: string;
}) => {
  const f = useCurrentFrame();
  const fade = interpolate(f, [0, 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <AbsoluteFill style={{ background: BG, fontFamily: FONT, opacity: fade }}>
      <div
        style={{
          position: 'absolute',
          top: 54,
          width: '100%',
          textAlign: 'center',
          ...rise(f, 4),
        }}
      >
        <span
          style={{
            display: 'inline-block',
            background: INK,
            color: '#fff',
            borderRadius: 999,
            padding: '10px 26px',
            fontSize: 30,
            fontWeight: 700,
            letterSpacing: '-0.01em',
          }}
        >
          {label}
        </span>
      </div>
      <div
        style={{
          position: 'absolute',
          top: 140,
          left: (1920 - 1420) / 2,
          width: 1420,
          borderRadius: 22,
          overflow: 'hidden',
          border: '1px solid #e7e3ef',
          boxShadow: '0 24px 70px rgba(23,20,31,0.18)',
          ...rise(f, 8),
        }}
      >
        <OffthreadVideo
          src={staticFile(`clips/${clip}`)}
          startFrom={startAt}
          style={{ width: '100%', display: 'block' }}
          muted
        />
      </div>
      <div
        style={{
          position: 'absolute',
          bottom: 46,
          width: '100%',
          textAlign: 'center',
          ...rise(f, 14),
        }}
      >
        <span style={{ fontSize: 30, color: MUTE, fontWeight: 600 }}>
          {caption}
        </span>
      </div>
    </AbsoluteFill>
  );
};

// clip segments (seconds): skip load + initial scroll
const scenes: {
  dur: number;
  render: () => JSX.Element;
}[] = [
  {
    dur: 3.4,
    render: () => (
      <Card
        title="A playable library of AI tools"
        sub="Learn Modal and Devin by using them — no account needed."
        chips
      />
    ),
  },
  {
    dur: 8.6,
    render: () => (
      <Scene
        clip="map.webm"
        startAt={s(0.6)}
        label="The map"
        caption="Every tool in its layer. Lines show what stacks well together."
      />
    ),
  },
  {
    dur: 15.5,
    render: () => (
      <Scene
        clip="modal.webm"
        startAt={s(4.2)}
        label="Modal"
        caption="Call a function — watch a container start, run, and scale to zero."
      />
    ),
  },
  {
    dur: 8.5,
    render: () => (
      <Scene
        clip="modal-warm.webm"
        startAt={s(4.6)}
        label="No cold start"
        caption="Keep one container ready and the next call is instant."
      />
    ),
  },
  {
    dur: 15.5,
    render: () => (
      <Scene
        clip="devin.webm"
        startAt={s(4.2)}
        label="Devin"
        caption="Hand over a task — it plans, works in its own machine, opens a pull request."
      />
    ),
  },
  {
    dur: 13,
    render: () => (
      <Scene
        clip="setup.webm"
        startAt={s(4.2)}
        label="Devin on Modal"
        caption="Devin's brain in the cloud. Your GPU sandbox doing the work."
      />
    ),
  },
  {
    dur: 6,
    render: () => (
      <Scene
        clip="words.webm"
        startAt={s(0.8)}
        label="Words"
        caption="Every term, in plain English."
      />
    ),
  },
  {
    dur: 4.5,
    render: () => (
      <Card
        title="Every step cites the docs."
        sub="Playable models, guided tutorials, one small real build."
      />
    ),
  },
];

let cursor = 0;
const withOffsets = scenes.map((sc) => {
  const from = cursor;
  cursor += s(sc.dur);
  return { ...sc, from };
});
export const TOTAL_FRAMES = cursor;

export const Demo = () => (
  <AbsoluteFill style={{ background: BG }}>
    {withOffsets.map((sc, i) => (
      <Sequence key={i} from={sc.from} durationInFrames={s(sc.dur)}>
        {sc.render()}
      </Sequence>
    ))}
  </AbsoluteFill>
);
