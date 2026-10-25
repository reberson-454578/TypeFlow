/* TypeFlow: ícones SVG inline (definidos uma única vez). */
const ICON_PATHS = {
    keyboard: `<path d="M5 8h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2Z"/><path d="M6 12h.01"/><path d="M10 12h.01"/><path d="M14 12h.01"/><path d="M18 12h.01"/><path d="M8 16h8"/>`,
    rotate: `<path d="M21 2v6h-6"/><path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M3 22v-6h6"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/>`,
    timer: `<path d="M10 2h4"/><path d="M12 14v-4"/><circle cx="12" cy="14" r="8"/><path d="M12 6v2"/>`,
    gauge: `<path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>`,
    crosshair: `<circle cx="12" cy="12" r="10"/><path d="M22 12h-4"/><path d="M6 12H2"/><path d="M12 6V2"/><path d="M12 22v-4"/>`,
    trophy: `<path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10v3a5 5 0 0 1-10 0V4Z"/><path d="M17 5h3a2 2 0 0 1 0 4h-3"/><path d="M7 5H4a2 2 0 0 0 0 4h3"/>`,
    cpu: `<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3"/><path d="M15 1v3"/><path d="M9 20v3"/><path d="M15 20v3"/><path d="M20 9h3"/><path d="M20 14h3"/><path d="M1 9h3"/><path d="M1 14h3"/>`,
    "graduation-cap": `<path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>`,
    package: `<path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>`,
    dumbbell: `<path d="M14.4 14.4 9.6 9.6"/><path d="M18.66 18.66 21 21"/><path d="M3 3l2.34 2.34"/><path d="m10.11 5.05 3.84 3.84"/><path d="m9.6 14.4-3.84-3.84"/><path d="m14.4 9.6 3.84 3.84"/><path d="M5.34 5.34 3 7.68"/><path d="m7.68 3-2.34 2.34"/><path d="m21 16.32-2.34 2.34"/><path d="m18.66 21 2.34-2.34"/>`,
    music: `<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>`,
    clapperboard: `<path d="M4 11h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2Z"/><path d="m4 11-2-5h4l2 5"/><path d="m10 11-2-5h4l2 5"/><path d="m16 11-2-5h4l2 5"/>`,
    "brain-circuit": `<path d="M12 5a3 3 0 0 1 5.2 2.1A3 3 0 0 1 18 13a3 3 0 0 1-2.8 4h-6.4A3 3 0 0 1 6 13a3 3 0 0 1 .8-5.9A3 3 0 0 1 12 5Z"/><path d="M12 5v4"/><path d="M9 13h6"/><path d="M12 17v2"/><path d="M8 9H6"/><path d="M18 9h-2"/>`
};

function icon(name, size = 18) {
  const inner = ICON_PATHS[name] || ICON_PATHS.keyboard;
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
}
