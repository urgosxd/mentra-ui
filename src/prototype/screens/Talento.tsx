// `05 · Talento` as a plain React component: no Storybook import, no router, no
// data fetching. It composes the shared chrome with the generated components of
// the library; the pieces the library does not ship (KPI card of this module,
// suggestion and active-filter pills, candidate card, affinity bar and the
// language meters of the profile) are private to this file.
import type { ReactNode } from "react";
import { Icon as IconifyIcon } from "@iconify/react";
import { Avatar } from "../../stories/generated/Avatar";
import { Badge } from "../../stories/generated/Badge";
import { Button } from "../../stories/generated/Button";
import { DetailPanelHeader } from "../../stories/generated/DetailPanelHeader";
import { PageHeader } from "../../stories/generated/PageHeader";
import { DashboardLayout } from "../DashboardLayout";

/** Chrome of the shared layout, forwarded verbatim to `DashboardLayout`. */
export type TalentoChrome = {
  title: string;
  rangeLabel: string;
  userName: string;
  initials: string;
  activeNavItem: string;
};

/** Tone of the muted line under a KPI figure. */
export type KpiDetailTone = "secondary" | "success" | "danger";

/** One card of `Fila KPI`: title, figure and the semibold line under it. */
export type TalentKpi = {
  title: string;
  value: string;
  detail: string;
  detailTone: KpiDetailTone;
};

/** One `Etiqueta` / `Valor` pair of the export. */
export type TalentFact = {
  label: string;
  value: string;
};

/** Tone of an affinity reason: met requirement or one to confirm. */
export type AffinityReasonTone = "success" | "warning";

export type AffinityReason = {
  label: string;
  tone: AffinityReasonTone;
};

/** One candidate card of `Grid candidatos`. */
export type TalentCandidate = {
  /** Avatar initials, e.g. `RH`. */
  initials: string;
  name: string;
  /** Second line of the identity block: `Puesto · Área`. */
  role: string;
  /** Preformatted affinity, e.g. `92 %`. */
  match: string;
  /** `Positivo` paints the success badge, `Advertencia` the warning one. */
  matchTone: "Positivo" | "Advertencia";
  /** The three `Dato` columns, in export order. */
  facts: TalentFact[];
  /** Language chips, e.g. `QU Nativo`. */
  languages: string[];
};

/** `Panel · Búsqueda de perfil`. */
export type TalentSearchPanel = {
  title: string;
  label: string;
  placeholder: string;
  action: string;
  hint: string;
  suggestions: string[];
  /** Brand chip that carries the submitted search. */
  activeSearch: string;
  /** Pills that refine the search. */
  activeFilters: string[];
};

/** `Panel · Candidatos`. */
export type TalentListPanel = {
  title: string;
  countLabel: string;
  orderLabel: string;
  rows: TalentCandidate[];
  footer: {
    rangeLabel: string;
    /** Glyph of each pager cell, in export order: `‹ 1 2 3 ›`. */
    pages: string[];
  };
};

/** `Panel · Perfil del candidato`. */
export type TalentProfilePanel = {
  eyebrow: string;
  initials: string;
  name: string;
  role: string;
  meta: string;
  affinity: {
    badge: string;
    caption: string;
    /** Filled share of the affinity bar, 0-100. */
    percent: number;
    reasons: AffinityReason[];
  };
  keyData: {
    title: string;
    fields: TalentFact[];
  };
  languages: {
    title: string;
    rows: { name: string; level: string; percent: number }[];
  };
  experience: {
    title: string;
    rows: { role: string; period: string }[];
  };
  references: {
    title: string;
    rows: { name: string; meta: string }[];
  };
  note: {
    title: string;
    body: string;
  };
  actions: {
    secondary: string;
    primary: string;
  };
};

export type TalentoData = {
  chrome: TalentoChrome;
  header: {
    breadcrumb: string;
    title: string;
    subtitle: string;
    actions: { secondary: string; primary: string };
  };
  kpis: TalentKpi[];
  search: TalentSearchPanel;
  list: TalentListPanel;
  profile: TalentProfilePanel;
};

/**
 * Data of frame 398114963:154, transcribed string by string. The fixture lives
 * here rather than in `prototype/fixtures/` because this work unit owns only
 * `prototype/screens/` and `stories/pages/`.
 */
export const talento: TalentoData = {
  chrome: {
    title: "Talento · Banco de candidatos",
    rangeLabel: "1 – 31 Mar 2025",
    userName: "Gerencia",
    initials: "LC",
    activeNavItem: "Talento",
  },
  header: {
    breadcrumb: "RRHH / Talento",
    title: "Talento",
    subtitle:
      "Banco de candidatos para restaurantes: busca el perfil que necesitas y compara su afinidad con el puesto.",
    actions: { secondary: "Filtros", primary: "＋ Nuevo registro" },
  },
  kpis: [
    {
      title: "Candidatos en el banco",
      value: "16",
      detail: "6 perfiles nuevos este mes",
      detailTone: "secondary",
    },
    {
      title: "Con afinidad ≥ 80 %",
      value: "6",
      detail: "Para los puestos abiertos",
      detailTone: "success",
    },
    {
      title: "Postulaciones esta semana",
      value: "7",
      detail: "Cocina y salón",
      detailTone: "secondary",
    },
    {
      title: "Tiempo medio de cobertura",
      value: "12 días",
      detail: "+3 días vs. mes anterior",
      detailTone: "danger",
    },
  ],
  search: {
    title: "Búsqueda de perfil",
    label: "Describe el perfil que buscas",
    placeholder: "Moza con inglés avanzado y 2 años de experiencia, medio tiempo",
    action: "Buscar perfil",
    hint: "Prueba:",
    suggestions: [
      "Cocinero con 5 años",
      "Bartender bilingüe",
      "Moza con inglés",
      "Administrador con costos",
    ],
    activeSearch: "“Moza con inglés avanzado, medio tiempo”",
    activeFilters: ["Área: Salón", "Idioma: Inglés (intermedio +)", "Edad 18 – 35"],
  },
  list: {
    title: "Candidatos",
    countLabel: "6 perfiles ordenados por afinidad",
    orderLabel: "Afinidad con tu búsqueda",
    rows: [
      {
        initials: "RH",
        name: "Rosa Huamán Quispe",
        role: "Cocinera · Cocina",
        match: "92 %",
        matchTone: "Positivo",
        facts: [
          { label: "EXPERIENCIA", value: "6 años" },
          { label: "DISTRITO", value: "Wanchaq" },
          { label: "PRETENSIÓN", value: "S/ 2 200" },
        ],
        languages: ["QU Nativo", "EN Básico"],
      },
      {
        initials: "LC",
        name: "Luis Alberto Condori",
        role: "Chef de partida · Cocina",
        match: "84 %",
        matchTone: "Positivo",
        facts: [
          { label: "EXPERIENCIA", value: "9 años" },
          { label: "DISTRITO", value: "Santiago" },
          { label: "PRETENSIÓN", value: "S/ 3 200" },
        ],
        languages: ["EN Intermedio"],
      },
      {
        initials: "CR",
        name: "Camila Rojas Vargas",
        role: "Moza · Salón",
        match: "81 %",
        matchTone: "Positivo",
        facts: [
          { label: "EXPERIENCIA", value: "3 años" },
          { label: "DISTRITO", value: "Cusco" },
          { label: "PRETENSIÓN", value: "S/ 1 400" },
        ],
        languages: ["EN Avanzado", "FR Básico"],
      },
      {
        initials: "JM",
        name: "Jhonatan Mamani Ccahua",
        role: "Bartender · Barra",
        match: "76 %",
        matchTone: "Advertencia",
        facts: [
          { label: "EXPERIENCIA", value: "5 años" },
          { label: "DISTRITO", value: "San Sebastián" },
          { label: "PRETENSIÓN", value: "S/ 2 000" },
        ],
        languages: ["EN Intermedio"],
      },
      {
        initials: "AS",
        name: "Andrea Salas Pinto",
        role: "Jefa de salón · Salón",
        match: "74 %",
        matchTone: "Advertencia",
        facts: [
          { label: "EXPERIENCIA", value: "8 años" },
          { label: "DISTRITO", value: "Wanchaq" },
          { label: "PRETENSIÓN", value: "S/ 3 000" },
        ],
        languages: ["EN Avanzado", "PT Intermedio"],
      },
      {
        initials: "KH",
        name: "Kevin Huallpa Ttito",
        role: "Ayudante de cocina · Cocina",
        match: "68 %",
        matchTone: "Advertencia",
        facts: [
          { label: "EXPERIENCIA", value: "1 año" },
          { label: "DISTRITO", value: "Santiago" },
          { label: "PRETENSIÓN", value: "S/ 1 130" },
        ],
        languages: ["QU Intermedio"],
      },
    ],
    footer: {
      rangeLabel: "Mostrando 1 – 6 de 16 perfiles",
      pages: ["‹", "1", "2", "3", "›"],
    },
  },
  profile: {
    eyebrow: "Perfil del candidato",
    initials: "RH",
    name: "Rosa Huamán Quispe",
    role: "Cocinera · Cocina",
    meta: "27 años · Wanchaq · Postuló el 03/03/2025",
    affinity: {
      badge: "92 % de afinidad",
      caption: "Muy por encima del promedio",
      percent: 92,
      reasons: [
        { label: "✓ Cocina", tone: "success" },
        { label: "✓ 6 años de exp.", tone: "success" },
        { label: "≈ Inglés básico", tone: "warning" },
      ],
    },
    keyData: {
      title: "Datos clave",
      fields: [
        { label: "EXPERIENCIA", value: "6 años" },
        { label: "DISPONIBILIDAD", value: "Tiempo completo" },
        { label: "PRETENSIÓN", value: "S/ 2 200" },
        { label: "CARNÉ DE SANIDAD", value: "Vigente" },
        { label: "TELÉFONO", value: "+51 984 556 312" },
        { label: "CORREO", value: "rosa.human@ejemplo.com" },
      ],
    },
    languages: {
      title: "Idiomas",
      // The export draws a full 274px bar for Quechua and 69px for Inglés.
      rows: [
        { name: "Quechua", level: "Nativo", percent: 100 },
        { name: "Inglés", level: "Básico", percent: 25 },
      ],
    },
    experience: {
      title: "Experiencia",
      rows: [
        {
          role: "Cocinera de línea — Restaurante Inka Fusión",
          period: "2021 – 2025 · Estación caliente para 180 cubiertos diarios",
        },
        {
          role: "Ayudante de cocina — Picantería Doña María",
          period: "2019 – 2021 · Fondos, guisos y entradas",
        },
      ],
    },
    references: {
      title: "Referencias",
      rows: [
        { name: "Lucía Paredes — Jefa de cocina, Inka Fusión", meta: "Contactada el 12/02 · +51 987 654 321" },
        { name: "Marco Quispe — Chef ejecutivo, Delfines", meta: "Contactada el 18/02 · +51 912 345 678" },
      ],
    },
    note: {
      title: "Nota de selección",
      body:
        "Cumple los 2 años de experiencia y el inglés intermedio. Falta confirmar disponibilidad para turnos rotativos antes de la entrevista final.",
    },
    actions: { secondary: "Ver CV", primary: "Contactar" },
  },
};

export type TalentoProps = {
  /** Screen data; defaults to the design fixture. */
  data?: TalentoData;
  /** Sidebar handler forwarded from an outer shell; absent when the screen is rendered alone. */
  onNavSelect?: (item: string) => void;
};

const DETAIL_TONE: Record<KpiDetailTone, string> = {
  secondary: "text-(--color-text-secondary)",
  success: "text-(--color-text-success)",
  danger: "text-(--color-text-danger)",
};

const REASON_TONE: Record<AffinityReasonTone, string> = {
  success: "text-(--color-text-success)",
  warning: "text-(--color-text-warning)",
};

/**
 * Panel surface of this screen: bordered card, 16px padding, 12px rhythm. The
 * export leaves the line box of its 12px copy at the font's natural 15px, so the
 * panel sets it once instead of repeating a leading on every span.
 */
function PanelShell({ label, children, className }: { label: string; children: ReactNode; className?: string }) {
  return (
    <section
      data-panel={label}
      className={[
        "flex min-h-0 w-full flex-col gap-3 leading-[15px] rounded-(--radius-surface) border border-(--color-border-subtle) bg-(--color-bg-surface) p-4",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </section>
  );
}

/**
 * KPI card of this module. The export frames it at 279×138 with a hairline border,
 * 24px padding, a 32px figure and a semibold 12px line that carries the tone.
 */
function KpiCard({ card }: { card: TalentKpi }) {
  return (
    <div
      data-kpi-card={card.title}
      className="flex h-full w-full flex-col gap-2 overflow-hidden rounded-(--radius-surface) border border-(--color-border-subtle) bg-(--color-bg-surface) p-6"
    >
      <span className="w-full truncate font-[Inter] text-[12px] leading-[18px] text-(--color-text-secondary)">
        {card.title}
      </span>
      <span className="font-[Inter_Tight] text-[32px] font-semibold leading-[38px] tracking-[-0.8px] text-(--color-text-primary)">
        {card.value}
      </span>
      <span
        className={[
          "w-full truncate font-[Inter] text-[12px] font-semibold leading-[18px]",
          DETAIL_TONE[card.detailTone],
        ].join(" ")}
      >
        {card.detail}
      </span>
    </div>
  );
}

/**
 * 34px surface pill of the search panel: suggestion or active filter. `FilterChip`
 * is not reused because the export rounds this one to the pill radius (17px) inside
 * a 44px row and keeps the 8px gap of the frame.
 */
function PillFilter({ label, attribute }: { label: string; attribute: "data-suggestion" | "data-filter-pill" }) {
  return (
    <div className="flex h-11 shrink-0 items-center justify-center">
      <button
        type="button"
        {...{ [attribute]: "" }}
        className="flex h-[34px] cursor-pointer items-center gap-2 rounded-[17px] border border-(--color-border-subtle) bg-(--color-bg-surface) px-3 font-[Inter] text-[12px] leading-4 text-(--color-text-primary) hover:bg-(--color-bg-sunken) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-border-focus)"
      >
        <span className="whitespace-pre-wrap">{label}</span>
        <IconifyIcon
          icon="lucide:chevron-down"
          aria-hidden="true"
          className="h-[13px] w-[13px] shrink-0 text-(--color-text-secondary)"
        />
      </button>
    </div>
  );
}

function SearchPanel({ panel }: { panel: TalentSearchPanel }) {
  return (
    <PanelShell label={panel.title}>
      <div className="flex w-full flex-col gap-3">
        <label
          htmlFor="talento-perfil"
          className="font-[Inter] text-[12px] font-semibold text-(--color-text-primary)"
        >
          {panel.label}
        </label>

        <div className="flex h-11 w-full items-center gap-2 rounded-(--radius-control) border border-(--color-border-subtle) bg-(--color-bg-canvas) px-4">
          <IconifyIcon
            icon="lucide:search"
            aria-hidden="true"
            className="h-[15px] w-[15px] shrink-0 text-(--color-icon-muted)"
          />
          <input
            id="talento-perfil"
            type="search"
            placeholder={panel.placeholder}
            className="min-w-0 flex-1 bg-transparent font-[Inter] text-[12px] text-(--color-text-primary) outline-none placeholder:text-(--color-text-muted)"
          />
          <Button style="Primary" label={panel.action} />
        </div>

        <div className="flex w-full flex-wrap items-center gap-1.5">
          <span className="font-[Inter] text-[12px] text-(--color-text-muted)">{panel.hint}</span>
          {panel.suggestions.map((suggestion) => (
            <PillFilter key={suggestion} label={suggestion} attribute="data-suggestion" />
          ))}
        </div>

        <div className="flex w-full flex-wrap items-center gap-1.5">
          <div
            data-active-search=""
            className="flex h-6 shrink-0 items-center gap-1.5 rounded-(--radius-pill) bg-(--color-bg-brand) px-2"
          >
            <span className="font-[Inter] text-[12px] font-semibold text-(--color-text-on-brand)">
              {panel.activeSearch}
            </span>
            <IconifyIcon
              icon="lucide:x"
              aria-hidden="true"
              className="h-[11px] w-[11px] shrink-0 text-(--color-text-on-brand)"
            />
          </div>
          {panel.activeFilters.map((filter) => (
            <PillFilter key={filter} label={filter} attribute="data-filter-pill" />
          ))}
        </div>
      </div>
    </PanelShell>
  );
}

/** Candidate card of the 323px grid: identity, affinity badge, facts and languages. */
function CandidateCard({ candidate }: { candidate: TalentCandidate }) {
  return (
    <article
      data-candidate={candidate.name}
      className="flex w-full flex-col gap-2 rounded-(--radius-card) border border-(--color-border-subtle) bg-(--color-bg-surface) p-3"
    >
      <div className="flex w-full items-center gap-2">
        <Avatar initials={candidate.initials} className="[&_span]:text-[12px]" />
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="truncate font-[Inter] text-[12.5px] font-semibold leading-[16px] text-(--color-text-primary)">
            {candidate.name}
          </span>
          <span className="truncate font-[Inter] text-[12px] text-(--color-text-secondary)">
            {candidate.role}
          </span>
        </div>
        <Badge tone={candidate.matchTone} label={candidate.match} />
      </div>

      <div className="flex w-full gap-2">
        {candidate.facts.map((fact) => (
          <div key={fact.label} className="flex min-w-0 flex-1 flex-col gap-px">
            <span className="font-[Inter] text-[12px] text-(--color-text-muted)">{fact.label}</span>
            <span className="truncate font-[Inter] text-[12px] font-semibold text-(--color-text-primary)">
              {fact.value}
            </span>
          </div>
        ))}
      </div>

      <div className="flex w-full flex-wrap items-center gap-1.5">
        {candidate.languages.map((language) => (
          <span
            key={language}
            className="flex h-5 items-center rounded-(--radius-chip) bg-(--color-bg-sunken) px-2 font-[Inter] text-[12px] font-semibold text-(--color-text-secondary)"
          >
            {language}
          </span>
        ))}
      </div>
    </article>
  );
}

function CandidatePanel({ panel }: { panel: TalentListPanel }) {
  return (
    <PanelShell label={panel.title} className="flex-1">
      <div className="flex min-h-0 w-full flex-1 flex-col gap-3">
        <div className="flex w-full items-center gap-2">
          <span className="min-w-0 flex-1 truncate font-[Inter] text-[13px] font-semibold leading-[18px] text-(--color-text-primary)">
            {panel.countLabel}
          </span>
          <span className="shrink-0 font-[Inter] text-[12px] text-(--color-text-secondary)">
            {panel.orderLabel}
          </span>
        </div>

        {/* Two cards per row: the export frames them at 323px inside a 658px body,
            and the 1px hairline of this panel is drawn inside the same 690px box. */}
        <div className="grid w-full grid-cols-2 gap-3">
          {panel.rows.map((candidate) => (
            <CandidateCard key={candidate.name} candidate={candidate} />
          ))}
        </div>

        <div className="flex-1" />

        <div className="flex w-full items-center gap-1.5">
          <span className="min-w-0 flex-1 truncate font-[Inter] text-[12px] text-(--color-text-secondary)">
            {panel.footer.rangeLabel}
          </span>
          {panel.footer.pages.map((page, index) => (
            <Button
              key={`${page}-${index}`}
              style="Tertiary"
              label={page}
              data-page=""
              aria-label={
                index === 0
                  ? "Página anterior"
                  : index === panel.footer.pages.length - 1
                    ? "Página siguiente"
                    : `Página ${page}`
              }
            />
          ))}
        </div>
      </div>
    </PanelShell>
  );
}

/** Language meter of the profile: name, proportional brand bar and level. */
function LanguageMeter({ name, level, percent }: { name: string; level: string; percent: number }) {
  return (
    <div data-language={name} className="flex w-full items-center gap-2">
      <span className="w-[76px] shrink-0 font-[Inter] text-[12px] text-(--color-text-secondary)">{name}</span>
      <div className="h-[5px] min-w-0 flex-1 overflow-hidden rounded-(--radius-pill) bg-(--color-chart-track)">
        <div
          data-language-fill=""
          style={{ width: `${percent}%` }}
          className="h-full rounded-(--radius-pill) bg-(--color-action-primary)"
        />
      </div>
      <span className="w-[52px] shrink-0 text-right font-[Inter] text-[12px] text-(--color-text-muted)">
        {level}
      </span>
    </div>
  );
}

function ProfilePanel({ panel }: { panel: TalentProfilePanel }) {
  return (
    <PanelShell label={panel.eyebrow} className="h-full">
      <div className="flex min-h-0 w-full flex-1 flex-col gap-3">
        {/* The generated header draws the eyebrow at 10px; the export uses 12px. */}
        <DetailPanelHeader eyebrow={panel.eyebrow} className="[&_[data-eyebrow]]:text-[12px]" />

        <div className="flex w-full items-center gap-3">
          <Avatar initials={panel.initials} className="h-14 w-14 [&_span]:text-[13px]" />
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <span className="truncate font-[Inter] text-[15px] font-semibold leading-[18px] text-(--color-text-primary)">
              {panel.name}
            </span>
            <span className="truncate font-[Inter] text-[12px] text-(--color-text-secondary)">{panel.role}</span>
            <span className="truncate font-[Inter] text-[12px] text-(--color-text-muted)">{panel.meta}</span>
          </div>
        </div>

        <div className="flex w-full flex-col gap-1.5 rounded-(--radius-card) bg-(--color-feedback-success-bg) p-3">
          <div className="flex w-full items-center gap-2">
            <Badge label={panel.affinity.badge} />
            <span className="min-w-0 flex-1 truncate font-[Inter] text-[12px] text-(--color-text-success)">
              {panel.affinity.caption}
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-(--radius-pill) bg-(--color-chart-track)">
            <div
              data-affinity-fill=""
              style={{ width: `${panel.affinity.percent}%` }}
              className="h-full rounded-(--radius-pill) bg-(--color-text-success)"
            />
          </div>
          <div className="flex w-full flex-wrap items-center gap-2">
            {panel.affinity.reasons.map((reason) => (
              <span
                key={reason.label}
                className={["font-[Inter] text-[12px] font-semibold", REASON_TONE[reason.tone]].join(" ")}
              >
                {reason.label}
              </span>
            ))}
          </div>
        </div>

        <div className="flex w-full flex-col gap-2">
          <h3 className="font-[Inter] text-[12px] font-semibold text-(--color-text-primary)">
            {panel.keyData.title}
          </h3>
          <div className="grid w-full grid-cols-2 gap-2">
            {panel.keyData.fields.map((field) => (
              <div key={field.label} className="flex min-w-0 flex-col gap-px">
                <span className="font-[Inter] text-[12px] text-(--color-text-muted)">{field.label}</span>
                <span className="truncate font-[Inter] text-[12px] font-semibold text-(--color-text-primary)">
                  {field.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="h-px w-full shrink-0 bg-(--color-border-divider)" />

        <div className="flex w-full flex-col gap-1.5">
          <h3 className="font-[Inter] text-[12px] font-semibold text-(--color-text-primary)">
            {panel.languages.title}
          </h3>
          {panel.languages.rows.map((row) => (
            <LanguageMeter key={row.name} name={row.name} level={row.level} percent={row.percent} />
          ))}
        </div>

        <div className="h-px w-full shrink-0 bg-(--color-border-divider)" />

        <div className="flex w-full flex-col gap-1.5">
          <h3 className="font-[Inter] text-[12px] font-semibold text-(--color-text-primary)">
            {panel.experience.title}
          </h3>
          {panel.experience.rows.map((row) => (
            <div key={row.role} className="flex w-full flex-col gap-px">
              <span className="font-[Inter] text-[12px] font-semibold text-(--color-text-primary)">{row.role}</span>
              <span className="font-[Inter] text-[12px] text-(--color-text-muted)">{row.period}</span>
            </div>
          ))}
        </div>

        <div className="flex w-full flex-col gap-1.5">
          <h3 className="font-[Inter] text-[12px] text-(--color-text-primary)">{panel.references.title}</h3>
          {panel.references.rows.map((row) => (
            <div key={row.name} className="flex w-full flex-col gap-0.5">
              <span className="font-[Inter] text-[12px] text-(--color-text-primary)">{row.name}</span>
              <span className="font-[Inter] text-[12px] text-(--color-text-muted)">{row.meta}</span>
            </div>
          ))}
        </div>

        <div className="flex w-full flex-col gap-1 rounded-[12px] bg-(--color-bg-sunken) p-3">
          <span className="font-[Inter] text-[12px] text-(--color-text-primary)">{panel.note.title}</span>
          <p className="w-full font-[Inter] text-[12px] leading-4 text-(--color-text-secondary)">{panel.note.body}</p>
        </div>

        <div className="flex-1" />

        <div className="flex w-full gap-2">
          <Button style="Secondary" label={panel.actions.secondary} className="flex-1!" />
          <Button style="Primary" label={panel.actions.primary} className="flex-1!" />
        </div>
      </div>
    </PanelShell>
  );
}

/** Talento screen of the RRHH module: search panel, candidate grid and profile. */
export function Talento({ data = talento, onNavSelect }: TalentoProps) {
  return (
    <DashboardLayout
      title={data.chrome.title}
      rangeLabel={data.chrome.rangeLabel}
      userName={data.chrome.userName}
      initials={data.chrome.initials}
      activeNavItem={data.chrome.activeNavItem}
      onNavSelect={onNavSelect}
    >
      {/* `w-full!` drops the 1240px card width of the generated header; the breadcrumb
          line box is pinned to the export's 13px so the block closes at 63px. */}
      <PageHeader
        breadcrumb={data.header.breadcrumb}
        title={data.header.title}
        subtitle={data.header.subtitle}
        className="w-full! [&_span]:leading-[13px]"
        actions={
          <>
            <Button style="Secondary" label={data.header.actions.secondary} />
            <Button style="Primary" label={data.header.actions.primary} />
          </>
        }
      />

      <div data-kpi-row="" className="grid h-[138px] w-full grid-cols-4 gap-3">
        {data.kpis.map((card) => (
          <KpiCard key={card.title} card={card} />
        ))}
      </div>

      {/* 690px column plus the 450px profile panel, as the export frames them. */}
      <div data-talento-body="" className="grid min-h-0 w-full flex-1 grid-cols-[690px_450px] gap-3">
        <div className="flex h-full min-h-0 w-full flex-col gap-3">
          <SearchPanel panel={data.search} />
          <CandidatePanel panel={data.list} />
        </div>

        <ProfilePanel panel={data.profile} />
      </div>
    </DashboardLayout>
  );
}
