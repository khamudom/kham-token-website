# Luminora Forma case study assets

Captured from the local Forma 0.5.0 Storybook build at bb8db66 in Chromium with reduced motion, 2× device scale, and lossless WebP. The Luminora Product Design artifact supplied the prototype component inventory. Use the Forma package changelogs, generated token CSS and stories to check current implementation details. Active Mirror pins 0.4.1, so distinguish Storybook examples from product screenshots.

| Story ID or source | Capture | File under `public/images/` |
| --- | --- | --- |
| `ai-lumiehud--quests` | Quests with the draft “What’s next?” | `forma/hud.webp` |
| `tokens-typography--default` | Sizes from Display Large through Title Large | `forma/typography.webp` |
| `ai-conversation--default` | Same draft with Light, Dark and Contrast globals | `forma/conversation-{light,dark,contrast}.webp` |
| `ai-conversation--quest-offer` | Show suggestions, then anonymize the field placeholder to “Message Lumie” in the capture only | `forma/quest-offer.webp` |
| `patterns-chat-composer--active-mirror-style` | Keyboard focus with a sample project draft | `active-mirror/composer.webp` |
| Earlier Figma sandbox, Foundations | Native theme modes before the palette update | `forma/figma-modes.webp` |
| Earlier Figma sandbox, Components | Original Designer Starter Button matrix | `forma/figma-button.webp` |

For recaptures run `npm run build` and `npm run build-storybook` in Luminora-Forma, serve `storybook-static`, and open `iframe.html?viewMode=story&id=<story-id>&globals=theme:light;reduceMotion:on`. Wait for fonts before capture. Keep personal names out of visible text and alternative text. Refresh the Figma frames only from a verified updated sandbox.

## Remaining captures

| Asset | What it should demonstrate | Capture source | Suggested dimensions and format | Expected path | Case study section |
| --- | --- | --- | --- | --- | --- |
| Figma variable table | A semantic role referencing a palette alias in the Light, Dark, and Contrast columns | Open the Local Variables view in the interoperability sandbox and select a small set of surface and focus roles | 1600 × 900 lossless WebP | `public/images/forma/figma-variable-aliases.webp` | Figma |
| Figma Button instance properties | Variant, Size, Disabled, and the editable text on one selected draft instance | Sandbox Components page with a Button instance and its properties visible | 1440 × 960 lossless WebP | `public/images/forma/figma-button-properties.webp` | Figma |
| Figma reusable pattern | A reviewed Quest Log or HUD composition assembled from linked component instances | Capture the sandbox Patterns page once a reviewed composition is available | 1600 × 1000 WebP | `public/images/forma/figma-pattern.webp` | Figma |
| Active Mirror product integration | The live conversation layout using Forma, with cleared sample content | Capture a shareable Active Mirror session with account details and private conversation history out of frame | 1600 × 1000 WebP | `public/images/forma/active-mirror.webp` | In use in Active Mirror |

Capture images at roughly 2× the intended display width to keep UI labels readable. The expected paths are reserved for future assets and the current page renders with the included images.
