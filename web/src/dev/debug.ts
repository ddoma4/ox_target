// Sample data for `bun start`: ?view=idle, menu or many, with ?mode=light, ?accent=teal and ?blur=12.
import type { NuiMessage, TargetOption } from '../nui';

const params = new URLSearchParams(location.search);
const view = params.get('view');
const send = (message: NuiMessage) => window.postMessage(message, '*');

const vehicle: TargetOption[] = [
  { label: 'Toggle front driver door', icon: 'fa-solid fa-car-side' },
  { label: 'Hidden option', icon: 'fa-solid fa-ban', hide: true },
  { label: 'Toggle trunk', icon: 'fa-solid fa-truck-ramp-box' },
  { label: 'Search the vehicle', icon: 'fas fa-magnifying-glass', iconColor: '#f59f00' },
];
const back: TargetOption = { label: 'Go back', name: 'builtin:goback', icon: 'fa-solid fa-circle-chevron-left' };

setTimeout(() => {
  send({
    event: 'visible',
    state: true,
    theme: {
      mode: params.get('mode') === 'light' ? 'light' : 'dark',
      accent: params.get('accent') ?? undefined,
      blur: Number(params.get('blur') ?? 0),
    },
  });

  if (view === 'idle') return;

  send({
    event: 'setTarget',
    options:
      view === 'menu'
        ? { __global: [back, { label: 'Kesztyűtartó átkutatása egy nagyon hosszú felirattal', icon: 'box-open' }] }
        : view === 'many'
          ? { globalTarget: Array.from({ length: 20 }, (_, i) => ({ label: `Option ${i + 1}`, icon: 'star' })) }
          : { __global: [], globalTarget: vehicle },
    zones: view ? [] : [[{ label: 'Open shop', icon: 'fa-solid fa-cart-shopping' }]],
  });
}, 200);
