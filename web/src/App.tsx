import { Button, cn, Surface } from '@heroui/react';
import { useEffect, useRef, useState } from 'react';
import { selectOption, type NuiMessage, type OptionPath, type TargetOption } from './nui';
import { applyTheme } from './theme';

interface Entry {
  path: OptionPath;
  option: TargetOption;
}

const DEFAULT_ICON = 'fa-solid fa-circle-dot';

/** Accepts Font Awesome classes, and also a bare name such as `car`, like ox_lib does. */
const iconClass = (icon = DEFAULT_ICON) => (/\bfa-/.test(icon) ? icon : `fa-solid fa-${icon}`);

const toEntries = ({ options = {}, zones = [] }: Extract<NuiMessage, { event: 'setTarget' }>): Entry[] => {
  const entries: Entry[] = [];

  // Lua sends an empty table as an object or a list, so anything that is not a list has no options.
  for (const [type, list] of Object.entries(options))
    if (Array.isArray(list)) list.forEach((option, i) => entries.push({ path: [type, i + 1], option }));

  if (Array.isArray(zones))
    zones.forEach((list, zone) => {
      if (Array.isArray(list)) list.forEach((option, i) => entries.push({ path: ['zones', i + 1, zone + 1], option }));
    });

  // Hidden options are still counted above, because the game looks options up by their place.
  return entries.filter(({ option }) => option && !option.hide);
};

export const App = () => {
  const [visible, setVisible] = useState(false);
  const [entries, setEntries] = useState<Entry[] | null>(null);
  const [locked, setLocked] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const onMessage = ({ data }: MessageEvent<NuiMessage>) => {
      switch (data?.event) {
        case 'visible':
          if (data.theme) applyTheme(data.theme);
          setVisible(data.state);
          return setEntries(null);
        case 'leftTarget':
          return setEntries(null);
        case 'setTarget':
          return setEntries(toEntries(data));
        case 'setTheme':
          return applyTheme(data.theme);
      }
    };

    window.addEventListener('message', onMessage);
    return () => {
      window.removeEventListener('message', onMessage);
      clearTimeout(timer.current);
    };
  }, []);

  if (!visible) return null;

  const select = (path: OptionPath) => {
    // The game takes the cursor away after a click, which would leave the option stuck in its hover state.
    setLocked(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setLocked(false), 100);
    selectOption(path);
  };

  return (
    <>
      <i
        aria-hidden
        className={cn(
          'fa-solid fa-eye fixed top-1/2 left-1/2 -translate-1/2 text-2xl transition-colors [filter:drop-shadow(0_1px_2px_rgb(0_0_0/0.7))]',
          entries ? 'text-accent' : 'text-white/70'
        )}
      />
      {entries &&
        entries.length > 0 && (
          // The first option is level with the eye, where the cursor starts.
          <Surface
            className={cn(
              'ox-panel ox-options fixed top-[calc(50%-1.625rem)] left-[calc(50%+1.75rem)] flex max-h-[45vh] max-w-96 min-w-52 flex-col gap-1 overflow-y-auto rounded-2xl p-1.5 [scrollbar-width:none]',
              locked && 'pointer-events-none'
            )}
          >
            {entries.map(({ path, option }) => (
              <Button
                key={path.join('-')}
                variant="ghost"
                fullWidth
                onPress={() => select(path)}
                className={cn(
                  'group h-10 shrink-0 justify-start gap-3 rounded-xl px-3 text-sm font-medium hover:bg-accent hover:text-accent-foreground',
                  option.name === 'builtin:goback' && 'text-muted'
                )}
              >
                <i
                  aria-hidden
                  className={cn(
                    iconClass(option.icon),
                    'fa-fw text-base text-accent group-hover:text-accent-foreground'
                  )}
                  style={option.iconColor ? { color: option.iconColor } : undefined}
                />
                <span className="truncate">{option.label}</span>
              </Button>
            ))}
          </Surface>
        )}
    </>
  );
};
