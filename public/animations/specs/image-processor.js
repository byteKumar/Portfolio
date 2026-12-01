// Grid cells stand for pixels. Right half of each grid = the part a split view changes.
const RIGHT = Array.from({length: 144}, (_, i) => i).filter(i => i % 16 >= 8);
const PRIGHT = Array.from({length: 60}, (_, i) => i).filter(i => i % 12 >= 6);

Player.run({
  title: "Java MVC image manipulation app",
  intro: "Follow one blur from a click in the Swing GUI, through the controller, the Factory and the Command object, across every pixel of the model, and back to the preview. Then the same operations run from the console and from script files.",
  back: {href: "/stories/image-processor", label: "Back to the deep dive"},
  legend: [["client", "Views"], ["server", "Controller"], ["ai", "Operations"], ["db", "Model"], ["muted", "Image files"], ["tok", "Commands moving"]],
  note: "Commands, script lines, button labels, pixel values and the histogram bars are illustrations. Grid cells stand for pixels.",
  world: [
    {t: "box", id: "n-cli", x: 40, y: 110, w: 340, h: 160, c: "client", title: "ImageConsoleView", sub: "text view · interactive mode", lines: [{text: "> _", id: "cli0"}, {text: "", id: "cli1"}, {text: "", id: "cli2"}]},
    {t: "box", id: "n-script", x: 40, y: 310, w: 340, h: 190, c: "client", title: "Script file", sub: "passed as a command-line argument", lines: [{text: "load …", id: "sc0"}, {text: "blur …", id: "sc1"}, {text: "sepia …", id: "sc2"}, {text: "(a mistyped line)", id: "sc3"}]},
    {t: "box", id: "n-gui", x: 40, y: 540, w: 340, h: 300, c: "client", big: true, title: "ImageProcessorGUI", sub: "Swing · buttons, inputs, preview", lines: [{text: "[Load] [Blur] [Sepia] [Save] …", id: "g0"}, {text: "preview: no image yet", id: "g1"}], children: [
      {t: "grid", id: "prev", x: 62, y: 690, cols: 12, rows: 5, size: 22, gap: 4}
    ]},

    {t: "box", id: "n-parser", x: 420, y: 110, w: 620, h: 190, c: "server", big: true, title: "ImageCommandParser", sub: "Controller · parses and validates each command", lines: [{text: "command: —", id: "pa0"}, {text: "image: —", id: "pa1"}, {text: "check: —", id: "pa2"}]},
    {t: "box", id: "n-factory", x: 420, y: 340, w: 290, h: 160, c: "server", title: "Factory", sub: "creates the operation object", lines: [{text: "—", id: "fa0"}]},
    {t: "box", id: "n-command", x: 750, y: 340, w: 290, h: 160, c: "server", title: "MatrixImageCommand", sub: "Command · runs the operation", lines: [{text: "idle", id: "co0"}, {text: "", id: "co1"}]},
    {t: "box", id: "n-ops", x: 420, y: 540, w: 620, h: 300, c: "ai", big: true, title: "Operations", sub: "Strategy · swappable · 20+ in all", lines: [
      "basic: load, save, flip (horizontal,", "vertical), brightness + or −,", "red, green, blue, value, luma,", "intensity, RGB split / combine",
      "filters: blur, sharpen, sepia", "advanced: Haar compression, histogram,", "color correction, levels,", "split view, downscale, mask"]},

    {t: "box", id: "n-model", x: 1080, y: 70, w: 480, h: 560, c: "db", dashed: true, title: "Model", sub: "image data and pixel math", children: [
      {t: "box", id: "n-matrix", x: 1100, y: 130, w: 440, h: 320, c: "db", title: "MatrixImage", sub: "the image as a matrix of pixels", children: [
        {t: "grid", id: "img", x: 1120, y: 190, cols: 16, rows: 9, size: 22, gap: 3},
        {t: "text", x: 1120, y: 435, text: "each cell stands for a pixel", cls: "t2s"}
      ]},
      {t: "box", id: "n-pixel", x: 1100, y: 470, w: 440, h: 140, c: "db", title: "ImagePixel", sub: "red, green, blue for one pixel", lines: [{text: "r 200 · g 150 · b 100", id: "px0"}, {text: "", id: "px1"}]}
    ]},
    {t: "cyl", id: "n-files", x: 1120, y: 670, w: 400, h: 180, c: "muted", title: "Image files", sub: "load and save · path checked"},
    {t: "text", id: "fi0", x: 1320, y: 808, text: "", cls: "tm", anchor: "middle"},

    {t: "wire", id: "w-cli", pts: [[380, 190], [420, 190]]},
    {t: "wire", id: "w-script", pts: [[380, 405], [395, 405], [395, 250], [420, 250]]},
    {t: "wire", id: "w-gui", pts: [[380, 600], [408, 600], [408, 275], [420, 275]]},
    {t: "wire", id: "w-pf", pts: [[565, 300], [565, 340]]},
    {t: "wire", id: "w-fc", pts: [[710, 420], [750, 420]]},
    {t: "wire", id: "w-cops", pts: [[895, 500], [895, 540]]},
    {t: "wire", id: "w-cmx", pts: [[1040, 400], [1100, 400]]},
    {t: "wire", id: "w-opx", pts: [[1040, 700], [1065, 700], [1065, 540], [1100, 540]]},
    {t: "wire", id: "w-files", pts: [[1520, 760], [1550, 760], [1550, 290], [1540, 290]]},
    {t: "path", id: "p-trip", pts: [[210, 660], [380, 600], [408, 600], [408, 275], [565, 240], [565, 420], [895, 420], [1100, 400], [1320, 300], [1320, 540], [1320, 300], [1100, 400], [895, 420], [730, 240], [408, 275], [408, 600], [210, 760]]},

    {t: "panel", id: "o-color", x: 420, y: 70, w: 1140, h: 400, c: "ai", big: true, title: "Histogram and color correction", sub: "one bar per channel: where its histogram peaks (illustrative)", children: [
      {t: "bar", id: "hR", x: 460, y: 190, w: 900, h: 22, c: "bad", label: "red channel peak"},
      {t: "bar", id: "hG", x: 460, y: 262, w: 900, h: 22, c: "db", label: "green channel peak"},
      {t: "bar", id: "hB", x: 460, y: 334, w: 900, h: 22, c: "client", label: "blue channel peak"},
      {t: "text", id: "hX", x: 460, y: 405, text: "", cls: "t1b", size: 30, c: "tok"},
      {t: "text", x: 460, y: 445, text: "levels then remaps values along a quadratic curve", cls: "t3"}
    ]},

    {t: "token", id: "tk-load", label: "Load"},
    {t: "token", id: "tk-read", label: "read"},
    {t: "token", id: "tk-blur", label: "Blur"},
    {t: "token", id: "tk-parsed", label: "blur, validated"},
    {t: "token", id: "tk-op", label: "blur operation"},
    {t: "token", id: "tk-run", label: "run blur"},
    {t: "token", id: "tk-refresh", label: "refresh the view", k: "fix"},
    {t: "token", id: "tk-save", label: "save"},
    {t: "token", id: "tk-typed", label: "typed command"},
    {t: "token", id: "tk-l1", label: "line 1"},
    {t: "token", id: "tk-l2", label: "line 2"},
    {t: "token", id: "tk-l3", label: "line 3"},
    {t: "token", id: "tk-bad", label: "bad command → error", k: "bad"},
    {t: "token", id: "tk-flip", label: "flip"},
    {t: "token", id: "tk-bright", label: "brighten +10"},
    {t: "token", id: "tk-split", label: "sepia, split view"},
    {t: "token", id: "tk-haar", label: "Haar compression"},
    {t: "token", id: "tk-down", label: "downscale"},
    {t: "token", id: "tk-trip", label: "blur"}
  ],
  shots: {left: [560, 470, 1300], ctrl: [730, 310, 1000], model: [1250, 380, 1000], ops: [990, 600, 1200], color: [990, 270, 1200]},
  chapters: ["What it is", "One blur, end to end", "Console and scripts", "Filters and color", "Advanced features", "Design and lessons", "The whole trip"],
  beats: [
    {c: 0, shot: "wide",
     cap: "I built an image manipulation application in Java with an MVC design. It runs 20+ operations, from load, flip and brightness to blur, sepia, Haar wavelet compression and histogram-based color correction, and it takes commands from a console, a script file or a Swing GUI.",
     ins: {t: "The project", l: ["Java, Swing", "MVC: model, view, controller", "Strategy, Factory, Command patterns", "JUnit, test-driven development", "", "20+ image operations", "3 ways in: console, script file, GUI"]}},
    {c: 0, fx: [{f: "cycle", ids: ["n-cli", "n-gui", "n-parser", "n-command", "n-matrix", "n-pixel"]}],
     cap: "The class diagram splits it three ways. The views, ImageConsoleView and ImageProcessorGUI, take input and show results. The controller, ImageCommandParser and MatrixImageCommand, turns input into work. The model, MatrixImage and ImagePixel, holds the image and does the pixel math.",
     ins: {t: "MVC", l: ["Model       MatrixImage, ImagePixel", "View        ImageConsoleView,", "            ImageProcessorGUI", "Controller  ImageCommandParser,", "            MatrixImageCommand"]}},

    {c: 1, shot: "wide", lit: ["n-gui", "n-files", "n-matrix"], set: {text: {pa0: "command: load", pa2: "check: file path valid", g1: "preview: loaded image"}},
     tok: [{k: "tk-load", p: "w-gui", w: [0.05, 0.3], show: [0, 0.35]}, {k: "tk-read", p: "w-files", w: [0.4, 0.7], show: [0.38, 1]}], fx: [{f: "type", id: "fi0", text: "read into a MatrixImage", a: 0.4, b: 0.55}, {f: "cells", id: "img", mode: "fill", c: "db", a: 0.5, b: 0.85}, {f: "cells", id: "prev", mode: "fill", c: "db", a: 0.8, b: 0.95}],
     cap: "I follow one operation through, a blur started from the GUI. First an image is loaded: the load operation checks the file path, then reads the file into a MatrixImage. ImagePixel manages each pixel's red, green and blue values.",
     ins: {t: "Load", l: ["GUI      Load button", "parser   command: load", "check    the file path is valid", "model    file → MatrixImage", "pixels   ImagePixel: red, green, blue"], hl: [[0.4, 2, "ok"]]}},
    {c: 1, shot: "ctrl", lit: ["n-parser", "n-factory", "n-command"], set: {text: {pa0: "command: blur", pa1: "image: the loaded image", pa2: "check: valid", fa0: "blur → a blur operation", co0: "ready: blur"}},
     tok: [{k: "tk-blur", p: "w-gui", w: [0.03, 0.25], show: [0, 0.3]}, {k: "tk-parsed", p: "w-pf", w: [0.32, 0.5], show: [0.3, 0.58]}, {k: "tk-op", p: "w-fc", w: [0.6, 0.8], show: [0.58, 1]}],
     cap: "Pressing Blur sends the command to the controller. ImageCommandParser reads it and validates it. Operation objects come from a Factory, and MatrixImageCommand wraps the blur as a command, ready to run on the image.",
     ins: {t: "Controller", l: ["ImageCommandParser", "  reads the command, validates it", "Factory", "  creates the operation object", "MatrixImageCommand  (Command)", "  runs it on a MatrixImage", "", "one parser for 20+ operations"]}},
    {c: 1, shot: "model", lit: ["n-command", "n-matrix", "n-pixel"], set: {text: {co0: "running: blur", px0: "pixel = weighted sum of", px1: "itself and its neighbours"}},
     tok: [{k: "tk-run", p: "w-cmx", w: [0.03, 0.2], show: [0, 0.25]}], fx: [{f: "cells", id: "img", mode: "fill", c: "ai", a: 0.25, b: 0.95}],
     cap: "MatrixImageCommand runs the blur on the MatrixImage. Blur is a kernel convolution: each new pixel is a weighted sum of the pixel and its neighbours, channel by channel. The kernel slides across every pixel of the matrix.",
     ins: {t: "Kernel convolution", l: ["for every pixel:", "  new value = weighted sum of the", "  pixel and its neighbours", "  (red, green, blue separately)", "", "blur     a smoothing kernel", "sharpen  an edge-detection kernel"]}},
    {c: 1, shot: "wide", lit: ["n-gui", "n-files"], set: {text: {co0: "done: blur", g1: "preview: blurred image", pa0: "command: save", pa2: "check: file path valid", px0: "r 200 · g 150 · b 100", px1: ""}},
     tok: [{k: "tk-refresh", p: "w-gui", w: [0.1, 0.45], rev: true, show: [0, 0.5]}, {k: "tk-save", p: "w-files", w: [0.55, 0.85], rev: true, show: [0.53, 1]}], fx: [{f: "cells", id: "prev", mode: "fill", c: "ai", a: 0.3, b: 0.55}, {f: "type", id: "fi0", text: "blurred image saved", a: 0.8, b: 0.92}],
     cap: "When the command finishes, the controller tells the view to refresh, and the GUI's preview shows the blurred image right away. Save then writes it back to a file, with the path checked again.",
     ins: {t: "Back to the view", l: ["command done → controller", "controller → view: refresh", "GUI preview shows the result", "", "save → file, path validated"], hl: [[0.4, 2, "ok"]]}},

    {c: 2, shot: "left", lit: ["n-cli", "n-parser"], set: {text: {cli0: "> blur …", cli1: "  done", pa0: "command: blur"}},
     tok: [{k: "tk-typed", p: "w-cli", w: [0.2, 0.55], show: [0.18, 1]}], fx: [{f: "type", id: "cli0", text: "> blur …", a: 0.05, b: 0.18}, {f: "type", id: "cli1", text: "  done", a: 0.7, b: 0.75}],
     cap: "The same operations also run as text. ImageConsoleView has an interactive mode: I type a command, it goes to the same controller, and the console reports back.",
     ins: {t: "Interactive mode", l: ["type a command", "→ ImageCommandParser", "→ MatrixImageCommand runs it", "→ the console reports back"]}},
    {c: 2, lit: ["n-script", "n-parser"], set: {text: {sc0: "load … → ok", sc1: "blur … → ok", sc2: "sepia … → ok", sc3: "(a mistyped line) → error"}},
     tok: [{k: "tk-l1", p: "w-script", w: [0.05, 0.25], show: [0, 0.28]}, {k: "tk-l2", p: "w-script", w: [0.27, 0.47], show: [0.27, 0.5]}, {k: "tk-l3", p: "w-script", w: [0.49, 0.69], show: [0.49, 0.72]}, {k: "tk-bad", p: "w-script", w: [0.71, 0.88], show: [0.69, 1]}],
     cap: "A script file runs a batch. Its path is passed as a command-line argument, and the parser runs it line by line. Each command is validated first, so a bad line is reported as an error.",
     ins: {t: "Script mode", l: ["program <script file>", "  → read it line by line", "  → validate each command", "  → run it", "", "a bad command → an error message"], hl: [[0.8, 5, "bad"]]}},

    {c: 3, shot: "ops", lit: ["n-ops", "n-pixel"], set: {text: {px0: "r 200 · g 150 · b 100", px1: "brighten +10 → 210, 160, 110"}},
     tok: [{k: "tk-flip", p: "w-cmx", w: [0.1, 0.4], show: [0, 0.45]}, {k: "tk-bright", p: "w-opx", w: [0.5, 0.8], show: [0.48, 1]}],
     cap: "The basic operations: horizontal and vertical flips, brightness up or down by an increment, and extracting the red, green, blue, value, luma or intensity component. RGB split makes one image per channel, and combine joins three channels back into one.",
     ins: {t: "Basic operations", l: ["flip        horizontal, vertical", "brightness  + or − an increment", "components  red, green, blue,", "            value, luma, intensity", "RGB split   one image per channel", "combine     three channels → one", "", "example: brighten +10 on one pixel"]}},
    {c: 3, shot: "wide", lit: ["n-matrix", "n-gui"], set: {text: {g1: "preview: split view", co0: "done: sepia, split view", px1: "", pa0: "command: sepia, split view", fa0: "sepia → a sepia operation"}},
     tok: [{k: "tk-split", p: "w-cmx", w: [0.1, 0.4]}], fx: [{f: "cells", id: "img", mode: "set", idx: RIGHT, c: "ai", a: 0.4}, {f: "cells", id: "prev", mode: "set", idx: PRIGHT, c: "ai", a: 0.5}],
     cap: "Sharpen uses an edge-detection kernel, and sepia is a color transformation. Split view applies blur, sharpen, sepia, greyscale, color correction or levels adjustment to part of the image, so the original and the result sit side by side.",
     ins: {t: "Filters + split view", l: ["sharpen  edge-detection kernel", "sepia    color transformation", "", "split view, for comparison:", "  blur, sharpen, sepia, greyscale,", "  color correction, levels"]}},

    {c: 4, shot: "color", show: ["o-color"], fx: [{f: "bar", id: "hR", from: 0.66, to: 0.5, a: 0.45, b: 0.8}, {f: "bar", id: "hG", from: 0.52, to: 0.5, a: 0.45, b: 0.8}, {f: "bar", id: "hB", from: 0.34, to: 0.5, a: 0.45, b: 0.8}, {f: "type", id: "hX", text: "peaks aligned", a: 0.82, b: 0.9}],
     cap: "For color work it generates a histogram for each RGB channel. Color correction finds the peak of each channel's histogram and aligns the peaks. Levels adjustment then remaps values along a quadratic curve.",
     ins: {t: "Histogram + color", l: ["histogram   one per channel:", "            red, green, blue", "correction  align the channels'", "            histogram peaks", "levels      remap on a quadratic curve"], hl: [[0.8, 2, "ok"]]}},
    {c: 4, shot: "model", lit: ["n-command", "n-matrix"], set: {text: {co0: "done: Haar compression", co1: "done: downscale", pa0: "command: compress, downscale", fa0: "each → its own operation"}},
     tok: [{k: "tk-haar", p: "w-cmx", w: [0.1, 0.4], show: [0, 0.45]}, {k: "tk-down", p: "w-cmx", w: [0.5, 0.8], show: [0.48, 1]}], fx: [{f: "type", id: "co1", text: "done: downscale", a: 0.8, b: 0.88}],
     cap: "Compression uses the Haar wavelet transform. Downscale resizes an image, and it can also generate a mask image. Each of these is one more operation behind the same parser, so adding one leaves the existing code alone.",
     ins: {t: "More operations", l: ["Haar wavelet transform  compression", "downscale               resize", "mask                    mask image", "", "each one: another operation behind", "the same parser"]}},

    {c: 5, shot: "wide", fx: [{f: "seq", ids: ["n-command", "n-ops", "n-factory", "n-parser"], a: 0.1, b: 0.85, keep: false}],
     cap: "The patterns keep it extensible. Command wraps each operation as an object, which is also what lets script files run. Strategy lets operations be swapped without changing the code that calls them. Factory simplifies creating them. A new operation joins without edits to existing code.",
     ins: {t: "Why the patterns", l: ["Command   operations as objects,", "          which enables scripts", "Strategy  swap an operation, the caller", "          stays the same", "Factory   simpler creation", "MVC       new operations, no edits to", "          existing code"]}},
    {c: 5, lit: ["n-matrix", "n-gui", "n-pixel"],
     cap: "Building it taught me pixel manipulation, kernel convolution and wavelet transforms, event-driven GUI work in Swing, and MVC with a real separation of concerns. I wrote JUnit tests as I went, following test-driven development.",
     ins: {t: "What I learned", l: ["pixels, kernels, wavelet transforms", "Swing and event-driven programming", "MVC with separated concerns", "Strategy, Factory, Command in practice", "JUnit tests, written test-first (TDD)"]}},

    {c: 6, shot: "wide", fx: [{f: "trip", path: "p-trip", token: "tk-trip", anchors: [["n-gui", [210, 700]], ["n-parser", [730, 220]], ["n-factory", [565, 420]], ["n-command", [895, 420]], ["n-matrix", [1320, 300]], ["n-pixel", [1320, 540]]]}], dur: 15,
     cap: "The whole trip: a Blur click in the GUI reaches ImageCommandParser, which validates it. A Factory creates the operation, MatrixImageCommand runs it on the MatrixImage, the kernel works through every pixel, and the controller has the view refresh its preview.",
     ins: {t: "End to end", all: true, l: ["1  Blur in ImageProcessorGUI", "2  ImageCommandParser validates", "3  Factory creates the operation", "4  MatrixImageCommand runs it", "5  kernel convolution, every pixel", "6  the view refreshes the preview"], hl: [[0.05, 0], [0.22, 1], [0.32, 2], [0.42, 3], [0.55, 4], [0.85, 5]]}},
    {c: 6, lit: ["n-model"],
     cap: "In one sentence: a Java MVC image editor with 20+ operations, including kernel filters, Haar wavelet compression and histogram-based color correction, run from a console, a script file or a Swing GUI, and kept extensible with the Command, Strategy and Factory patterns.",
     ins: {t: "In 30 seconds", all: true, l: ["“A Java image editor built on MVC. Views", "(console and Swing GUI) send commands to", "ImageCommandParser; MatrixImageCommand", "runs operations on the model, MatrixImage", "and ImagePixel. 20+ operations, from", "flips and kernel filters to Haar", "compression and color correction, plus", "script files for batches.”"]}}
  ]
});
