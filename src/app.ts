import { env } from "./config/envs";
import { Server } from "./presentation/server";

(() => {
  main();
})();

function main() {
  const server = new Server({
    port: env.PORT,
    public_path: env.PUBLIC_PATH,
  });

  server.start();
}
