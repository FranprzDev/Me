import type { Localized } from "./cv";

/**
 * Contribuciones open source reales, tomadas de GitHub (cuenta FranprzDev):
 * pull requests MERGEADOS en repos de otras personas. Cada fila abre el PR
 * original. Nada acá se escribe a mano: el título y el link son los del PR.
 */

export interface OpenSourcePr {
  number: number;
  title: string;
  /** ISO timestamp en que GitHub registró el merge. */
  merged: string;
  url: string;
}

export interface OpenSourceProject {
  /** owner/name del repo donde viven los PRs. */
  repo: string;
  name: string;
  url: string;
  language: string;
  /** Estrellas del repo cuando se armó esta lista. */
  stars: number;
  /** Año del último PR mergeado del proyecto. */
  latest: string;
  summary: Localized<string>;
  prs: OpenSourcePr[];
}

export interface SharedRepo {
  repo: string;
  name: string;
  summary: Localized<string>;
  prs: number;
  url: string;
  /** Búsqueda de GitHub con todos los PRs mergeados de Francisco en ese repo. */
  allPrsUrl: string;
  /** Unos pocos PRs elegidos para mostrar de qué se trata el trabajo. */
  highlights: OpenSourcePr[];
}

export const OPEN_SOURCE_PROJECTS: OpenSourceProject[] = [
  {
    repo: "statelyai/xstate",
    name: "XState",
    url: "https://github.com/statelyai/xstate",
    language: "TypeScript",
    stars: 30669,
    latest: "2026",
    summary: {
      es: "Máquinas de estado, statecharts y actores para JavaScript y TypeScript.",
      en: "State machines, statecharts and actors for JavaScript and TypeScript.",
    },
    prs: [
      {
        number: 5885,
        title: "fix(fsm): ignore inherited state definitions",
        merged: "2026-11-10T04:22:19Z",
        url: "https://github.com/statelyai/xstate/pull/5885",
      },
      {
        number: 5884,
        title: "fix(fsm): preserve context patch own keys and exact values",
        merged: "2026-11-10T14:52:06Z",
        url: "https://github.com/statelyai/xstate/pull/5884",
      },
      {
        number: 5936,
        title: "fix: require digits in seconds duration strings",
        merged: "2026-11-20T20:08:12Z",
        url: "https://github.com/statelyai/xstate/pull/5936",
      },
      {
        number: 5934,
        title: "fix: reject and dispose waitFor when predicates throw",
        merged: "2026-11-20T21:40:37Z",
        url: "https://github.com/statelyai/xstate/pull/5934",
      },
      {
        number: 5932,
        title: "fix(core): release initial snapshots from lazy identity providers",
        merged: "2026-11-21T01:24:47Z",
        url: "https://github.com/statelyai/xstate/pull/5932",
      },
      {
        number: 5933,
        title: "fix(core): preserve active root lifecycle on descendant targets",
        merged: "2026-11-30T04:15:19Z",
        url: "https://github.com/statelyai/xstate/pull/5933",
      },
      {
        number: 5886,
        title: "fix(setup): type object-wrapped transition functions",
        merged: "2026-12-10T14:38:26Z",
        url: "https://github.com/statelyai/xstate/pull/5886",
      },
    ],
  },
  {
    repo: "Wox-launcher/Wox",
    name: "Wox",
    url: "https://github.com/Wox-launcher/Wox",
    language: "Go",
    stars: 27820,
    latest: "2026",
    summary: {
      es: "Lanzador de aplicaciones para Windows, macOS y Linux.",
      en: "App launcher for Windows, macOS and Linux.",
    },
    prs: [
      {
        number: 4855,
        title: "fix(svg): convert absolute length units to px",
        merged: "2026-12-18T05:44:36Z",
        url: "https://github.com/Wox-launcher/Wox/pull/4855",
      },
      {
        number: 4857,
        title: "fix(notes): keep escaped punctuation and leading block markers on round-trip",
        merged: "2026-12-18T06:39:45Z",
        url: "https://github.com/Wox-launcher/Wox/pull/4857",
      },
      {
        number: 4861,
        title: "fix(notes): read back the underline the writer emits",
        merged: "2026-12-18T09:37:35Z",
        url: "https://github.com/Wox-launcher/Wox/pull/4861",
      },
      {
        number: 4862,
        title: "fix(filesearch): build the column store snapshots on a portable root",
        merged: "2026-12-18T12:44:10Z",
        url: "https://github.com/Wox-launcher/Wox/pull/4862",
      },
      {
        number: 4863,
        title: "fix(notes): keep a link with parentheses a link",
        merged: "2026-12-19T02:52:08Z",
        url: "https://github.com/Wox-launcher/Wox/pull/4863",
      },
    ],
  },
  {
    repo: "CapSoftware/Cap",
    name: "Cap",
    url: "https://github.com/CapSoftware/Cap",
    language: "Rust",
    stars: 26783,
    latest: "2026",
    summary: {
      es: "Alternativa open source a Loom: grabación de pantalla y video compartible.",
      en: "Open source Loom alternative: screen recording and shareable video.",
    },
    prs: [
      {
        number: 2555,
        title: "improve(desktop-gpui): 23-34x faster pixelate masks in the screenshot editor",
        merged: "2026-10-21T04:36:16Z",
        url: "https://github.com/CapSoftware/Cap/pull/2555",
      },
    ],
  },
  {
    repo: "google/nsjail",
    name: "nsjail",
    url: "https://github.com/google/nsjail",
    language: "C++",
    stars: 4240,
    latest: "2026",
    summary: {
      es: "Aislamiento de procesos de Google con namespaces, cgroups y seccomp.",
      en: "Google's process isolation tool built on namespaces, cgroups and seccomp.",
    },
    prs: [
      {
        number: 388,
        title: "fix(util): close received descriptors on invalid messages",
        merged: "2026-12-04T20:16:38Z",
        url: "https://github.com/google/nsjail/pull/388",
      },
    ],
  },
  {
    repo: "json-c/json-c",
    name: "json-c",
    url: "https://github.com/json-c/json-c",
    language: "C",
    stars: 3305,
    latest: "2026",
    summary: {
      es: "Parser y generador JSON en C.",
      en: "JSON parser and generator in C.",
    },
    prs: [
      {
        number: 1004,
        title: "Close library-owned file descriptors on exec",
        merged: "2026-12-12T22:55:32Z",
        url: "https://github.com/json-c/json-c/pull/1004",
      },
    ],
  },
  {
    repo: "c-ares/c-ares",
    name: "c-ares",
    url: "https://github.com/c-ares/c-ares",
    language: "C",
    stars: 2226,
    latest: "2026",
    summary: {
      es: "La librería C de DNS asíncrono que usan curl y Node.",
      en: "The asynchronous DNS C library used by curl and Node.",
    },
    prs: [
      {
        number: 1413,
        title: "ares_socket: create sockets atomically close-on-exec",
        merged: "2026-11-29T23:29:43Z",
        url: "https://github.com/c-ares/c-ares/pull/1413",
      },
    ],
  },
  {
    repo: "disgoorg/disgo",
    name: "disgo",
    url: "https://github.com/disgoorg/disgo",
    language: "Go",
    stars: 649,
    latest: "2026",
    summary: {
      es: "Wrapper modular de la API de Discord para Go.",
      en: "Modular Discord API wrapper for Go.",
    },
    prs: [
      {
        number: 692,
        title: "fix(rest): stop dropping rate limit buckets before their reset is known",
        merged: "2026-12-18T02:35:35Z",
        url: "https://github.com/disgoorg/disgo/pull/692",
      },
    ],
  },
  {
    repo: "agentrail-co/software-factory",
    name: "AgentRail Software Factory",
    url: "https://github.com/agentrail-co/software-factory",
    language: "TypeScript",
    stars: 107,
    latest: "2026",
    summary: {
      es: "Fábrica de software local-first para agentes de IA: runs en sandbox, gates determinísticos y aprobación humana por commit.",
      en: "Local-first software factory for AI coding agents: sandboxed runs, deterministic gates and human approval per commit.",
    },
    prs: [
      {
        number: 218,
        title: "fix(hosted): fence hosted sink calls with the generation resolved now",
        merged: "2026-12-16T22:28:41Z",
        url: "https://github.com/agentrail-co/software-factory/pull/218",
      },
      {
        number: 217,
        title: "fix(hosted): keep the device code out of the approval URL",
        merged: "2026-12-17T01:09:35Z",
        url: "https://github.com/agentrail-co/software-factory/pull/217",
      },
      {
        number: 223,
        title: "fix(install): verify the release provenance before installing",
        merged: "2026-12-17T22:11:47Z",
        url: "https://github.com/agentrail-co/software-factory/pull/223",
      },
      {
        number: 241,
        title: "fix(hosted): find the pending device login by its user-code hash",
        merged: "2026-12-17T22:12:13Z",
        url: "https://github.com/agentrail-co/software-factory/pull/241",
      },
      {
        number: 280,
        title: "fix(workflow): keep an effect that already succeeded when its request repeats",
        merged: "2026-12-18T03:55:16Z",
        url: "https://github.com/agentrail-co/software-factory/pull/280",
      },
      {
        number: 275,
        title: "fix(workflow): keep a question that was already answered closed",
        merged: "2026-12-18T03:55:35Z",
        url: "https://github.com/agentrail-co/software-factory/pull/275",
      },
      {
        number: 277,
        title: "fix(workflow): keep a preview its worker reported failed closed",
        merged: "2026-12-18T03:56:06Z",
        url: "https://github.com/agentrail-co/software-factory/pull/277",
      },
      {
        number: 232,
        title: "fix(workflow): keep a merge that succeeded when a stale failure arrives late",
        merged: "2026-12-18T03:56:18Z",
        url: "https://github.com/agentrail-co/software-factory/pull/232",
      },
      {
        number: 286,
        title: "fix(workflow): keep the plan a stage recorded once",
        merged: "2026-12-18T08:44:03Z",
        url: "https://github.com/agentrail-co/software-factory/pull/286",
      },
      {
        number: 240,
        title: "fix(workflow): keep a canceled timer closed when its set is delivered twice",
        merged: "2026-12-18T23:24:29Z",
        url: "https://github.com/agentrail-co/software-factory/pull/240",
      },
      {
        number: 274,
        title: "fix(workflow): only expire an approval that is still waiting",
        merged: "2026-12-18T23:25:12Z",
        url: "https://github.com/agentrail-co/software-factory/pull/274",
      },
      {
        number: 279,
        title: "fix(workflow): keep the approval the first request opened",
        merged: "2026-12-18T23:25:57Z",
        url: "https://github.com/agentrail-co/software-factory/pull/279",
      },
      {
        number: 243,
        title: "fix(workflow): keep a merge that succeeded when its start arrives late",
        merged: "2026-12-18T23:26:26Z",
        url: "https://github.com/agentrail-co/software-factory/pull/243",
      },
    ],
  },
  {
    repo: "nialvape/utn-mcp",
    name: "utn-mcp",
    url: "https://github.com/nialvape/utn-mcp",
    language: "TypeScript",
    stars: 14,
    latest: "2026",
    summary: {
      es: "Servidor MCP no oficial de la UTN: el aula virtual y la autogestión, para agentes.",
      en: "Unofficial UTN MCP server: the virtual campus and student portal, for agents.",
    },
    prs: [
      {
        number: 2,
        title: "feat: soporte para múltiples regionales de la UTN (FRT, etc.)",
        merged: "2026-10-18T07:41:10Z",
        url: "https://github.com/nialvape/utn-mcp/pull/2",
      },
      {
        number: 23,
        title: "feat: compilado de estudio de una materia (aula_study_pack)",
        merged: "2026-10-26T17:19:01Z",
        url: "https://github.com/nialvape/utn-mcp/pull/23",
      },
      {
        number: 25,
        title: "feat: conectores de autogestión con adaptador Sysacad ASP (FRT)",
        merged: "2026-11-02T21:47:46Z",
        url: "https://github.com/nialvape/utn-mcp/pull/25",
      },
      {
        number: 33,
        title: "feat: backoff exponencial con jitter para lecturas de autogestión (#29)",
        merged: "2026-11-08T00:33:46Z",
        url: "https://github.com/nialvape/utn-mcp/pull/33",
      },
      {
        number: 36,
        title: "feat: certificados y constancias descargables de la autogestión (#26)",
        merged: "2026-11-09T00:20:31Z",
        url: "https://github.com/nialvape/utn-mcp/pull/36",
      },
      {
        number: 38,
        title: "feat: certificados descargables también en modo HTTP (#37)",
        merged: "2026-11-13T03:39:19Z",
        url: "https://github.com/nialvape/utn-mcp/pull/38",
      },
      {
        number: 39,
        title: "fix: exponer las tools de certificados en modo HTTP",
        merged: "2026-11-13T05:39:36Z",
        url: "https://github.com/nialvape/utn-mcp/pull/39",
      },
    ],
  },
  {
    repo: "shakenfist/shakenfist",
    name: "Shaken Fist",
    url: "https://github.com/shakenfist/shakenfist",
    language: "Python",
    stars: 35,
    latest: "2026",
    summary: {
      es: "Orquestación de máquinas virtuales sobre hardware propio.",
      en: "Virtual machine orchestration on your own hardware.",
    },
    prs: [
      {
        number: 196,
        title: "pods: skip a mirror pod in the emptiness check, by its annotation",
        merged: "2026-12-17T00:04:13Z",
        url: "https://github.com/shakenfist/client-python-k3s/pull/196",
      },
      {
        number: 5321,
        title: "Say that networks are held to the namespace delete rule.",
        merged: "2026-12-17T10:07:55Z",
        url: "https://github.com/shakenfist/shakenfist/pull/5321",
      },
    ],
  },
  {
    repo: "Marshal-GG/seeitfail",
    name: "seeitfail",
    url: "https://github.com/Marshal-GG/seeitfail",
    language: "Python",
    stars: 1,
    latest: "2026",
    summary: {
      es: "Mutation testing: rompe el código a propósito y comprueba que el test correcto falla.",
      en: "Mutation testing: break the code on purpose and prove the right test fails.",
    },
    prs: [
      {
        number: 28,
        title: "fix(runners): read a pytest id whose path holds a space",
        merged: "2026-12-17T00:57:48Z",
        url: "https://github.com/Marshal-GG/seeitfail/pull/28",
      },
    ],
  },
];

const FLA_URL = "https://github.com/Fundacion-Lideres-de-Ansenuza/FLA-Web";

/** Proyectos de otras personas donde el trabajo es sostenido, no un parche suelto. */
export const SHARED_REPOS: SharedRepo[] = [
  {
    repo: "Fundacion-Lideres-de-Ansenuza/FLA-Web",
    name: "Fundación Líderes de Ansenuza",
    summary: {
      es: "La web pública de la fundación: programas, donaciones, internacionalización y SEO. Trabajo sostenido durante todo 2025 y 2026.",
      en: "The foundation's public site: programs, donations, internationalization and SEO. Ongoing work through 2025 and 2026.",
    },
    prs: 93,
    url: FLA_URL,
    allPrsUrl: `${FLA_URL}/pulls?q=is%3Apr+author%3AFranprzDev+is%3Amerged`,
    highlights: [
      {
        number: 47,
        title: "fix: improve responsive design across multiple components",
        merged: "2026-01-27T21:48:18Z",
        url: "https://github.com/Fundacion-Lideres-de-Ansenuza/FLA-Web/pull/47",
      },
      {
        number: 67,
        title: "Full Spanish copy + i18n consistency sweep (Programs/About/Contact/Donate)",
        merged: "2026-05-10T01:35:44Z",
        url: "https://github.com/Fundacion-Lideres-de-Ansenuza/FLA-Web/pull/67",
      },
      {
        number: 79,
        title: "Complete Spanish and English site translations",
        merged: "2026-07-27T08:52:57Z",
        url: "https://github.com/Fundacion-Lideres-de-Ansenuza/FLA-Web/pull/79",
      },
      {
        number: 80,
        title: "Preparar aplicación Next.js para producción en Hostinger",
        merged: "2026-08-16T05:39:03Z",
        url: "https://github.com/Fundacion-Lideres-de-Ansenuza/FLA-Web/pull/80",
      },
      {
        number: 139,
        title: "SEO y GEO: idioma del HTML, canónicas, datos estructurados y llms.txt",
        merged: "2026-10-03T06:58:28Z",
        url: "https://github.com/Fundacion-Lideres-de-Ansenuza/FLA-Web/pull/139",
      },
      {
        number: 149,
        title: "Redesign SOMOS program page with approved demo design",
        merged: "2026-11-15T18:04:36Z",
        url: "https://github.com/Fundacion-Lideres-de-Ansenuza/FLA-Web/pull/149",
      },
    ],
  },
];

export interface ClassRepo {
  repo: string;
  name: string;
  prs: number;
  url: string;
}

/** Trabajos de la facultad y de compañeros: PRs mergeados, sin título por título. */
export const CLASS_REPOS: ClassRepo[] = [
  {
    repo: "pablogonza37/next-proyecto-final",
    name: "Proyecto final de Next.js",
    prs: 12,
    url: "https://github.com/pablogonza37/next-proyecto-final",
  },
  {
    repo: "andresperlo5/comision-web-2-git-final",
    name: "Trabajo de comisión web",
    prs: 3,
    url: "https://github.com/andresperlo5/comision-web-2-git-final",
  },
  {
    repo: "DanuVillaContini/DueMovie",
    name: "DueMovie",
    prs: 3,
    url: "https://github.com/DanuVillaContini/DueMovie",
  },
  {
    repo: "HoltzTomas/claiss",
    name: "Claiss",
    prs: 1,
    url: "https://github.com/HoltzTomas/claiss",
  },
  {
    repo: "AlbMelisa/calculadora-rssi",
    name: "Calculadora RSSI",
    prs: 1,
    url: "https://github.com/AlbMelisa/calculadora-rssi",
  },
  {
    repo: "Artreve/proyecto47i",
    name: "Proyecto 47i",
    prs: 1,
    url: "https://github.com/Artreve/proyecto47i",
  },
];

/** Totales que muestra el hero. Se calculan de los datos, no se escriben a mano. */
export const OPEN_SOURCE_TOTALS = {
  prs: OPEN_SOURCE_PROJECTS.reduce((total, project) => total + project.prs.length, 0),
  projects: OPEN_SOURCE_PROJECTS.length,
  repos: new Set([
    ...OPEN_SOURCE_PROJECTS.map((project) => project.repo),
    "shakenfist/client-python-k3s",
    ...SHARED_REPOS.map((repo) => repo.repo),
    ...CLASS_REPOS.map((repo) => repo.repo),
  ]).size,
  sharedPrs: SHARED_REPOS.reduce((total, repo) => total + repo.prs, 0),
  classPrs: CLASS_REPOS.reduce((total, repo) => total + repo.prs, 0),
};

export const OPEN_SOURCE_TOTAL_PRS = OPEN_SOURCE_TOTALS.prs + OPEN_SOURCE_TOTALS.sharedPrs + OPEN_SOURCE_TOTALS.classPrs;
