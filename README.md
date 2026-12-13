# Offline-KI

Deutscher KI-Chat, der komplett offline auf dem Handy läuft.

- App: https://sebek-eng.github.io/offline-ki/
- Beim ersten Start wird ein Sprachmodell (0,7 oder 1,7 GB, LFM 2.5) von Hugging Face geladen und im Handy-Speicher abgelegt. Danach läuft alles ohne Internet.
- Technik: [wllama](https://github.com/ngxson/wllama) (llama.cpp als WebAssembly/WebGPU), Lizenz siehe `wllama/LICENCE`.
