export type OS = "mac" | "windows" | "linux";

export type Shortcut = {
  label: string;
  /** Key tokens, rendered as separate <kbd> elements. */
  mac: string[];
  windows: string[];
  linux?: string[];
  note?: string;
};

export type ShortcutGroup = {
  title: string;
  blurb: string;
  items: Shortcut[];
};

/**
 * Accelerators mirror the native menu defined in the desktop app
 * (`src-tauri/src/lib.rs`). `CmdOrCtrl` resolves to ⌘ on macOS and Ctrl
 * elsewhere; `Alt` resolves to ⌥ on macOS.
 */
export const shortcutGroups: ShortcutGroup[] = [
  {
    title: "Running a workflow",
    blurb: "The ones you will use every session.",
    items: [
      { label: "Run analysis", mac: ["⌘", "R"], windows: ["Ctrl", "R"] },
      {
        label: "Run for evidence",
        mac: ["⌘", "⇧", "R"],
        windows: ["Ctrl", "Shift", "R"],
        note: "Runs every step from the source files and seals a record of the run.",
      },
      { label: "Stop a run in progress", mac: ["⌘", "."], windows: ["Ctrl", "."] },
      {
        label: "Validate without running",
        mac: ["⌘", "⇧", "V"],
        windows: ["Ctrl", "Shift", "V"],
        note: "Parses the script and reports problems without executing it.",
      },
    ],
  },
  {
    title: "Navigating",
    blurb:
      "The command palette covers every action in this table, so it is the only one you strictly need to remember.",
    items: [
      {
        label: "Command palette",
        mac: ["⌘", "⇧", "P"],
        windows: ["Ctrl", "Shift", "P"],
      },
      { label: "Go to file", mac: ["⌘", "P"], windows: ["Ctrl", "P"] },
      { label: "Toggle sidebar", mac: ["⌘", "B"], windows: ["Ctrl", "B"] },
      { label: "Script mode", mac: ["⌘", "E"], windows: ["Ctrl", "E"], note: "Switches the analysis between the tool forms and its script." },
      { label: "Toggle steps pane", mac: ["⌘", "⇧", "B"], windows: ["Ctrl", "Shift", "B"] },
      {
        label: "Toggle step result pane",
        mac: ["⌘", "⌥", "B"],
        windows: ["Ctrl", "Alt", "B"],
      },
      { label: "Toggle proof pane", mac: ["⌘", "⇧", "E"], windows: ["Ctrl", "Shift", "E"] },
      { label: "Toggle results and console", mac: ["⌘", "J"], windows: ["Ctrl", "J"] },
      { label: "Close a dialog or modal", mac: ["Esc"], windows: ["Esc"] },
    ],
  },
  {
    title: "Files and projects",
    blurb: "These come from the File menu.",
    items: [
      { label: "New file", mac: ["⌘", "N"], windows: ["Ctrl", "N"] },
      { label: "New analysis", mac: ["⌘", "⌥", "N"], windows: ["Ctrl", "Alt", "N"] },
      {
        label: "New project",
        mac: ["⌘", "⇧", "N"],
        windows: ["Ctrl", "Shift", "N"],
      },
      { label: "Open file", mac: ["⌘", "O"], windows: ["Ctrl", "O"] },
      {
        label: "Open project",
        mac: ["⌘", "⇧", "O"],
        windows: ["Ctrl", "Shift", "O"],
      },
      { label: "Save", mac: ["⌘", "S"], windows: ["Ctrl", "S"] },
      {
        label: "Save as",
        mac: ["⌘", "⇧", "S"],
        windows: ["Ctrl", "Shift", "S"],
      },
      {
        label: "Close editor",
        mac: ["⌘", "W"],
        windows: ["Ctrl", "W"],
        note: "Prompts first if the file has unsaved changes.",
      },
    ],
  },
  {
    title: "Editing",
    blurb:
      "Standard system bindings, handled by the OS rather than the app — they behave the way they do everywhere else.",
    items: [
      { label: "Undo", mac: ["⌘", "Z"], windows: ["Ctrl", "Z"], note: "In a text field, undoes typing; elsewhere, the last step change." },
      { label: "Undo step change", mac: ["⌘", "⌥", "Z"], windows: ["Ctrl", "Alt", "Z"] },
      { label: "Redo step change", mac: ["⌘", "⌥", "⇧", "Z"], windows: ["Ctrl", "Alt", "Shift", "Z"] },
      {
        label: "Redo",
        mac: ["⌘", "⇧", "Z"],
        windows: ["Ctrl", "Y"],
        linux: ["Ctrl", "Shift", "Z"],
      },
      { label: "Cut", mac: ["⌘", "X"], windows: ["Ctrl", "X"] },
      { label: "Copy", mac: ["⌘", "C"], windows: ["Ctrl", "C"] },
      { label: "Paste", mac: ["⌘", "V"], windows: ["Ctrl", "V"] },
      { label: "Select all", mac: ["⌘", "A"], windows: ["Ctrl", "A"] },
      {
        label: "Find and replace",
        mac: ["⌘", "F"],
        windows: ["Ctrl", "F"],
        note: "Opens the editor's search panel.",
      },
    ],
  },
  {
    title: "Application",
    blurb: "Where Settings lives differs by platform.",
    items: [
      {
        label: "Settings",
        mac: ["⌘", ","],
        windows: ["Ctrl", ","],
        note: "Under the VeraTracer Desktop menu on macOS; under Edit on Windows and Linux.",
      },
    ],
  },
];

export const osLabel: Record<OS, string> = {
  mac: "macOS",
  windows: "Windows",
  linux: "Linux",
};

/** Linux falls back to the Windows binding unless it overrides one. */
export function keysFor(shortcut: Shortcut, os: OS): string[] {
  if (os === "mac") return shortcut.mac;
  if (os === "linux") return shortcut.linux ?? shortcut.windows;
  return shortcut.windows;
}
