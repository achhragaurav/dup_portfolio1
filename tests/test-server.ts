import { createServer } from "node:http";
import type { FullConfig } from "@playwright/test";
import next from "next";

// Keep the production server in the test runner so teardown doesn't need to
// kill a shell's process tree on Windows.
export default async function setup(config: FullConfig) {
  const url = new URL(config.projects[0].use.baseURL!);
  const app = next({ dev: false, hostname: url.hostname, port: Number(url.port) });
  await app.prepare();
  const server = createServer(app.getRequestHandler());
  await new Promise<void>((resolve, reject) => {
    server.once("error", reject);
    server.listen(Number(url.port), url.hostname, resolve);
  });
  return async () => {
    server.closeAllConnections();
    await new Promise<void>(resolve => server.close(() => resolve()));
    await app.close();
  };
}
