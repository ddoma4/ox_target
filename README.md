# ox_target

A "third-eye" for FiveM: players look at people, vehicles, objects or places and pick what to do with them. The interface is rebuilt in [HeroUI](https://heroui.com).

This is a modified version of [overextended/ox_target](https://github.com/overextended/ox_target) 1.18.1. It isn't affiliated with or supported by Overextended, so please report problems with this version here and not to them.

## Screenshots

![Options of a vehicle](.github/screenshots/options.jpg)

## What's different

- **New interface.** The options sit in one rounded panel beside the eye, built with HeroUI and Tailwind CSS. Long lists scroll.
- **Shared theme.** Light or dark mode, accent colour, rounding and animation speed come from the theme the player saved in [ddoma4/ox_lib](https://github.com/ddoma4/ox_lib).
- **Matching zone dots.** The dot on a zone the player is looking at takes their accent colour, if they picked a custom one.
- **Nothing loaded from the internet.** Font Awesome Free and the fonts are bundled.

How options are registered, found and run is unchanged. Scripts made for the original should work as they are, and its [documentation](https://overextended.dev/ox_target) still applies.

## Requirements

- [ddoma4/ox_lib](https://github.com/ddoma4/ox_lib). The original ox_lib (3.30.0 or newer) also works, but then players can't choose a theme.

## Installation

1. Download the zip from the [latest release](https://github.com/ddoma4/ox_target/releases/latest). It's ready to use, with nothing to build.
2. Unzip it into your server's `resources` folder.
3. Add the lines below to `server.cfg`.

The resource folder must be named `ox_target`.

```cfg
ensure ox_lib
ensure ox_target
```

If you use a framework, start it before ox_target. If you use ox_inventory, start it after.

## Using it

Hold **Left Alt** and look at something. When the eye takes the accent colour, left-click to get the cursor and pick an option. Players can change the key in the game's key bindings.

Options limited to a job or group need ox_core, ESX, Qbox or ND Core. Without one of these, those limits are ignored and everyone sees the options.

## Settings

Put these above `ensure ox_target`.

| Setting | Default | What it does |
| --- | --- | --- |
| `setr ox_target:toggleHotkey 1` | `0` | Press the key once to turn targeting on or off, instead of holding it |
| `setr ox_target:defaultHotkey "LMENU"` | `LMENU` | The key for players who haven't changed it (`LMENU` is Left Alt) |
| `setr ox_target:leftClick 0` | `1` | Uses the right mouse button instead of the left to get the cursor |
| `setr ox_target:drawSprite 0` | `24` | How many zone dots to draw at once; `0` turns them off |
| `setr ox_target:defaults 0` | `1` | Turns off the built-in options for vehicle doors |
| `setr ox_target:debug 1` | `0` | Adds test options and outlines what you look at |

Icons can be Font Awesome classes such as `fa-solid fa-car`, or just a name such as `car`. Icons from Font Awesome Pro aren't included.

## Building from source

The built interface isn't stored in this repository. You need [Bun](https://bun.sh) to build it:

```sh
git clone https://github.com/ddoma4/ox_target.git
cd ox_target/web
bun install
bun run build
```

The Lua code needs no building. `bun start` opens the interface in a browser with sample data. Add `?view=menu`, `?view=many` or `?view=idle` to the address for other states, and `mode=light` or `accent=teal` for other themes. `bun run format` formats the code.

## Licence

[MIT](./LICENSE), like the original. Copyright of the original work belongs to Overextended.
