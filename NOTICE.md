# Third-party components and preview artwork

This is a private, unsigned foundation preview. It does not grant permission to publish the application or to reuse third-party material outside its applicable terms.

- Electron and its bundled Chromium/Node components retain their supplied LICENSE and third-party notices.
- The runtime/build dependency inventory and copied license files are generated under `dist/notices` from the exact installed Node and Python distributions.
- The MediaPipe Face Landmarker model is pinned by `worker/resources/model-source.json`; the model card and source are tracked separately from code licenses.
- Premium preview textures were generated for this project and imported without modifying the phase04 originals. Source prompts and rights/use records remain in `experiments/phase04/assets/premium/generation-prompts.md`. They are a foundation sample, not an approved production parts library.
- OBS Studio, Blender and Inochi Session executables are not included in this product package. Experimental downloads remain development-only.
- Modular sample parts are identified by the shipped catalog, generation record and parts-USAGE.md. Imported art and generated outputs retain their individual usage conditions when embedded in INP or GLB.
- The portable chat runtime bundles llama.cpp (MIT) and Qwen2.5-0.5B-Instruct GGUF (Apache-2.0) with license texts under `resources/character-ai`.
- The portable artwork runtime bundles stable-diffusion.cpp with its native component notices under `resources/artwork-ai`. Users select the Stable Diffusion 1.5 weights separately. The weights are available under CreativeML Open RAIL-M.
- The portable candidate opens adopted artwork without the research weights. The development-only generator uses the pinned SD 1.4 base (CreativeML Open RAIL-M) and a locally trained adapter. Its TA2.0 training subset has a separate Apache-2.0 attribution and modification notice in experiments/phase37/v1/NOTICE.md.
- Public distribution, signing, a full dependency/asset review and clean-OS validation remain release-gate work.
