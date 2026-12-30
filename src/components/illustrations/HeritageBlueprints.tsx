import type { SVGProps } from "react";

type IlluProps = SVGProps<SVGSVGElement> & { title?: string };

function Frame({ children, ...props }: IlluProps) {
  return (
    <svg viewBox="0 0 320 200" role="img" aria-hidden={!props.title} {...props}>
      {props.title ? <title>{props.title}</title> : null}
      <rect x="0.5" y="0.5" width="319" height="199" fill="#FFFCF7" stroke="#1C191726" />
      <rect x="12" y="12" width="296" height="176" fill="none" stroke="#1C191718" strokeDasharray="3 3" />
      {children}
    </svg>
  );
}

export function ChurchBlueprint(props: IlluProps) {
  return (
    <Frame title={props.title ?? "Architectural elevation — Sariaya Church"} {...props}>
      <g stroke="#1E4D3A" strokeWidth="1.5" fill="none">
        <path d="M60 160 H260" />
        <path d="M90 160 V90 H180 V160" />
        <path d="M90 90 L135 55 L180 90" />
        <rect x="120" y="110" width="30" height="50" />
        <path d="M180 160 V70 H230 V160" />
        <circle cx="205" cy="95" r="8" />
        <path d="M195 70 H215 V55 H195 Z" />
        <path d="M100 120 h15 M155 120 h15 M190 120 h30 M190 135 h30" opacity="0.6" />
      </g>
      <text x="20" y="30" className="fill-ink" style={{ fontSize: 9, fontFamily: "monospace" }} fill="#6B635A">
        ELEV. · BAROQUE · 1748
      </text>
    </Frame>
  );
}

export function EnriquezBlueprint(props: IlluProps) {
  return (
    <Frame title={props.title ?? "Architectural elevation — Enriquez House"} {...props}>
      <g stroke="#C4622D" strokeWidth="1.5" fill="none">
        <path d="M50 165 H270" />
        <path d="M70 165 V95 H110 V75 H140 V95 H180 V75 H210 V95 H250 V165" />
        <path d="M110 75 A15 15 0 0 1 140 75" />
        <path d="M180 75 A15 15 0 0 1 210 75" />
        <path d="M140 95 H180 V125 H140 Z" />
        <path d="M85 120 h20 M220 120 h20 M85 140 h20 M220 140 h20" opacity="0.55" />
      </g>
      <text x="20" y="30" fill="#6B635A" style={{ fontSize: 9, fontFamily: "monospace" }}>
        ELEV. · BEAUX-ARTS · 1931 · LUNA DE SAN PEDRO
      </text>
    </Frame>
  );
}

export function GalaRodriguezBlueprint(props: IlluProps) {
  return (
    <Frame title={props.title ?? "Architectural elevation — Gala-Rodriguez House"} {...props}>
      <g stroke="#5C4033" strokeWidth="1.5" fill="none">
        <path d="M55 165 H265" />
        <rect x="70" y="85" width="180" height="80" />
        <path d="M70 85 L160 50 L250 85" />
        <path d="M95 165 V115 H135 V165" />
        <path d="M145 125 H195 V155 H145 Z" />
        <path d="M210 115 h25 M210 130 h25 M85 100 h30 M205 100 h30" opacity="0.55" />
        <circle cx="160" cy="70" r="6" />
      </g>
      <text x="20" y="30" fill="#6B635A" style={{ fontSize: 9, fontFamily: "monospace" }}>
        ELEV. · ART DECO · 1935 · NAKPIL
      </text>
    </Frame>
  );
}

export function MunicipalHallBlueprint(props: IlluProps) {
  return (
    <Frame title={props.title ?? "Architectural elevation — Old Municipal Hall"} {...props}>
      <g stroke="#1E4D3A" strokeWidth="1.5" fill="none">
        <path d="M60 160 H260" />
        <path d="M80 160 V100 H240 V160" />
        <path d="M80 100 H240 L210 70 H110 Z" />
        <path d="M145 160 V120 H175 V160" />
        <path d="M95 115 h25 M130 115 h25 M185 115 h25 M220 115 h20" opacity="0.55" />
        <path d="M155 85 h10 v10 h-10 Z" />
      </g>
      <text x="20" y="30" fill="#6B635A" style={{ fontSize: 9, fontFamily: "monospace" }}>
        ELEV. · ART DECO · C.1931 · ARELLANO
      </text>
    </Frame>
  );
}

export function VillaSariayaBlueprint(props: IlluProps) {
  return (
    <Frame title={props.title ?? "Architectural elevation — Villa Sariaya"} {...props}>
      <g stroke="#9A4A1F" strokeWidth="1.5" fill="none">
        <path d="M45 165 H275" />
        <path d="M55 165 V105 H100 V90 H150 V105 H200 V90 H245 V165" />
        <path d="M100 90 H150 V105" />
        <path d="M200 90 H245" />
        <path d="M120 165 V125 H180 V165" />
        <path d="M70 125 h20 M210 125 h20 M70 145 h20 M210 145 h20" opacity="0.55" />
      </g>
      <text x="20" y="30" fill="#6B635A" style={{ fontSize: 9, fontFamily: "monospace" }}>
        ELEV. · BAHAY NA BATO · 1920s
      </text>
    </Frame>
  );
}

export function PlazaBlueprint(props: IlluProps) {
  return (
    <Frame title={props.title ?? "Plan diagram — Town Plaza"} {...props}>
      <g stroke="#2F6B52" strokeWidth="1.4" fill="none">
        <rect x="70" y="45" width="180" height="120" />
        <circle cx="160" cy="105" r="28" />
        <path d="M160 77 V133 M132 105 H188" opacity="0.5" />
        <path d="M90 55 H230 M90 155 H230 M80 65 V145 M240 65 V145" opacity="0.35" />
        <rect x="145" y="95" width="30" height="20" />
      </g>
      <text x="20" y="30" fill="#6B635A" style={{ fontSize: 9, fontFamily: "monospace" }}>
        PLAN · RIZAL / GLORIETTA · 1924
      </text>
    </Frame>
  );
}

const map = {
  church: ChurchBlueprint,
  plaza: PlazaBlueprint,
  enriquez: EnriquezBlueprint,
  "municipal-hall": MunicipalHallBlueprint,
  "gala-rodriguez": GalaRodriguezBlueprint,
  "villa-sariaya": VillaSariayaBlueprint,
} as const;

export type IllustrationId = keyof typeof map;

export function HeritageIllustration({
  id,
  className,
}: {
  id: IllustrationId;
  className?: string;
}) {
  const Comp = map[id];
  return <Comp className={className ?? "h-auto w-full"} />;
}
