import ButtonSettings from "@/components/button/button-settings";

export default class SoundButton extends ButtonSettings {
  protected readonly pathOn: string;

  protected readonly pathOff = "#sound-off";

  protected readonly title: string;

  constructor() {
    const path = "#sound-on";
    const title = "Volume";
    super({
      path,
      title,
    });
    this.title = title;
    this.pathOn = path;
  }
}
