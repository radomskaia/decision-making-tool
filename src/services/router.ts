import type { Route } from "@/types";
import {
  EMPTY_STRING,
  MESSAGES,
  ONE,
  PAGE_PATH,
  SYMBOLS,
} from "@/constants/constants";

export default class Router {
  private static instance: Router | undefined;

  private routes: Route[] = [];

  private currentPath = EMPTY_STRING;

  private constructor() {
    globalThis.addEventListener("hashchange", () => {
      this.routerChange();
    });
  }

  public static getInstance(): Router {
    if (!Router.instance) {
      Router.instance = new Router();
    }
    return Router.instance;
  }

  private static canNavigateToDecision(route: Route): boolean {
    if (route.path !== PAGE_PATH.DECISION_PICKER) {
      return true;
    }
    return route.component.getInstance().isRenderWheel?.() ?? false;
  }

  public addRoutes(routes: Route[]): void {
    this.routes = routes;
    this.routerChange();
  }

  public navigateTo(path: string): void {
    this.currentPath = path;
    this.clearPage();
    const route = this.findValidRoute(path);
    if (!route) {
      throw new Error(MESSAGES.ROUTE_NOT_FOUND);
    }
    globalThis.location.hash = route.path;
    document.body.append(route.component.getInstance().getElement());
    if (route.path === PAGE_PATH.DECISION_PICKER) {
      route.component.getInstance().focusInput?.();
    } else if (route.path === PAGE_PATH.HOME) {
      window.scrollTo(ONE, ONE);
    }
  }

  public getCurrentRoute(): string {
    return this.currentPath;
  }

  private findValidRoute(path: string): Route | undefined {
    const findRoute = (routePath: string): Route | undefined =>
      this.routes.find((item) => item.path === routePath);
    const route = findRoute(path) || findRoute(PAGE_PATH.NOT_FOUND);
    if (path === PAGE_PATH.DECISION_PICKER) {
      findRoute(PAGE_PATH.HOME)?.component.getInstance().saveToLocalStorage?.();
    }
    if (route && !Router.canNavigateToDecision(route)) {
      return findRoute(PAGE_PATH.HOME);
    }

    return route;
  }

  private clearPage(): void {
    if (!this.routes) {
      throw new Error(MESSAGES.ROUTE_NOT_FOUND);
    }
    this.routes.forEach((route) => {
      const element = route.component.getInstance().getElement();
      if (element.parentNode) {
        element.remove();
      }
    });
  }

  private routerChange(): void {
    const hash: string =
      globalThis.location.hash.slice(SYMBOLS.hash.length) || PAGE_PATH.HOME;
    if (hash === this.currentPath) {
      return;
    }
    this.navigateTo(hash);
  }
}
