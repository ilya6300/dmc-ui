"use strict";const i='Один раз в entry приложения: `import "@dmc/ui/styles.css"`. Компоненты: `import { … } from "@dmc/ui"`.';function s(...t){return`\`\`\`jsx
import "@dmc/ui/styles.css";
import { ${t.join(", ")} } from "@dmc/ui";
\`\`\``}exports.ROOT_NOTE=i;exports.importBlock=s;
