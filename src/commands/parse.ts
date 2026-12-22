import { defineCommand, option } from "@bunli/core";
import { parse, z } from "zod";
import { parseAttr, type ParseOptions } from "./parse-attrs.js";

export { parseAttr, type ParseOptions } from "./parse-attrs.js";

const parseCommand = defineCommand({
  name: "parse",
  description: "Parse herbstclient attr output into JSON (default)",
  options: {
    space: option(z.coerce.number().default(4), {
      description: "Indent the JSON.stringify output",
      short: "s",
    }),
    escape: option(z.boolean().default(false), {
      description: "Print values exactly as herbstclient printed them (quotes stay escaped inside strings)",
      short: "e",
      argumentKind: "flag",
    }),
  },
  handler: async ({ flags }) => {
    if (process.stdin.isTTY) {
      console.error("Error: herbstutil is a filter that reads from stdin. You shouldn't be running this interactively.");
      process.exit(1);
    }
    const stdinText = await Bun.stdin.text();
    const parsed = parseAttr(stdinText, { escape: flags.escape });
    const { space } = flags;

    const jsond = JSON.stringify(parsed, null, space)
    process.stdout.write(jsond);
    process.stdout.write('\n');
  },
});

export default parseCommand;
