const i = 'Один раз в entry приложения: `import "@dmc/ui/styles.css"`. Компоненты: `import { … } from "@dmc/ui"`.';
function o(...s) {
  return `\`\`\`jsx
import "@dmc/ui/styles.css";
import { ${s.join(", ")} } from "@dmc/ui";
\`\`\``;
}
export {
  i as R,
  o as i
};
