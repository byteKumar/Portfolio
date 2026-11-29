const story = {
  slug: "eyeline",
  kind: "app",
  title: "EyeLine: a teleprompter in the MacBook notch",
  summary:
    "A macOS menu bar teleprompter that hangs from the notch under the camera, stays out of screen shares, and paces itself to your voice.",
  role: "Solo project",
  period: "Nov 2026",
  links: [
    { label: "Live site", href: "https://eyeline.bytekumar.com/" },
    { label: "GitHub", href: "https://github.com/byteKumar/EyeLine" },
  ],
  stack: ["Swift 5.9", "SwiftUI", "AppKit", "AVFoundation", "Combine", "Swift Testing", "GitHub Actions", "GitHub Pages"],
  pitch:
    "When you read a script on a video call, your eyes drift away from the camera and people notice. I built EyeLine, a macOS teleprompter that grows out of the MacBook notch, right under the lens, and asks macOS to keep its window out of screen shares, screenshots and recordings. A microphone loudness meter drives a warm glow that rises while you speak, and it can pause the scroll when you stop. It ships as a 790 KB universal app for macOS 14 and later, with the math in a unit-tested core and a GitHub Actions pipeline that publishes a DMG on every version tag.",
  numbers: [
    { value: "790 KB", label: "universal download (Apple silicon and Intel), macOS 14 or later" },
    { value: "14", label: "Swift Testing unit tests on the pure math core" },
    { value: "60 Hz", label: "scroll timer; mic level read from 1,024-frame buffers" },
    { value: "-50 to -12 dB", label: "loudness window mapped onto a 0 to 1 voice level" },
  ],
  sections: [
    {
      title: "Why I built it",
      paragraphs: [
        "Reading from a second window on a call pulls your gaze off the camera, and viewers notice. I wanted the script to sit right below the lens, where the MacBook notch already is.",
        "Two more things mattered. The audience must never see the script, and the prompter should wait for me instead of me chasing a fixed scroll speed.",
      ],
    },
    {
      title: "How it works",
      paragraphs: [
        "EyeLine is a menu bar app with no Dock icon (LSUIElement in Info.plist plus the accessory activation policy). The Swift package has two modules: EyeLineCore holds pure math and imports only CoreGraphics and Foundation, and the EyeLine executable holds the panel, the SwiftUI views, the model and the microphone code. The app is about 730 lines of Swift.",
        "The landing page is a static site in docs/ served by GitHub Pages at eyeline.bytekumar.com.",
      ],
      steps: [
        "On launch it picks the screen with a camera notch (safeAreaInsets.top above 0), else the main display, and reads the notch or menu bar height so the text starts below it.",
        "PrompterPanel is a borderless, non-activating NSPanel at the main menu window level + 2, so it sits flush against the notch above the menu bar. It refuses key and main status, so it never takes focus from the app you are presenting.",
        "The panel's sharingType is .none by default, which asks macOS to leave it out of screen capture. A settings switch flips it to .readOnly for demos.",
        "PrompterModel runs a 60 Hz Timer on the main run loop in common mode. Each tick moves the offset by speed x dt (dt capped at 0.1 s) and stops when the last line reaches the top.",
        "MicMonitor installs an AVAudioEngine input tap with 1,024-frame buffers, computes RMS, maps it through a -50 to -12 dB window onto 0 to 1, and sends only that number to the main queue. Nothing is recorded.",
        "A fast-attack, slow-release smoother turns the raw level into the glow. In voice-paced mode the scroll factor is 0 at a level of 0.12 or below and ramps to 1 over the next 0.25.",
        "Script, speed, text size, panel size and toggles persist in UserDefaults. The settings window shows a word count and a read time at 150 words per minute.",
      ],
    },
    {
      title: "Key decisions",
      items: [
        {
          title: "Pure math in its own module",
          body: "Loudness, smoothing, scrolling, panel geometry and script stats live in EyeLineCore, with no AppKit. That let me test the logic without a window server or a microphone. The cost is a little plumbing between the model and the core.",
        },
        {
          title: "An NSPanel above the menu bar, not a normal window",
          body: "AppKit pushes normal windows below the menu bar, so I set the level above the main menu window and overrode constrainFrameRect to keep the frame where I put it. A non-activating panel that cannot become key means clicking it never pulls focus from Keynote or the meeting app.",
        },
        {
          title: "Hide from capture with sharingType = .none",
          body: "It is one property, but it is a request to macOS, not a promise for every capture tool. The README tells people to do a quick test call with their meeting app before a big talk, and a switch shows the prompter on purpose when recording a demo.",
        },
        {
          title: "Loudness only, no speech recognition",
          body: "The glow and voice pacing only need how loud you are, so I read RMS from the input tap and drop the samples. That keeps the privacy story simple and needs only the audio-input entitlement. A Combine subscription starts the mic only while the glow or voice pacing is on.",
        },
        {
          title: "Fast attack, slow release",
          body: "Attack 0.45 and release 0.06 per frame make the glow jump up with a word and fade between sentences instead of flickering on every syllable. The slow release also keeps voice pacing from stopping between words.",
        },
        {
          title: "Resize that stays centered on the camera",
          body: "The resize handle sets the width to twice the distance from the screen's center, so the panel grows symmetrically under the lens. Size is clamped between 260 x 100 pt and 80 percent of the screen width by 60 percent of its height.",
        },
        {
          title: "A swiftc build script instead of an Xcode project",
          body: "scripts/build-app.sh compiles each architecture with swiftc, links EyeLineCore as a static library, merges the binaries with lipo, signs ad hoc (or with a Developer ID and notarization when given), and makes a zip with ditto and a DMG with hdiutil. It works with only the Command Line Tools.",
        },
      ],
    },
    {
      title: "How I tested and measured it",
      paragraphs: [
        "The core has 14 tests written with Swift Testing in four suites: levels, scrolling, geometry and script stats. They pin silence to 0, a loud signal to 1, speech at about -34 dB to the middle of the range, the smoother's rise and fall, scroll clamping, voice pacing, resize clamping, and panel centering on a secondary screen with a negative origin.",
        "For the UI I added two command-line modes. --snapshot renders the prompter to a PNG with ImageRenderer at 2x, which let me check the layout and make the docs images without screen-recording permission. --mic-test prints callback counts and the peak level every second for 5 seconds and exits non-zero if no audio arrived.",
        "GitHub Actions runs swift test and the full build on a macos-15 runner for every push to main and every pull request. A v* tag also publishes the DMG and zip as a GitHub release. v1.0.0 shipped on Nov 23, 2026.",
      ],
      table: {
        head: ["Check", "How"],
        rows: [
          ["Level math", "silence is 0, -6 dB is 1, -34 dB lands between 0.3 and 0.6, RMS of a square wave"],
          ["Smoother", "rises above 0.4 in one frame, stays above 90 percent after one quiet frame, reaches 0 within 200 quiet frames"],
          ["Scrolling", "speed x time, clamps at the end, never negative, voice factor from 0 to 1"],
          ["Geometry", "hangs from top center, resize stays centered, size is clamped, works on a secondary screen"],
          ["Script stats", "word count; 300 words read in 2 minutes at 150 wpm"],
          ["UI", "--snapshot PNG render and --mic-test live levels"],
          ["Release", "CI on macos-15: tests and universal build; a tag publishes the DMG and zip"],
        ],
      },
    },
    {
      title: "What broke and what I learned",
      items: [
        {
          title: "A broken Command Line Tools install",
          body: "Some Command Line Tools installs ship a stale duplicate module map that breaks every Swift build with 'redefinition of module SwiftBridging'. Both scripts detect it and mount a VFS overlay that swaps the file for an empty one. test.sh also falls back to compiling the tests with swiftc and a small Swift Testing entry point when swift test does not work.",
        },
        {
          title: "Not notarized yet",
          body: "Without an Apple Developer ID the app is only ad-hoc signed, so Gatekeeper blocks the first launch. The README, the release notes and the website all walk through Open Anyway in Privacy & Security. The build script already signs with the hardened runtime and notarizes once SIGN_ID and NOTARY_PROFILE are set.",
        },
        {
          title: "AppKit moves windows off the menu bar",
          body: "AppKit normally constrains windows to below the menu bar. Overriding constrainFrameRect to return the frame unchanged is what lets the panel sit flush with the notch.",
        },
        {
          title: "Hidden from capture depends on macOS",
          body: "sharingType = .none asks macOS to exclude the window. I can't promise every app honors it, so the README and FAQ tell people to test with their meeting app, and I kept a switch to show it on purpose.",
        },
        {
          title: "Macs without a notch",
          body: "safeAreaInsets.top is 0 there, so the text inset falls back to the menu bar height (at least 24 pt) and the panel hangs from the top edge in the same place.",
        },
      ],
    },
  ],
  code: [
    {
      title: "The panel: above the menu bar, never takes focus",
      lang: "swift",
      file: "Sources/EyeLine/PrompterPanel.swift",
      source: "    init() {\n        super.init(contentRect: .zero, styleMask: [.borderless, .nonactivatingPanel], backing: .buffered, defer: false)\n        isFloatingPanel = true\n        // Above the menu bar, so it can sit flush against the notch.\n        level = NSWindow.Level(rawValue: Int(CGWindowLevelForKey(.mainMenuWindow)) + 2)\n        collectionBehavior = [.canJoinAllSpaces, .fullScreenAuxiliary, .stationary, .ignoresCycle]\n        backgroundColor = .clear\n        isOpaque = false\n        hasShadow = false\n        isMovable = false\n        hidesOnDeactivate = false\n        becomesKeyOnlyIfNeeded = true\n        isReleasedWhenClosed = false\n    }\n\n    override var canBecomeKey: Bool { false }\n    override var canBecomeMain: Bool { false }\n\n    /// AppKit normally pushes windows below the menu bar; keep ours where we put it.\n    override func constrainFrameRect(_ frameRect: NSRect, to screen: NSScreen?) -> NSRect { frameRect }",
    },
    {
      title: "Fast-attack, slow-release level smoother",
      lang: "swift",
      file: "Sources/EyeLineCore/PrompterMath.swift",
      source: "/// Fast attack, slow release, so the glow jumps up with a word and fades between sentences.\npublic struct LevelSmoother {\n    public var value: Float = 0\n    public var attack: Float\n    public var release: Float\n\n    public init(attack: Float = 0.45, release: Float = 0.06) {\n        self.attack = attack\n        self.release = release\n    }\n\n    @discardableResult\n    public mutating func update(_ target: Float) -> Float {\n        let k = target > value ? attack : release\n        value += (target - value) * k\n        if value < 0.001 { value = 0 }\n        return value\n    }\n}",
    },
  ],
  questions: [
    {
      q: "How does EyeLine stay out of screen shares?",
      a: "The panel's sharingType is .none by default, which asks macOS to keep the window out of screen capture, so shares, screenshots and recordings show the screen without it. A Combine subscription switches it to .readOnly when the user turns on 'Show the prompter in screen shares and recordings'. Because it is a request to the OS, the README advises a quick test call with your meeting app.",
    },
    {
      q: "How do you put a window over the notch without stealing focus?",
      a: "It is a borderless NSPanel with the nonactivatingPanel style at the main menu window level + 2. canBecomeKey and canBecomeMain return false, and constrainFrameRect returns the frame unchanged so AppKit does not push it below the menu bar. Its collection behavior joins all Spaces and works over full-screen apps.",
    },
    {
      q: "How does the voice glow work, and do you record audio?",
      a: "No recording. An AVAudioEngine tap delivers 1,024-frame buffers; I compute RMS, convert it to decibels and map -50 to -12 dB onto 0 to 1. Only that number goes to the main queue, where a smoother with attack 0.45 and release 0.06 drives the glow's size and opacity.",
    },
    {
      q: "How does voice-paced scrolling decide when to move?",
      a: "Each 60 Hz tick multiplies speed x dt by a voice factor. The factor is 0 when the smoothed level is 0.12 or below and ramps linearly to 1 over the next 0.25, so the script waits during pauses. The slow release keeps it from stopping between words.",
    },
    {
      q: "How did you test code that needs a microphone and a window server?",
      a: "I kept all the math in EyeLineCore, which has no AppKit, and covered it with 14 Swift Testing tests. For the UI I added --snapshot, which renders the SwiftUI view to a PNG with ImageRenderer, and --mic-test, which prints live levels for 5 seconds.",
    },
    {
      q: "How do you build a universal app without Xcode?",
      a: "build-app.sh runs swiftc once per architecture (arm64 and x86_64), building EyeLineCore as a static library and linking the app against it, then merges the two binaries with lipo. It fills Info.plist from a template, signs, and packages a zip with ditto and a DMG with hdiutil. With SIGN_ID and NOTARY_PROFILE set it also notarizes and staples.",
    },
    {
      q: "How does it handle different Macs and displays?",
      a: "It prefers the screen whose safeAreaInsets.top is above 0, which is the built-in notched display. Without a notch it uses the menu bar height, at least 24 pt. It listens for screen parameter changes and lays out again, and a test checks the frame on a secondary screen with a negative origin.",
    },
    {
      q: "Why does macOS block the first launch?",
      a: "Version 1.0 is ad-hoc signed and not notarized, so Gatekeeper blocks it until the user clicks Open Anyway in Privacy & Security or removes the quarantine attribute. The build script already supports Developer ID signing with the hardened runtime and notarization; it needs an Apple Developer ID to turn on.",
    },
    {
      q: "How is the release automated?",
      a: "A GitHub Actions workflow on macos-15 runs swift test and the build on every push to main and every pull request, and uploads the DMG and zip as artifacts. On a v* tag it sets VERSION from the tag and creates or updates the GitHub release with both files, so the README's download link always points at the latest release.",
    },
  ],
  terms: [
    { term: "NSPanel (non-activating)", def: "An AppKit window for auxiliary UI; with the nonactivatingPanel style, clicking it does not make its app active." },
    { term: "sharingType", def: "An NSWindow property; .none asks macOS to leave the window out of screen capture, .readOnly allows it." },
    { term: "RMS", def: "Root mean square of the audio samples, a simple measure of loudness." },
    { term: "Attack and release", def: "How fast a smoothed value follows a rising or a falling input." },
    { term: "safeAreaInsets", def: "On NSScreen, the top inset is the notch height on Macs that have one and 0 on others." },
    { term: "lipo", def: "The tool that merges per-architecture binaries into one universal binary." },
    { term: "Notarization", def: "Apple's automated check of a Developer ID signed app; without it Gatekeeper blocks the first launch." },
  ],
};

export default story;
