import { proxy } from "./_lib/proxy.js";

// /live-home → tabilga.kg's home page HTML (src/api/liveHome.js).
export const onRequestGet = ({ request }) =>
  proxy(request, "https://www.tabilga.kg/", { method: "GET" });
