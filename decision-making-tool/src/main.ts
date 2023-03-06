import Header from "@/components/header/header";
import SoundButton from "@/components/button/sound-button";
import ThemeButton from "@/components/button/theme-button";
import { ThemeToggle } from "@/components/theme-toggle";
import { AudioElement } from "@/components/audio";

const soundButton = new SoundButton();
const soundAction = new AudioElement(soundButton);
const themeButton = new ThemeButton();
const themeAction = new ThemeToggle(themeButton);

const settingsButton = [
  {
    button: soundButton,
    action: soundAction,
  },
  {
    button: themeButton,
    action: themeAction,
  },
];

document.body.append(new Header(settingsButton).getElement());
