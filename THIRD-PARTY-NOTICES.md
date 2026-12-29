# Avisos de componentes de terceiros

## LibreCorsa — física de veículo em WebAssembly

Este produto incorpora os artefatos WebAssembly single-thread do LibreCorsa em `public/wasm/librecorsa/` (`lc-sim-st.js`, `lc-sim-st_bg.wasm` e declarações TypeScript). São artefatos compilados upstream, não código-fonte gerado neste projeto. Foram obtidos do repositório oficial [LibreCorsa](https://github.com/LibreCorsa/LibreCorsa), com API wasm-bindgen 0.2.130. O binário single-thread foi compilado via wasm-bindgen 0.2.130 para ABI v2 (27.648 bytes; layout SHA-256/fingerprint `34ca9719a6198fe7dde2fd7bdbbafc40e6a5a0d76599fb842ecd7722be070966`); o app usa essa API por um worker dedicado. O bridge JS e o empacotamento LCTG deste projeto são integração própria.

O LibreCorsa está licenciado sob GNU Affero General Public License, versão 3 ou, a critério do usuário, qualquer versão posterior (AGPL-3.0-or-later). O texto integral da licença aplicável acompanha os artefatos em [`public/wasm/librecorsa/LICENSE`](public/wasm/librecorsa/LICENSE). Consulte o repositório upstream para o código-fonte correspondente e materiais de origem. Esta aplicação apresenta em seu HUD um link destacado para esse código-fonte. Nenhuma garantia é fornecida pelos titulares, conforme a licença.

A pista envia ao motor uma faixa de asfalto triangular LCTG v1 derivada da curva visual em runtime. Ela não inclui collider de paredes, zebras ou objetos; não se afirma equivalência física completa com todos os elementos visuais.

## Apex Formula — rig procedural de veículo

Os diretórios `src/apex-car/` e `src/apex-game/` contêm módulos adaptados do repositório [bridge-mind/apex-formula](https://github.com/bridge-mind/apex-formula), copyright © 2026 BridgeMind, licenciados sob MIT. O texto completo da licença acompanha ambos em [`src/apex-car/LICENSE`](src/apex-car/LICENSE) e [`src/apex-game/LICENSE`](src/apex-game/LICENSE). A página principal executa a cópia completa em `src/apex-game/`.

O veículo é gerado por geometria e materiais procedurais; não é um modelo 3D externo/GLB nem uma geração fotorrealista.
