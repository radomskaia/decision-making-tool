import { PAGE_PATH } from "@/constants/constants";
import Home from "@/pages/home/home";
import DecisionPicker from "@/pages/decision-picker/decision-picker";
import NotFound from "@/pages/not-found";
import type { Route } from "@/types";

const appRoutes: Route[] = [
  {
    path: PAGE_PATH.HOME,
    component: Home,
  },
  {
    path: PAGE_PATH.DECISION_PICKER,
    component: DecisionPicker,
  },
  {
    path: PAGE_PATH.NOT_FOUND,
    component: NotFound,
  },
];

export default appRoutes;
