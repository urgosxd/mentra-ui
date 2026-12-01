# Pantallas 05–12 — design parity for the eight missing Mentra screens

The app renders 12 screens in the live OpenPencil design `pdf4`, page **Pantallas · App Mentra** (`367078803:7`); Storybook currently covers only `01`–`04`. This feature builds `05`–`12` as `prototype/screens/*` components plus one `Pages/*` story each, screen by screen.
Source of truth: the **live design**, read through the OpenPencil MCP stdio bridge (see `## Evidence`). Every quoted string below was copied verbatim from the live document, never from a report.

## Specs

S1 — "05 · Talento" (node `398114963:154`, 1440×1180): a page story `Pages/05 · Talento` renders a `prototype/screens/Talento` screen whose visible heading is exactly "Talento". Subtitle "Banco de candidatos para restaurantes: busca el perfil que necesitas y compara su afinidad con el puesto."; topbar title "Talento · Banco de candidatos".

S2 — "06 · Apariencia" (node `398114963:680`, 1440×1203): a page story `Pages/06 · Apariencia` renders a `prototype/screens/Apariencia` screen whose visible heading is exactly "Apariencia". Subtitle "Define el tema, la densidad y el formato regional de la interfaz."; topbar title "Configuración · Apariencia".

S3 — "07 · Usuarios" (node `398114963:1848`, 1440×1180): a page story `Pages/07 · Usuarios` renders a `prototype/screens/Usuarios` screen whose visible heading is exactly "Usuarios y roles". Subtitle "Quién puede entrar a Mentra y qué puede hacer dentro de cada módulo."; topbar title "Configuración · Usuarios y roles".

S4 — "08 · Políticas" (node `398114963:3038`, 1440×1180): a page story `Pages/08 · Políticas` renders a `prototype/screens/Politicas` screen whose visible heading is exactly "Políticas de RRHH". Subtitle "Reglas de vacaciones, permisos, horarios y descansos que aplica Mentra a todo el equipo."; topbar title "Configuración · Políticas".

S5 — "09 · Áreas" (node `398114963:4323`, 1440×1180): a page story `Pages/09 · Áreas` renders a `prototype/screens/Areas` screen whose visible heading is exactly "Áreas y equipos". Subtitle "Organiza el restaurante en áreas operativas y define quién responde por cada una."; topbar title "Configuración · Áreas".

S6 — "10 · Documentos" (node `398114963:5106`, 1440×1180): a page story `Pages/10 · Documentos` renders a `prototype/screens/Documentos` screen whose visible heading is exactly "Documentos y cumplimiento". Subtitle "Contratos, documentos legales y firmas pendientes de todo el equipo."; topbar title "Configuración · Documentos".

S7 — "11 · Empresa" (node `398114963:5661`, 1440×1180): a page story `Pages/11 · Empresa` renders a `prototype/screens/Empresa` screen whose visible heading is exactly "Datos de la empresa". Subtitle "Información tributaria, locales y parámetros que Mentra usa en planillas y reportes."; topbar title "Configuración · Empresa".

S8 — "12 · Alertas" (node `398114963:6138`, 1440×1180): a page story `Pages/12 · Alertas` renders a `prototype/screens/Alertas` screen whose visible heading is exactly "Alertas y notificaciones". Subtitle "Elige qué avisos recibe cada rol y por qué canal se envían."; topbar title "Configuración · Alertas".

## Tasks

| ID | Spec | Scope | Route | Commit |
| --- | --- | --- | --- | --- |
| T1 | S1 | Screen 05 · Talento — fixture, `prototype/screens/Talento.tsx`, `Pages/05 · Talento` story | gentle-ai-worker, test-first | `6c62b48` — done |
| T2 | S2 | Screen 06 · Apariencia | gentle-ai-worker, test-first | `e43cbc6` — done |
| T3 | S3 | Screen 07 · Usuarios | gentle-ai-worker, test-first | `d9452bd` — done |
| T4 | S4 | Screen 08 · Políticas | gentle-ai-worker, test-first | `98a7129` — done |
| T5 | S5 | Screen 09 · Áreas | gentle-ai-worker, test-first | `f218972` — done |
| T6 | S6 | Screen 10 · Documentos | gentle-ai-worker, test-first | `84bb6c9` — done |
| T7 | S7 | Screen 11 · Empresa | gentle-ai-worker, test-first | `ff1c64a` — done |
| T8 | S8 | Screen 12 · Alertas | gentle-ai-worker, test-first | `a4466a9` — done |
| T9 | S1-S8 | Parity check against all eight frames, rail registration in `MENTRA_SECTIONS`, docs | gentle-ai-worker, test-first | `b6352dd` (rail + guard) + docs commit `3b6ce3a` — done |

All eight task commits were verified with `git log --oneline` before being written here; every hash matches its task and no task was reordered.

## Evidence

Working bridge invocation (proven, one MCP session per process, zero leaks — the app caps concurrent sessions at 8):

```
cd /tmp && "/mnt/c/Program Files/nodejs/node.exe" \
  '\\wsl.localhost\Ubuntu\tmp\design\driver.mjs' \
  '\\wsl.localhost\Ubuntu\tmp\design\screens' extract
```

- The driver (`/tmp/design/driver.mjs`, written in WSL, executed by Windows node) spawns `C:\Users\Gabriela\.pi\agent\openpencil-mcp-stdio-proxy.mjs` and speaks newline-delimited JSON-RPC over stdio: `initialize` → `notifications/initialized` → `tools/call`. It closes stdin once at the end so the proxy DELETEs its session; reusing one process for all eight screens stays far under the app's 8-session cap.
- Through the raw bridge the tools are **bare names** (`get_jsx`, `describe`, `get_node`, `get_page_tree`), not `open_pencil_win_*` — that prefix is a Pi MCP-server name and does not exist on this transport.
- `get_node`/`describe`/`get_jsx` take the node as **`id`**, not `node_id`. `document_id` is `tab-2`, `page_id` is `367078803:7`.
- `get_jsx` truncates inline above ~12 000 chars (these frames are 423 layers / 71 835 chars). Pass `path: "design-jsx/<name>.jsx"` to write the complete file; the app resolves it against its own `OPENPENCIL_MCP_ROOT`, i.e. `C:\Users\Gabriela\design-jsx\`, which must then be copied into WSL. Headings are cheapest to verify with `get_page_tree {root_id, node_types:["TEXT"]}`, which returns `text` per TEXT node.

Extracted evidence, `/tmp/design/screens/` (scratch, not committed):
`05-Talento.jsx` 71 835 · `06-Apariencia.jsx` 47 766 · `07-Usuarios.jsx` 68 999 · `08-Politicas.jsx` 56 500 · `09-Areas.jsx` 54 857 · `10-Documentos.jsx` 48 173 · `11-Empresa.jsx` 46 367 · `12-Alertas.jsx` 51 432 bytes, each with a sibling `.describe.txt`, `.node.json` and `.texts.json`.

Heading verification — the heading is the `Lienzo > Contenido > Encabezado de página > Título > Título` text (`size={24} weight={800}`), read live per frame:

| Frame name | Node id | Canvas | Visible heading (verbatim) | Route crumb | Matches earlier report |
| --- | --- | --- | --- | --- | --- |
| `05 · Talento` | `398114963:154` | 1440×1180 | Talento | RRHH / Talento | yes |
| `06 · Apariencia` | `398114963:680` | 1440×1203 | Apariencia | Configuración / Apariencia | yes |
| `07 · Usuarios` | `398114963:1848` | 1440×1180 | Usuarios y roles | Configuración / Usuarios | yes |
| `08 · Políticas` | `398114963:3038` | 1440×1180 | Políticas de RRHH | Configuración / Políticas | yes |
| `09 · Áreas` | `398114963:4323` | 1440×1180 | Áreas y equipos | Configuración / Áreas | yes |
| `10 · Documentos` | `398114963:5106` | 1440×1180 | Documentos y cumplimiento | Configuración / Documentos | yes |
| `11 · Empresa` | `398114963:5661` | 1440×1180 | Datos de la empresa | Configuración / Empresa | yes |
| `12 · Alertas` | `398114963:6138` | 1440×1180 | Alertas y notificaciones | Configuración / Alertas | yes |

Body regions per frame (all share `App Sidebar` 248×h + `Lienzo` 1192×h + `Ai Fab` 54×54, and `App Topbar` 1192×64 inside `Lienzo`):

| Screen | `Contenido` children |
| --- | --- |
| 05 Talento | `Encabezado de página` 1152×63 · `Fila KPI` 1152×138 · `Cuerpo` 1152×851 (`Columna izquierda` 690×851, `Panel · Perfil del candidato` 450×851) |
| 06 Apariencia | `Encabezado de página` 1152×63 · `Cuerpo` 1152×1024 (`Dos columnas` 1152×688, `Panel · Vista previa` 1152×252, `Barra guardar` 1152×60) |
| 07 Usuarios | `Encabezado de página` 1152×63 · `Cuerpo` 1152×970 (`Fila KPI` 1152×138, `Dos columnas` 1152×820) |
| 08 Políticas | `Encabezado de página` 1152×63 · `Cuerpo` 1152×984 (`Fila KPI`, `Barra de tabs` 1152×44, `Dos columnas` 1152×570, `Panel · Historial de versiones` 1152×196) |
| 09 Áreas | `Encabezado de página` 1152×63 · `Cuerpo` 1152×972 (`Fila KPI`, `Dos columnas` 1152×609, `Panel · Responsables por área` 1152×201) |
| 10 Documentos | `Encabezado de página` 1152×63 · `Cuerpo` 1152×897 (`Fila KPI`, `Dos columnas` 1152×543, `Panel · Plantillas de documentos` 1152×192) |
| 11 Empresa | `Encabezado de página` 1152×63 · `Cuerpo` 1152×993 (`Fila KPI`, `Dos columnas` 1152×701, `Panel · Historial de cambios` 1152×130) |
| 12 Alertas | `Encabezado de página` 1152×63 · `Cuerpo` 1152×925 (`Fila KPI`, `Dos columnas` 1152×471, `Panel · Envíos recientes` 1152×292) |

## Deuda

Accepted debt of this feature, measured — not estimated. Screen 05-12 were built one per task, each faithful to its own frame, so private copies of the same pattern now live in several files. Every screen passes; the cost is maintenance.

### Duplicated patterns (measured, 8 screens)

| Pattern | Private copies |
| --- | --- |
| `KpiCard` (279×138, 24 px pad, 32/38 figure, toned detail) | 7 of 8 (Apariencia draws no `Fila KPI`) — 10 in the repo including Personal/Horarios/Asistencia |
| `data-panel-header` block (13 px title + 12 px line + brand link) | 6 (Políticas, Áreas, Documentos, Empresa, Alertas, Usuarios) |
| `ColumnCell` (fixed-vs-flex table cell) | 5 (Usuarios, Políticas, Documentos, Empresa, Alertas) |
| `TableHeader` on `bg-sunken` (31 px) | 5 (Usuarios, Documentos, Empresa, Alertas + the Políticas band) |
| Info/notice card (14 px inset, `feedback/info-bg`) replacing `InfoNote` | 5 (Políticas, Áreas, Documentos, Empresa, Alertas) |
| Meter/progress bar | 3 (Talento `LanguageMeter`, Políticas `ComplianceBar`, Áreas `DistributionMeter`) |
| `LINK` brand-link constant | 3 (Documentos, Empresa, Alertas) |
| `CONTROL_HEIGHT` constant | 6 (Usuarios, Políticas, Áreas, Documentos, Empresa, Alertas) |
| Status badge cell / `StatusCell` | 3 (Usuarios, Documentos, Empresa) |
| Private pager | 1 (Usuarios) |

### Pinned library mismatches

Where a library component and its frame disagreed, the screen kept the frame and pinned the difference locally:

| Library component | Mismatch | Override |
| --- | --- | --- |
| `Button` | frame draws 44 px, export is `--component-button-height-md` (36 px) | `h-(--size-control-md)!` on 6 screens |
| `Tab` | indicator ~41 px (Políticas, Documentos) | per-screen indicator geometry |
| `Pagination` | no matching variant | private pager transcribed (Usuarios) |
| `InfoNote` | 344 px icon + caption does not fit the 14 px inset card (5 screens) | private notice card |
| `Avatar` | span needs a different size (4 screens) | `[&_span]:text-[12px]` / `[13px]` |
| `Switch`, `Badge` | none — matched the design exactly | no override |

### Decision 1 — the rail is registered additively

The pdf4 frames highlight `Talento` (RRHH) and `Políticas`, `Áreas`, `Documentos`, `Empresa`, `Alertas` (CONFIGURACIÓN); the pdf3 export `MENTRA_SECTIONS` was transcribed from stops at `Usuarios`. Those six labels were **appended** in the design's group and position, with no rename, reorder or relabel, because `AppSidebar` and the 01-04 stories already consume the existing items and their order. `UI/AppSidebar` story `RegistersScreens05To12` pins the complete group/label/order list, so the additive claim is a test, not a comment.

### Decision 2 — the button height is NOT centralized

The frames draw 44 px buttons while the library export is 36 px. Centralizing it would change appearance for every screen and story that already consumes `Button`, so it stays out of a parity pass. The per-screen `h-(--size-control-md)!` pins remain and are this debt. Whoever centralizes it later must sweep, in one change, all of:

- [ ] the six screens that pin `CONTROL_HEIGHT` (Usuarios, Políticas, Áreas, Documentos, Empresa, Alertas)
- [ ] the `PageHeader` breadcrumb pins
- [ ] the `Avatar` span-size pins (`[&_span]:text-[12px]` / `[13px]`)
- [ ] `--component-button-height-md` and the `Button` stories, which currently assert the 36 px export

## Log

L1 (user, verbatim): "ya hice reload comensemos con las pantallas usa el worker"
L2 (user, verbatim): "ahora dime que pantallas faltan ?"
L3 (T0 worker, evidence): all eight visible headings match the report forwarded by the parent, verbatim and exactly: Talento, Apariencia, Usuarios y roles, Políticas de RRHH, Áreas y equipos, Documentos y cumplimiento, Datos de la empresa, Alertas y notificaciones. **No heading discrepancy.**
L4 (T0 worker, evidence — two real discrepancies found, live design wins):
  1. **`06 · Apariencia` canvas is 1440×1203, not 1440×1180.** It is the only one of the eight that is taller; its `Contenido` is 1192×1139 instead of 1192×1116. Story wrappers and any geometry assertion for S2 must use 1203, and the extra 23 px must not be normalised away.
  2. **Frame `name` ≠ visible heading.** Every frame is named with its ordinal plus a short module name (`05 · Talento`, `07 · Usuarios`, `08 · Políticas`, `09 · Áreas`, `10 · Documentos`, `11 · Empresa`, `12 · Alertas`), while the rendered page heading is the longer `Título` text. Tasks must read the heading from `Encabezado de página > Título > Título` and the module name from the frame name; using one for the other would ship wrong copy.
L5 (T0 worker, note for T1-T8): the eight frames draw no `Fila KPI` on 06 (it has `Dos columnas` + `Panel · Vista previa` + `Barra guardar` instead) and no `Barra de tabs` anywhere except 08. Do not copy the 05 body layout into the other screens by assumption.
L6 (owner, verbatim, decision): "Sí, agregalo (los 8 ítems que el diseño dibuja en el rail), aditivo y sin renombrar nada... Alto de botón 44 vs 36: NO lo centralizo."
L7 (T9 worker, outcome):
  1. Rail: `Talento` appended to RRHH, `Políticas`/`Áreas`/`Documentos`/`Empresa`/`Alertas` appended to CONFIGURACIÓN, labels verbatim from `App Sidebar > Navegación` in the live frames; guard story `RegistersScreens05To12` pins the full group/label/order list (RED exit 1 → GREEN exit 0, suite 70 files / 359 tests). Six entries added, nothing renamed or reordered; the 8 page stories still pass unchanged.
  2. Parity: the 8 stories exist with titles `Pages/05 · Talento` … `Pages/12 · Alertas` and each asserts its own single `h1` verbatim. Debt measured and recorded above; button height left as debt by decision, not by omission.
  3. Delivery note for the parent: the branch slice is 10 commits / ~10 178 authored lines since `origin/main`, far past the ~400-line work-unit target — this slice boundary is recorded here and the delivery strategy (keep one branch vs split) is the parent's call.
