import Header from "@/components/header/header";
import Router from "@/components/router";
// import Router from "@/components/router";

const { body } = document;
const header = new Header()
  .addSoundButton("theme")
  .addSoundButton("sound")
  .getElement();

body.append(header);

Router.getInstance();
