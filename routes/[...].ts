import { defineHandler } from "nitro/h3";

type NitroViteServices = {
  ssr?: {
    fetch: (request: Request) => Response | Promise<Response>;
  };
};

export default defineHandler((event) => {
  const services = (globalThis as { __nitro_vite_envs__?: NitroViteServices }).__nitro_vite_envs__;
  const ssr = services?.ssr;

  if (!ssr) {
    return new Response("SSR service is not available", { status: 500 });
  }

  return ssr.fetch(event.req);
});
