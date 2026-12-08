import { mkdirSync, writeFileSync } from "node:fs";

// The one-line performance review my houseplant would write about me.
const line =
  "Performance review: waters me like a rumour \u2014 occasionally, and only when someone else mentions it. Growth: stunted, leaves: crispy. Morale: photosynthesizing out of spite.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
