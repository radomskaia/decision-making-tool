import type ButtonSettings from "@/components/buttons/settings/button-settings";

export default abstract class SettingsAction {
  protected abstract isOff: boolean;

  protected constructor(protected button: ButtonSettings) {
    this.button = button;
  }

  public abstract toggle(): void;
}
