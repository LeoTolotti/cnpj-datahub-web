import { getResponse } from "msw";
import type { AxiosAdapter, AxiosResponse } from "axios";
import { AxiosError } from "axios";
import { handlers } from "./handlers";

/**
 * Axios adapter for the demo mode: answers requests in memory with the MSW
 * handlers. Unlike a service worker it needs no browser support, so the
 * demo works in any browser and on any host.
 */
export const demoAdapter: AxiosAdapter = async (config) => {
  const url = new URL(
    `${config.baseURL ?? ""}${config.url ?? ""}`,
    window.location.origin,
  );
  const method = (config.method ?? "get").toUpperCase();
  const request = new Request(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: method === "GET" || method === "HEAD" ? undefined : config.data,
  });

  const response = await getResponse(handlers, request);
  if (!response) {
    throw new AxiosError(
      `No demo handler for ${method} ${url.pathname}`,
      "ERR_DEMO",
      config,
    );
  }

  const text = await response.text();
  const result: AxiosResponse = {
    data: text ? JSON.parse(text) : null,
    status: response.status,
    statusText: response.statusText,
    headers: Object.fromEntries(response.headers.entries()),
    config,
    request,
  };

  if (response.status >= 400) {
    throw new AxiosError(
      `Request failed with status code ${response.status}`,
      String(response.status),
      config,
      request,
      result,
    );
  }
  return result;
};
