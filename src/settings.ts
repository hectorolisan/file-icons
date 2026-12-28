export const defaults = { github: true, gitlab: true, bitbucket: true, folders: true, mono: false };

export type Settings = typeof defaults;

export const loadSettings = () => chrome.storage.sync.get<Settings>(defaults);
