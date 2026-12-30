import { getRouteApi } from "@tanstack/react-router";

const rootRoute = getRouteApi("__root__");

export function useSiteStatus() {
  return rootRoute.useLoaderData();
}
