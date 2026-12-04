## [2.1.1](https://github.com/mrksbnc/bamboo/compare/v2.1.0...v2.1.1) (2026-12-04)

# [2.1.0](https://github.com/mrksbnc/bamboo/compare/v2.0.0...v2.1.0) (2026-12-03)


### Bug Fixes

* **bo-avatar:** default value mismatch fixed ([6a5dcdd](https://github.com/mrksbnc/bamboo/commit/6a5dcdde5bee75a16201cc5b8fc1f48a80441ae9))
* **button:** align buttons, badges and toggles with shadcn/ui ([#554](https://github.com/mrksbnc/bamboo/issues/554)) ([94f9dfb](https://github.com/mrksbnc/bamboo/commit/94f9dfbccd393263c1b4f3f8672d63d763d948a8))
* **calendar:** use local dates, open models and token styling ([#551](https://github.com/mrksbnc/bamboo/issues/551)) ([0785978](https://github.com/mrksbnc/bamboo/commit/07859783a3148102917833ebd5bab40c2af91b4b))
* **choice:** correct the states of checkbox, radio, switch, slider and select ([#552](https://github.com/mrksbnc/bamboo/issues/552)) ([fcc4de1](https://github.com/mrksbnc/bamboo/commit/fcc4de1f4750554246d914a4de8be29c0d46bf4d))
* **components:** polish controls and table layout ([#525](https://github.com/mrksbnc/bamboo/issues/525)) ([1f937b7](https://github.com/mrksbnc/bamboo/commit/1f937b7f75e7f1a6d5ab09fcb02d2212e1c0ec2f))
* **core:** keep the length of a generated id ([#584](https://github.com/mrksbnc/bamboo/issues/584)) ([8e304de](https://github.com/mrksbnc/bamboo/commit/8e304de7d711c47f11b1f0e410f4549fda0ccfb6))
* **css:** match shadcn/ui sizes, colors and focus outlines ([#556](https://github.com/mrksbnc/bamboo/issues/556)) ([f680c5c](https://github.com/mrksbnc/bamboo/commit/f680c5c415376ea9cac79ebc4400c91b05450d2e))
* **css:** ship colors that work without theme variables ([#544](https://github.com/mrksbnc/bamboo/issues/544)) ([27e875e](https://github.com/mrksbnc/bamboo/commit/27e875eb9e1f451464c935024425ea966b842999))
* **deps:** update source-map-js to 1.2.4 ([#569](https://github.com/mrksbnc/bamboo/issues/569)) ([2a3f2a9](https://github.com/mrksbnc/bamboo/commit/2a3f2a980c9040e29d0442b1fe7f4daa3a5e8872))
* **display:** correct carousel, tabs, resizable, chart and avatar behavior ([#558](https://github.com/mrksbnc/bamboo/issues/558)) ([1516763](https://github.com/mrksbnc/bamboo/commit/151676322ba87f2f7b3e1cbf5c2b691f202c4fd0))
* **docs:** compile tailwind in the docs build ([#564](https://github.com/mrksbnc/bamboo/issues/564)) ([b418ccd](https://github.com/mrksbnc/bamboo/commit/b418ccd05852d9f7eeac8ccd1bb4fc4830e813c1))
* **docs:** correct the install steps, navigation and edit links ([#548](https://github.com/mrksbnc/bamboo/issues/548)) ([bad73de](https://github.com/mrksbnc/bamboo/commit/bad73de9fe29368d885e8dbb0cee1fb293360f83))
* **docs:** keep the example toolbar off the code and slim the scrollbars ([#568](https://github.com/mrksbnc/bamboo/issues/568)) ([458b37a](https://github.com/mrksbnc/bamboo/commit/458b37a90bc680bfe9fbd811047839d79892a9ef))
* **docs:** keep the focus on the code buttons of an example ([#582](https://github.com/mrksbnc/bamboo/issues/582)) ([9293dbc](https://github.com/mrksbnc/bamboo/commit/9293dbc24141f6f5ebff6d9b7e8baf1e1893ad3a))
* **docs:** remove the blank line between lines of example code ([#565](https://github.com/mrksbnc/bamboo/issues/565)) ([2a377c7](https://github.com/mrksbnc/bamboo/commit/2a377c7cfdaa368edf503558124e7ab3be31eda1))
* **docs:** repair the visually hidden example and the example borders ([#567](https://github.com/mrksbnc/bamboo/issues/567)) ([8bacc91](https://github.com/mrksbnc/bamboo/commit/8bacc91e2e8fb9d47f664120ea1605b9641edbb0))
* **floating:** make floating menus and cards work with the keyboard ([#559](https://github.com/mrksbnc/bamboo/issues/559)) ([bb25b43](https://github.com/mrksbnc/bamboo/commit/bb25b43d55b856ced92e53187330072d3540c53d))
* **form:** align text inputs with shadcn/ui and their labels ([#555](https://github.com/mrksbnc/bamboo/issues/555)) ([3ac87a3](https://github.com/mrksbnc/bamboo/commit/3ac87a326e42b7f4e4b967361439a2a03be09060))
* **icon:** render stroke icons with valid attributes and accessible names ([#545](https://github.com/mrksbnc/bamboo/issues/545)) ([3f45f17](https://github.com/mrksbnc/bamboo/commit/3f45f17d3aa55fa36eefff6be6cc9b2a3f56d7b2))
* **overlay:** share focus trap, focus restore and scroll lock ([#553](https://github.com/mrksbnc/bamboo/issues/553)) ([8f36074](https://github.com/mrksbnc/bamboo/commit/8f360745416caad4f26f3977ea62f6927fbf3780))
* **package:** make the published package installable and typed ([#543](https://github.com/mrksbnc/bamboo/issues/543)) ([41973d7](https://github.com/mrksbnc/bamboo/commit/41973d77e864af28a2bc027e0450a811d67cedca))
* **sidebar:** share the collapsed state and fix actions and closed groups ([#560](https://github.com/mrksbnc/bamboo/issues/560)) ([2b1ce57](https://github.com/mrksbnc/bamboo/commit/2b1ce577738ba4aeb59f934bc69dc2546583a5d6))
* **text:** use the font of the surrounding text by default ([#576](https://github.com/mrksbnc/bamboo/issues/576)) ([e7038e8](https://github.com/mrksbnc/bamboo/commit/e7038e84812781ad202f5ea7063faf28b18ecd80))


### Features

* **chart:** add a tooltip and draw at the size of the element ([#581](https://github.com/mrksbnc/bamboo/issues/581)) ([d4290a5](https://github.com/mrksbnc/bamboo/commit/d4290a573f022a001b5541f5c845b90a41b8637d))
* **components:** add a data table ([#580](https://github.com/mrksbnc/bamboo/issues/580)) ([df6279d](https://github.com/mrksbnc/bamboo/commit/df6279dab7a35c474073ea5d4be7f56c9e62a9a9))
* **components:** add command and combobox ([#579](https://github.com/mrksbnc/bamboo/issues/579)) ([83ca77e](https://github.com/mrksbnc/bamboo/commit/83ca77e7f1535c81ad8eb1bd8bd927b791de9c7b))
* **components:** add field and input group ([#574](https://github.com/mrksbnc/bamboo/issues/574)) ([b6ff10a](https://github.com/mrksbnc/bamboo/commit/b6ff10ad0a719998d688a5da11580d8d34d4e7b3))
* **components:** add kbd and item ([#573](https://github.com/mrksbnc/bamboo/issues/573)) ([44fb121](https://github.com/mrksbnc/bamboo/commit/44fb12193cf0296584ca79fbd03610fc5a59187d))
* **components:** add the missing parts of six components ([#575](https://github.com/mrksbnc/bamboo/issues/575)) ([9670207](https://github.com/mrksbnc/bamboo/commit/96702070d211e3993ff6a7e19c3e13440f8ca06e))
* **components:** add the small sizes and variants of shadcn/ui ([#561](https://github.com/mrksbnc/bamboo/issues/561)) ([35cffb6](https://github.com/mrksbnc/bamboo/commit/35cffb61cd5d9692b92e2b3b06059e6365777c57))
* **css:** add a stylesheet without global styles ([#572](https://github.com/mrksbnc/bamboo/issues/572)) ([37446c5](https://github.com/mrksbnc/bamboo/commit/37446c51aa33c4fd1f692369588b4193780e8d12))
* **menus:** add submenus, shortcuts, checkbox and radio items ([#577](https://github.com/mrksbnc/bamboo/issues/577)) ([c8e2343](https://github.com/mrksbnc/bamboo/commit/c8e2343e4c79ca8c50c56d2211ddd1967c05eabc))
* **sidebar:** add the icon strip, the mobile sheet and a shortcut ([#578](https://github.com/mrksbnc/bamboo/issues/578)) ([3138ccd](https://github.com/mrksbnc/bamboo/commit/3138ccd2257cd0f6045f13841be88370df85b5bf))
* **table:** rebuild the table as an aria grid with shadcn sizing ([#550](https://github.com/mrksbnc/bamboo/issues/550)) ([10b3baa](https://github.com/mrksbnc/bamboo/commit/10b3baa0fa1082838341d0f0a3da09cf5c1204ec))
* **theme:** add semantic design tokens ([#547](https://github.com/mrksbnc/bamboo/issues/547)) ([cb76acf](https://github.com/mrksbnc/bamboo/commit/cb76acf45491bca5db8e05f774820b8dd9357d03))
* **toast:** add animated hover stacks ([#526](https://github.com/mrksbnc/bamboo/issues/526)) ([9d407ff](https://github.com/mrksbnc/bamboo/commit/9d407ff6bfa0f9daf6f04793ada2d6e09941c486))


### Performance Improvements

* **icon:** add an entry that ships only the registered icons ([#571](https://github.com/mrksbnc/bamboo/issues/571)) ([0fac84a](https://github.com/mrksbnc/bamboo/commit/0fac84aee72241cf20793f1ba5b48137b48c8d40))
* **vue:** let bundlers drop unused components ([#588](https://github.com/mrksbnc/bamboo/issues/588)) ([3129451](https://github.com/mrksbnc/bamboo/commit/3129451054554b74bb3cab9eedd69507b6c4294a))

# [2.0.0](https://github.com/mrksbnc/bamboo/compare/v1.0.3...v2.0.0) (2026-09-13)

### Bug Fixes

- apckage name issues fixed and minor export fixes' ([da8bb25](https://github.com/mrksbnc/bamboo/commit/da8bb25e59a3ba3c3cfd30f6e672ad17b18b0309))
- avatar and badge alignments ([43473bb](https://github.com/mrksbnc/bamboo/commit/43473bb7fe3b56ea7b896672c2e9ce69d2dd341f))
- lint fixes and restructure ([d0a7920](https://github.com/mrksbnc/bamboo/commit/d0a79208ea1ccb964b90ebd00f63f18c90a7b84b))
- missing dependencies added ([81b9089](https://github.com/mrksbnc/bamboo/commit/81b908954ecbbe93fc4a15e816620ba551c7b188))
- oxlint fix ([414c24c](https://github.com/mrksbnc/bamboo/commit/414c24c6a15142707e1d81b127ecc1007a8030a1))
- oxlint fix ([67f542a](https://github.com/mrksbnc/bamboo/commit/67f542ae37bff1adbe0baa0258fcb15039d506ad))
- oxlint fix ([2bbd737](https://github.com/mrksbnc/bamboo/commit/2bbd737717afa170d66f3f073fa845ff26824820))
- **package:** script cleanup and new fmt settings ([58a8095](https://github.com/mrksbnc/bamboo/commit/58a8095dabe4db23dbee32efdd574d4397d12551))
- removed duplicated sections from badge doc ([24cd715](https://github.com/mrksbnc/bamboo/commit/24cd7151944addafd21c386e9bf91c90f4a09c6c))
- tw merge logic optimisation ([b22bcdc](https://github.com/mrksbnc/bamboo/commit/b22bcdc647419188a745e21d630c4c9570ac8499))

### Features

- avatar component ([#500](https://github.com/mrksbnc/bamboo/issues/500)) ([c4f59cd](https://github.com/mrksbnc/bamboo/commit/c4f59cd6fc3e00213a7b304e4e19eeab3e06410d))
- bo-avatar updates, fixes and documentation ([bcee14c](https://github.com/mrksbnc/bamboo/commit/bcee14c482aaeb61145dbc500691f999518546e9))
- bo-text refactor and new logic impl ([210069f](https://github.com/mrksbnc/bamboo/commit/210069f4215139f4b556478763057398a5a1b1f4))
- component and docs addition | minor fixes ([55fa2e5](https://github.com/mrksbnc/bamboo/commit/55fa2e5ece80bcd87e46ba5761230e4eb2e20b4f))
- component and docs addition | minor fixes ([93a0cbe](https://github.com/mrksbnc/bamboo/commit/93a0cbedf6c80391de4d3d2ee73eff4fc2c8fde8))
- **component:** accordion component, stlyes and logic ([#492](https://github.com/mrksbnc/bamboo/issues/492)) ([9bec73d](https://github.com/mrksbnc/bamboo/commit/9bec73dd3f1da7b8041dcd84ed18f13a4e6f89f7))
- **component:** alert component and styles ([#493](https://github.com/mrksbnc/bamboo/issues/493)) ([6ba3604](https://github.com/mrksbnc/bamboo/commit/6ba3604231f4802ce166536d479afb7e0e5ba18c))
- **create-turbo:** apply official-starter transform ([c970016](https://github.com/mrksbnc/bamboo/commit/c970016cf9f06d2206bef9a1234ce759e7bbab5d))
- **create-turbo:** apply pnpm-eslint transform ([727bd22](https://github.com/mrksbnc/bamboo/commit/727bd22097a5b3537ec24365a668e5988a2de0e1))
- **create-turbo:** install dependencies ([0cb7a6c](https://github.com/mrksbnc/bamboo/commit/0cb7a6c7bcd11b96e4937b571d3ec8be620a6fcf))
- **css:** component and style rework ([#505](https://github.com/mrksbnc/bamboo/issues/505)) ([317990e](https://github.com/mrksbnc/bamboo/commit/317990e452fe2cde7463deac94195e1326f10f26))
- dependency and doc helpers ([#491](https://github.com/mrksbnc/bamboo/issues/491)) ([9befb27](https://github.com/mrksbnc/bamboo/commit/9befb27dfc64c49c0b72b6f47abf8c87403d1ee3))
- docs and component updates ([8731992](https://github.com/mrksbnc/bamboo/commit/873199201d107051c40d0d41299d4d753bc5cf4f))
- docs with localisation ([373f63f](https://github.com/mrksbnc/bamboo/commit/373f63f170ccd1b864340af1c0bf6e3c03383aba))
- documentation update and icons made seaarchable ([e3f7eea](https://github.com/mrksbnc/bamboo/commit/e3f7eea7d0ecb546ede16995d7bcce6fd5e08d3d))
- icon component fixes and refactor ([75d14eb](https://github.com/mrksbnc/bamboo/commit/75d14eb5d9ac186030af408d797144d34ec03e61))
- logic update based on shared style definitions ([d1e84d2](https://github.com/mrksbnc/bamboo/commit/d1e84d2d80e0f3d43ec0faeed208aaef980d0705))
- new icon docs and component updates ([8783334](https://github.com/mrksbnc/bamboo/commit/8783334f9049da56324a9753511d244c48ccfc48))
- new manifest defaults ([5045864](https://github.com/mrksbnc/bamboo/commit/5045864d2cc4a0b6043d75266e0970eff2c00587))
- svelte init and refactor ([49ca1a3](https://github.com/mrksbnc/bamboo/commit/49ca1a371cf9e657db5a3bd81f84c752eec9741f))
- text and avatar component updates ([5d5ce95](https://github.com/mrksbnc/bamboo/commit/5d5ce952c482e3db6509e4bb1dbf53e42467a0b0))
- **vscode:** workspace file created for monorepo ([9483616](https://github.com/mrksbnc/bamboo/commit/948361638444b10d4b789016032f4a3747e739af))
- working avatar component based on the new types, styles and manifest info ([66acdb0](https://github.com/mrksbnc/bamboo/commit/66acdb0209b5895a62a4988a67d1eed6dc1fabe2))

# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).
