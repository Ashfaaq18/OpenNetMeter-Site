"use client";

import Image from "next/image";
import { useState } from "react";
import NavBar from "@/app/components/NavBar";
import Footer from "@/app/components/Footer";
import screenshots from "./screenshots.json";

// ============================================
// TYPES
// ============================================
type PinDef = { n: number; x: number; y: number };
type LegendDef = { n: number; title: string; body: string };
type NoteDef = { title: string; body: string };
type ShotDef = {
  title: string;
  width: number;
  height: number;
  light?: string;
  dark?: string;
  pins: PinDef[];
};

// ============================================
// SCREENSHOTS
// The images in public/screenshots/features, their sizes
// and where each numbered pin sits (% of the image) come
// from screenshots.json. The app repository generates all
// of it: tools\OpenNetMeter.Screenshots\capture-screenshots.ps1
// -PublishSite there (see the README.md beside it). Don't
// edit by hand.
// ============================================
const SHOT_DIR = "/screenshots/features";
const shots: Record<string, ShotDef> = screenshots;

// ============================================
// LEGEND DATA
// The text for each pin; the numbers match the pins of the
// same screenshot in screenshots.json.
// ============================================
const summaryLegend: LegendDef[] = [
  { n: 1, title: "Tab bar", body: "Switch between live stats, history, and settings instantly — no reload." },
  { n: 2, title: "About", body: "Opens version info and a direct link to file an issue." },
  { n: 3, title: "Status bar", body: "Live download and upload speed, plus the adapter being counted — the dot turns green while it's active." },
  { n: 4, title: "Current Session", body: "Tracks how much you've used since the app started — resets on relaunch." },
  { n: 5, title: "Usage From", body: "Pick any start date and see your running total from that point on." },
  { n: 6, title: "Weekly Trend", body: "This week's usage at a glance, with the change against last week." },
  { n: 7, title: "Daily breakdown", body: "Hover any day's bar for its exact download/upload split." },
  { n: 8, title: "Active Processes", body: "Every app using your network right now, refreshed every second." },
  { n: 9, title: "Record", body: "Start a recording to capture per-app usage until you press Stop. The header shows elapsed time and running totals." },
  { n: 10, title: "Sortable columns", body: "Click a header to rank apps by current or total usage." },
  { n: 11, title: "Search online", body: "One click to look up what an unfamiliar process is." },
  { n: 12, title: "Speed chart", body: "A rolling real-time graph of your download and upload speed." },
  { n: 13, title: "Find a process", body: "Type part of a name to narrow the list. Ctrl+F jumps to the box and Esc clears it. The History tab has one too." },
];

const recordingLegend: LegendDef[] = [
  { n: 1, title: "Time and adapters", body: "Start and end time, duration, and every network adapter seen while recording." },
  { n: 2, title: "Totals", body: "Download and upload for the whole recording, counted the same way as the live view." },
  { n: 3, title: "Per-app breakdown", body: "What each app used during the recording, largest first." },
  { n: 4, title: "Export", body: "Save the recording as CSV, JSON or a self-contained HTML report." },
  { n: 5, title: "Last result", body: "Reopen the last recording any time until you start a new one or close the app." },
];

const historyLegend: LegendDef[] = [
  { n: 1, title: "Profile selector", body: "Pick which network adapter or connection profile to look at." },
  { n: 2, title: "Date range", body: "Any range within your history retention: 60 days by default, up to forever (set it in Settings)." },
  { n: 3, title: "Filter", body: "Applies your date range and profile to refresh the table." },
  { n: 4, title: "Export", body: "Save the selected profile and range as CSV, JSON or a self-contained HTML report." },
  { n: 5, title: "Last filtered", body: "Shows which profile and time the table was last loaded for." },
  { n: 6, title: "Sortable headers", body: "Sort historical totals by process name, downloads, or uploads." },
  { n: 7, title: "Totals", body: "Combined download and upload totals for the selected period." },
];

const reportLegend: LegendDef[] = [
  { n: 1, title: "Report summary", body: "The profile and date range the report covers." },
  { n: 2, title: "Totals", body: "Download and upload for the whole period." },
  { n: 3, title: "By process", body: "Every app's usage for the period, largest first. A By day table follows further down." },
  { n: 4, title: "Per-day breakdown", body: "Click a process to expand its usage day by day." },
  { n: 5, title: "Share bars", body: "How much of the total each app accounts for." },
];

const settingsLegend: LegendDef[] = [
  { n: 1, title: "Startup launch", body: "Have OpenNetMeter running the moment you sign in." },
  { n: 2, title: "Minimize on start", body: "Launch quietly in the background — no window pops up." },
  { n: 3, title: "Dark mode", body: "Switch the whole interface between light and dark instantly." },
  { n: 4, title: "Language", body: "English, Simplified Chinese, Spanish or German. OpenNetMeter starts in your Windows display language, and exported HTML reports follow it." },
  { n: 5, title: "Mini widget toggle", body: "Turn the live speed readout on or off." },
  { n: 6, title: "Widget position", body: "Put the widget inside the Windows taskbar, or keep it as a small window you can drag anywhere." },
  { n: 7, title: "Widget transparency", body: "Fine-tune how see-through the floating widget is." },
  { n: 8, title: "Hide in full screen", body: "Hides the floating widget while a full-screen app or video is showing." },
  { n: 9, title: "Widget total", body: "Count the widget's total for this session, or since a date you choose." },
  { n: 10, title: "Network adapter", body: "Automatic follows the adapter Windows routes internet traffic through, so full-tunnel VPNs are counted per app. Or pin one adapter." },
  { n: 11, title: "Network scope", body: "Count everything, or choose Public to count only internet traffic and leave out your local network." },
  { n: 12, title: "Speed format", body: "Pick the magnitude and unit speeds are shown in." },
  { n: 13, title: "History retention", body: "Keep daily usage for 60 days, 180 days, a year, or forever." },
  { n: 14, title: "Export usage data", body: "Save all stored history as CSV, JSON or an HTML report." },
  { n: 15, title: "Delete usage history", body: "Wipes saved usage history, with a confirmation step first." },
  { n: 16, title: "Usage limit", body: "Get a notification when a network reaches a daily or monthly limit. The next section shows it switched on." },
  { n: 17, title: "About & updates", body: "App version, GitHub and privacy policy links, and a one-click update check." },
];

const usageLimitLegend: LegendDef[] = [
  { n: 1, title: "Notify me at a usage limit", body: "Counts downloads and uploads on one network and tells you when the limit is reached. Traffic is never blocked." },
  { n: 2, title: "Network", body: "The network the limit applies to. Each Wi-Fi network is counted separately." },
  { n: 3, title: "Limit", body: "How much data the period allows." },
  { n: 4, title: "Count 1 GB as 1,000 MB", body: "Some providers count a gigabyte as 1,000 MB, not 1,024. Turn this on if yours does, so the limit matches your bill." },
  { n: 5, title: "Period", body: "Start the count over every day or every month." },
  { n: 6, title: "Reset day", body: "For a monthly limit, the day of the month your data plan renews." },
  { n: 7, title: "Early warning", body: "An optional extra notification at a percentage of the limit, so you hear about it before you get there." },
  { n: 8, title: "Progress", body: "How much of the limit is used so far, and when the count starts over." },
  { n: 9, title: "Status bar", body: "Once the early warning or the limit is reached, the status bar shows it. The mini widget shows the warning too." },
];

const taskbarWidgetLegend: LegendDef[] = [
  { n: 1, title: "Download speed", body: "Current download speed, next to the notification area on any screen edge." },
  { n: 2, title: "Upload speed", body: "Current upload speed, right below it." },
  { n: 3, title: "Totals", body: "The widget total beside each speed. Turn off Show totals in Settings for speeds only; the tooltip always has them." },
];

const taskbarWidgetNotes: NoteDef[] = [
  { title: "Click and hover", body: "Click the widget to open the main window. Hover for speeds and totals." },
  { title: "Right-click menu", body: "Open the app, hide the widget, switch the total, or choose Make floating." },
  { title: "Where it sits", body: "On Windows 11 you can drag it along the taskbar. On Windows 10 its place is fixed, and it floats when the taskbar has no room for it." },
];

const usageAlertNotes: NoteDef[] = [
  { title: "Early warning", body: "At the percentage you chose, a Windows notification shows how much is used and when the count starts over. It closes by itself after a few seconds." },
  { title: "Limit reached", body: "This notification stays on screen until you dismiss it, so you can't miss it." },
  { title: "In the app", body: "The status bar and the mini widget show it too: amber for the early warning, red once the limit is reached." },
];

const widgetLegend: LegendDef[] = [
  { n: 1, title: "Download readout", body: "Current download speed, visible without opening the main app." },
  { n: 2, title: "Upload readout", body: "Current upload speed, right beside your download rate." },
  { n: 3, title: "Totals", body: "The total under each speed counts this session, or usage since a date you pick." },
  { n: 4, title: "Pin button", body: "Locks the widget on top of every other window." },
];

const widgetNotes: NoteDef[] = [
  { title: "Drag it anywhere", body: "Move it wherever you like. Its position is remembered." },
  { title: "Right-click menu", body: "Reopen the full app, hide the widget, move it to the taskbar, or switch the total between this session and a date." },
];

const trayLegend: LegendDef[] = [
  { n: 1, title: "Tray icon", body: "OpenNetMeter keeps running in the background, one click away." },
  { n: 2, title: "Reset window positions", body: "Snap every window back on-screen if one ever drifts off-view." },
  { n: 3, title: "Show Mini Widget", body: "Bring the mini widget back after hiding it." },
  { n: 4, title: "Open / Exit", body: "Reopen the main window, or fully quit the app." },
];

// ============================================
// COMPONENTS
// ============================================
function Pin({ n, x, y }: PinDef) {
  return (
    <span
      className="absolute z-10 flex h-5 w-5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-peach-500 text-[10px] font-bold text-slate-900 shadow-lg ring-2 ring-slate-900/80"
      style={{ left: `${x}%`, top: `${y}%` }}
    >
      {n}
    </span>
  );
}

function LegendList({ items }: { items: LegendDef[] }) {
  return (
    <ol className="flex flex-col gap-4">
      {items.map((item) => (
        <li key={item.n} className="flex items-start gap-3">
          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-peach-500 text-xs font-bold text-slate-900">
            {item.n}
          </span>
          <div>
            <p className="text-sm font-semibold text-white">{item.title}</p>
            <p className="text-sm leading-relaxed text-slate-400">{item.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function NoteList({ items }: { items: NoteDef[] }) {
  return (
    <ul className="flex flex-col gap-4">
      {items.map((item) => (
        <li key={item.title} className="flex items-start gap-3">
          <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-teal-400" />
          <div>
            <p className="text-sm font-semibold text-white">{item.title}</p>
            <p className="text-sm leading-relaxed text-slate-400">{item.body}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

// A small image at its own size (scale 2 for one captured at twice the on-screen size), with a label above it.
function Figure({ shot, label, alt, scale = 1 }: { shot: ShotDef; label: string; alt: string; scale?: number }) {
  return (
    <figure>
      <figcaption className="mb-2 text-xs font-semibold uppercase tracking-widest text-slate-400">{label}</figcaption>
      <Image
        src={`${SHOT_DIR}/${shot.light ?? shot.dark}`}
        alt={alt}
        width={shot.width}
        height={shot.height}
        className="block h-auto max-w-full rounded-md border border-slate-700"
        style={{ width: shot.width / scale }}
      />
    </figure>
  );
}

function ThemeSwitch({ dark, onChange }: { dark: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="mb-4 inline-flex rounded-full border border-slate-700 bg-slate-800 p-1 text-xs font-semibold">
      <button
        type="button"
        onClick={() => onChange(false)}
        className={`rounded-full px-3 py-1.5 transition-colors ${
          !dark ? "bg-peach-500 text-slate-900" : "text-slate-400 hover:text-white"
        }`}
      >
        Light
      </button>
      <button
        type="button"
        onClick={() => onChange(true)}
        className={`rounded-full px-3 py-1.5 transition-colors ${
          dark ? "bg-peach-500 text-slate-900" : "text-slate-400 hover:text-white"
        }`}
      >
        Dark
      </button>
    </div>
  );
}

// Shows a screenshot with its pins. Passing showAlt (even false) adds the dark image
// on top, for a section that has a light/dark switch.
function Shot({
  shot,
  alt,
  altAlt,
  showAlt,
  minWidth,
  maxWidth,
}: {
  shot: ShotDef;
  alt: string;
  altAlt?: string;
  showAlt?: boolean;
  minWidth?: number;
  maxWidth?: number;
}) {
  const altSrc = showAlt !== undefined && shot.light && shot.dark ? `${SHOT_DIR}/${shot.dark}` : undefined;
  return (
    <div className="overflow-x-auto rounded-xl bg-slate-800 p-3">
      <div
        className="relative mx-auto overflow-hidden rounded-lg border border-slate-700 bg-white shadow-2xl"
        style={{ minWidth, maxWidth, width: "100%" }}
      >
        <Image
          src={`${SHOT_DIR}/${shot.light ?? shot.dark}`}
          alt={alt}
          width={shot.width}
          height={shot.height}
          className="block h-auto w-full"
          loading="eager"
        />
        {altSrc && (
          <Image
            src={altSrc}
            alt={altAlt ?? alt}
            fill
            sizes="(max-width: 768px) 100vw, 70vw"
            className={`object-cover transition-opacity duration-200 ${
              showAlt ? "opacity-100" : "opacity-0"
            }`}
          />
        )}
        {shot.pins.map((p) => (
          <Pin key={p.n} n={p.n} x={p.x} y={p.y} />
        ))}
      </div>
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro: string;
}) {
  return (
    <div className="mb-8 max-w-3xl">
      <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-teal-400">{eyebrow}</p>
      <h2 className="mb-3 text-2xl font-bold text-white md:text-3xl">{title}</h2>
      <p className="leading-relaxed text-slate-400">{intro}</p>
    </div>
  );
}

const jumpNavItems = [
  { href: "#summary", label: "Summary" },
  { href: "#recording", label: "Recording" },
  { href: "#history", label: "History" },
  { href: "#report", label: "Report" },
  { href: "#settings", label: "Settings" },
  { href: "#usage-limit", label: "Usage Limit" },
  { href: "#taskbar-widget", label: "Taskbar Widget" },
  { href: "#widget", label: "Floating Widget" },
  { href: "#tray", label: "Tray" },
];

function JumpNav() {
  return (
    <div className="sticky top-16 z-40 border-b border-slate-800 bg-slate-900/90 px-6 py-3 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap gap-2">
        {jumpNavItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="rounded-full px-3 py-1.5 text-xs font-medium text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
          >
            {item.label}
          </a>
        ))}
      </div>
    </div>
  );
}

function TourHero() {
  return (
    <section className="bg-linear-to-br from-slate-900 via-slate-800 to-teal-950 px-6 pb-12 pt-32">
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="mb-4 text-4xl font-bold leading-tight text-white md:text-5xl">
          Every Feature,
          <br />
          <span className="text-peach-400">Explained</span>
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-slate-300">
          A closer look at every screen in OpenNetMeter. Numbered markers point at the exact
          control being described — match the number to the callout beside it.
        </p>
      </div>
    </section>
  );
}

// ============================================
// MAIN PAGE
// ============================================
export default function FeaturesPage() {
  const [summaryDark, setSummaryDark] = useState(false);
  const [reportDark, setReportDark] = useState(false);
  const [limitDark, setLimitDark] = useState(false);
  const [taskbarDark, setTaskbarDark] = useState(true);
  const [widgetDark, setWidgetDark] = useState(false);

  return (
    <main className="min-h-screen bg-slate-900 text-white">
      <NavBar />
      <TourHero />
      <JumpNav />

      <section id="summary" className="scroll-mt-32 border-t border-slate-800 bg-slate-900 px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="01 / Live view"
            title="Main Window & Summary Tab"
            intro="Everything lives inside one frameless window with its own tab bar and status strip — and the Summary tab is what greets you first: session usage, a weekly trend, exactly which process is using your bandwidth, and a Record button for capturing any stretch of time. Also available in dark mode."
          />
          <div className="grid items-start gap-8 lg:grid-cols-[1fr_320px]">
            <div>
              <ThemeSwitch dark={summaryDark} onChange={setSummaryDark} />
              <Shot
                shot={shots.summary}
                alt="OpenNetMeter main window, Summary tab, light mode"
                altAlt="OpenNetMeter main window, Summary tab, dark mode"
                showAlt={summaryDark}
              />
            </div>
            <LegendList items={summaryLegend} />
          </div>
        </div>
      </section>

      <section id="recording" className="scroll-mt-32 border-t border-slate-800 bg-slate-900 px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="02 / Capture a moment"
            title="Traffic Recording"
            intro="Press Record before a download, game or video call, then Stop to see exactly what each app used in between. A recording keeps running across reconnects and adapter switches."
          />
          <div className="grid items-start gap-8 lg:grid-cols-[1fr_320px]">
            <Shot
              shot={shots.recording}
              alt="OpenNetMeter traffic recording results, light mode"
            />
            <LegendList items={recordingLegend} />
          </div>
        </div>
      </section>

      <section id="history" className="scroll-mt-32 border-t border-slate-800 bg-slate-900 px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="03 / Looking back"
            title="History Tab"
            intro="Filter any date range and see exactly what each app used, per network profile — then export it."
          />
          <div className="grid items-start gap-8 lg:grid-cols-[1fr_320px]">
            <Shot
              shot={shots.history}
              alt="OpenNetMeter History tab, light mode"
            />
            <LegendList items={historyLegend} />
          </div>
        </div>
      </section>

      <section id="report" className="scroll-mt-32 border-t border-slate-800 bg-slate-900 px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="04 / Share it"
            title="HTML Report"
            intro="Export from History, Settings or a recording as a single offline HTML file. No scripts and no external requests, so it opens anywhere and is safe to share. It follows your light or dark theme and prints cleanly."
          />
          <div className="grid items-start gap-8 lg:grid-cols-[1fr_320px]">
            <div>
              <ThemeSwitch dark={reportDark} onChange={setReportDark} />
              <Shot
                shot={shots["html-report"]}
                alt="OpenNetMeter HTML usage report, light mode"
                altAlt="OpenNetMeter HTML usage report, dark mode"
                showAlt={reportDark}
              />
            </div>
            <LegendList items={reportLegend} />
          </div>
        </div>
      </section>

      <section id="settings" className="scroll-mt-32 border-t border-slate-800 bg-slate-900 px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="05 / Preferences"
            title="Settings Tab"
            intro="Tune how OpenNetMeter runs, what it watches, how it looks, and which language it speaks."
          />
          <div className="grid items-start gap-8 lg:grid-cols-[1fr_320px]">
            <Shot
              shot={shots.settings}
              alt="OpenNetMeter Settings tab, light mode"
              minWidth={560}
            />
            <LegendList items={settingsLegend} />
          </div>
        </div>
      </section>

      <section id="usage-limit" className="scroll-mt-32 border-t border-slate-800 bg-slate-900 px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="06 / Stay under your cap"
            title="Usage Limit"
            intro="Set a daily or monthly data limit for a network and get a Windows notification when you reach it, with an optional early warning. You find it at the bottom of the Settings tab. OpenNetMeter only tells you: traffic is never blocked."
          />
          <div className="grid items-start gap-8 lg:grid-cols-[1fr_320px]">
            <div className="min-w-0">
              <ThemeSwitch dark={limitDark} onChange={setLimitDark} />
              <Shot
                shot={shots["usage-limit"]}
                alt="OpenNetMeter usage limit settings with the early warning showing, light mode"
                altAlt="OpenNetMeter usage limit settings with the early warning showing, dark mode"
                showAlt={limitDark}
                minWidth={560}
              />
            </div>
            <LegendList items={usageLimitLegend} />
          </div>

          <h3 className="mb-2 mt-14 text-xl font-bold text-white">What you see when it triggers</h3>
          <p className="mb-6 max-w-3xl text-sm leading-relaxed text-slate-400">
            Real notifications from OpenNetMeter 0.17.0 with a 60 GB monthly limit, as Windows 10 draws them. Windows 11
            shows the same text in its own style.
          </p>
          <div className="grid items-start gap-8 lg:grid-cols-[1fr_320px]">
            <div className="min-w-0 rounded-xl bg-slate-800 p-5">
              <div className="grid items-start gap-6 sm:grid-cols-2">
                <Figure
                  shot={shots["limit-toast-warning"]}
                  label="Early warning"
                  alt="Windows notification from OpenNetMeter: Data usage at 80%, 48.43 GB of 60 GB used this month"
                />
                <Figure
                  shot={shots["limit-toast-reached"]}
                  label="Limit reached"
                  alt="Windows notification from OpenNetMeter: Data limit reached, 60.04 GB of 60 GB used this month"
                />
                <Figure
                  shot={shots["widget-limit-warning"]}
                  label="Mini widget, early warning"
                  alt="OpenNetMeter mini widget with an amber border"
                  scale={2}
                />
                <Figure
                  shot={shots["widget-limit-reached"]}
                  label="Mini widget, limit reached"
                  alt="OpenNetMeter mini widget with a red border"
                  scale={2}
                />
              </div>
            </div>
            <NoteList items={usageAlertNotes} />
          </div>
        </div>
      </section>

      <section id="taskbar-widget" className="scroll-mt-32 border-t border-slate-800 bg-slate-900 px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="07 / In the taskbar"
            title="Taskbar Widget"
            intro="The mini widget can sit inside the Windows taskbar, so live speeds are always in view without covering anything. New installs start this way; switch to the floating widget any time."
          />
          <div className="grid items-start gap-8 lg:grid-cols-[1fr_320px]">
            <div className="min-w-0">
              <ThemeSwitch dark={taskbarDark} onChange={setTaskbarDark} />
              <Shot
                shot={shots["taskbar-widget"]}
                alt="OpenNetMeter mini widget in the taskbar, light mode"
                altAlt="OpenNetMeter mini widget in the taskbar, dark mode"
                showAlt={taskbarDark}
                minWidth={300}
                maxWidth={402}
              />
              <div className="mt-6">
                <NoteList items={taskbarWidgetNotes} />
              </div>
            </div>
            <LegendList items={taskbarWidgetLegend} />
          </div>
        </div>
      </section>

      <section id="widget" className="scroll-mt-32 border-t border-slate-800 bg-slate-900 px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="08 / Always on top"
            title="Floating Widget"
            intro="Prefer a window? The mini widget can also float over everything else on your desktop, in either theme, and it hides while a full-screen app is showing."
          />
          <div className="grid items-start gap-8 lg:grid-cols-[1fr_320px]">
            <div>
              <ThemeSwitch dark={widgetDark} onChange={setWidgetDark} />
              <Shot
                shot={shots.widget}
                alt="OpenNetMeter mini widget, light mode"
                altAlt="OpenNetMeter mini widget, dark mode"
                showAlt={widgetDark}
                minWidth={300}
                maxWidth={480}
              />
              <div className="mt-6">
                <NoteList items={widgetNotes} />
              </div>
            </div>
            <LegendList items={widgetLegend} />
          </div>
        </div>
      </section>

      <section id="tray" className="scroll-mt-32 border-t border-slate-800 bg-slate-900 px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="09 / Background"
            title="System Tray"
            intro="Runs quietly in the background until you need it — right-click the tray icon for quick actions."
          />
          <div className="grid items-start gap-8 lg:grid-cols-[1fr_320px]">
            <Shot
              shot={shots["tray-menu"]}
              alt="OpenNetMeter tray icon and right-click menu, light mode"
              maxWidth={460}
            />
            <LegendList items={trayLegend} />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
