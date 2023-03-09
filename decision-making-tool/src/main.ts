import Header from "@/components/header/header";
import { Main } from "@/components/main/main";

const { body } = document;
const header = new Header()
  .addSoundButton("theme")
  .addSoundButton("sound")
  .getElement();
const main = new Main().getElement();
body.append(header, main);
