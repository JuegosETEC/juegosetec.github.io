---
title: Console commands
order: 2
status: published
---

| Command | Description | Usage |
| --- | --- | --- |
| `cd` | Change directory. | ` cd cd / cd ..` |
| `cls` | Clear console screen. | `cls` |
| `config` | Edit system configuration cartridge. Use `reset` param to reset current configuration. Use `default` to edit default cart template. | `config [reset default]` |
| `del` | Delete from the filesystem. | `del ` |
| `demo` | Install demo carts to the current directory. | `demo` |
| `dir` | Show list of local files. | `dir` |
| `edit` | Open cart editors (Hotkey: ESC or F1). | `edit` |
| `eval` | Run provided code within the console, useful for debugging and testing. Tips - Use trace() to log the results. Eg: eval trace(2+2) - The virtual machine should be launched first by running a cart; otherwise it will output an empty string. | `eval` |
| `exit` | Exit the application (Hotkey: CTRL+Q). | `exit` |
| `export` | Export cart to HTML, native build (win linux linuxarm mac macintel), export sprites/map/... as a .png image or export sfx and music to .wav files. | ` export [win linux linuxarm mac macintel html binary map tiles sprites mapimg screen sfx music help ] [bank=0 vbank=0 id=0 ]` |
| `folder` | Open working directory in OS. | `folder` |
| `help` | Show help info about commands/api/... | `help [ version welcome spec ram vram commands api keys buttons startup hotkeys terms license]` |
| `import` | Import code/sprites/map/... from an external file. While importing images, colors are merged to the closest color of the palette. | ` import [binary tiles sprites map code screen ] [bank=0 x=0 y=0 w=0 h=0 vbank=0 bpp=0 ]` |
| `load` | Load cartridge from the local filesystem(there's no need to type the .tic extension). You can also load just the section (sprites, map, screen etc)from another cart. | `load [code tiles sprites map sfx music palette flags screen]` |
| `menu` | Show menu where you can setup video, sound and input options. | `menu` |
| `mkdir` | Make a directory. | `mkdir ` |
| `new` | Creates a new `Hello World` cartridge. | `new ` |
| `resume` | Resume last run cart / project. Reload game code first if given reload as an argument. | `resume [reload]` |
| `run` | Run current cart / project (Hotkey: CTRL+R). | `run` |
| `save` | Save cartridge to the local filesystem (Hotkey: CTRL+S), use .lua .rb .js .moon .yue .fnl .scm .nut .wren .wasmp .janet .py .ms .gravity cart extension to save it in text format (PRO feature). Use .png file extension to save it as a png cart. | `save ` |
| `surf` | Open carts browser. | `surf` |
