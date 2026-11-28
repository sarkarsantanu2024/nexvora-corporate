// Server only: reads the file system at build time.
import fs from "node:fs";
import path from "node:path";

/**
 * Whether a small job has a sample picture (public/samples/<id>.jpg, made by
 * scripts/job-samples/render.mjs). Checked when the page is built, so a job
 * whose sample is not made yet simply shows no button rather than a broken one.
 */
export function hasSample(id: string): boolean {
  return fs.existsSync(path.join(process.cwd(), "public", "samples", `${id}.jpg`));
}
