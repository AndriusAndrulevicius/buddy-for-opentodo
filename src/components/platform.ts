export const IS_MAC = /mac/i.test(navigator.platform);
export const IS_LINUX = /linux/i.test(navigator.platform);

export const MOD_KEY = IS_MAC ? "⌘" : "Ctrl";
export const ALT_KEY = IS_MAC ? "⌥" : "Alt";
