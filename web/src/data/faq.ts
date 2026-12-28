// Every question goes in llms-full.txt; the home page shows the few people need before downloading.
export const faq: [string, string][] = [
  ["How do I dictate with Heyra?", "Hold fn on a Mac, or right Ctrl on Windows and Linux, in any app, talk, and let go. The words are typed where your cursor is. Every take is kept in History too."],
  ["Does Heyra need the internet?", "Once, to download a speech model (300 to 490 MB). After that it works with no network at all."],
  ["How fast is it?", "Heyra writes while you talk, so the wait after you let go stays around half a second, however long you spoke."],
  ["Which voice models can I use?", "Bark 3.0 Clean for English that leaves out the ums, Fluid Speech Mini for every word, Parakeet v2 for meetings and calls, and Parakeet v3 for 25 languages. Or a folder of your own: Whisper, Canary, Moonshine, Qwen3-ASR and more. The Bench page compares them."],
  ["What does it run on?", "Macs with Apple Silicon (M1 or later) on macOS 13 or later, 64-bit Windows 10 and 11, and 64-bit Linux desktops such as KDE Plasma. It works the same on all three, except the orb that shows you're being heard: that's on the Mac only for now, and elsewhere the tray icon turns gold."],
  ["Which languages does it understand?", "English with any model. Pick Parakeet v3 for 24 other European languages, including French, German, Spanish and Italian; it works out which one you're speaking."],
  ["How is it different from the dictation built into my computer?", "Heyra works in any app by holding one key, uses the open speech model you pick, keeps a history you can copy from, and has a dictionary for the words it gets wrong. And it's open source."],
  ["Is it really free?", "Yes. It's MIT licensed, with no account and no paid tier."],
  ["Why does Windows warn me about the installer?", "Heyra isn't signed with a Windows certificate yet, so SmartScreen doesn't know it. Choose More info, then Run anyway. The code and the builds are public on GitHub."],
  ["What happens to my voice in the demo on this page?", "The demo sends your clip to this server, which writes it down in memory and doesn't keep the audio. The app sends nothing."],
];

const HOME = ["What does it run on?", "Does Heyra need the internet?", "Why does Windows warn me about the installer?", "What happens to my voice in the demo on this page?"];
export const homeFaq = HOME.map((q) => faq.find(([name]) => name === q)!);
