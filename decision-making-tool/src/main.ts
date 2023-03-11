import Header from "@/components/header/header";
import Router from "@/services/router";
import appRoutes from "@/pages/routes";

const { body } = document;
const header = new Header()
  .addSoundButton("theme")
  .addSoundButton("sound")
  .getElement();

body.append(header);

Router.getInstance().addRoutes(appRoutes);
