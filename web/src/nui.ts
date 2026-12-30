import type { Theme } from './theme';

/** What the game sends for one option. Everything else in it is for the game only. */
export interface TargetOption {
  label: string;
  name?: string;
  icon?: string;
  iconColor?: string;
  hide?: boolean;
}

export type NuiMessage =
  | { event: 'visible'; state: boolean; theme?: Theme }
  | { event: 'leftTarget' }
  | { event: 'setTarget'; options?: Record<string, TargetOption[]>; zones?: TargetOption[][] }
  | { event: 'setTheme'; theme: Theme };

/** Where the game finds an option again: its group, its place in it and the zone it belongs to, all counted from 1. */
export type OptionPath = [type: string, id: number, zone?: number];

declare global {
  interface Window {
    GetParentResourceName?: () => string;
  }
}

export const selectOption = (path: OptionPath) => {
  // Not in the game, but in a browser during development.
  if (!window.GetParentResourceName) return console.log('select', JSON.stringify(path));

  void fetch(`https://${window.GetParentResourceName()}/select`, {
    method: 'post',
    headers: { 'Content-Type': 'application/json; charset=UTF-8' },
    body: JSON.stringify(path),
  });
};
