import type ButtonSettings from "@/components/buttons/settings/button-settings";

export default abstract class SettingsAction {
  protected abstract isOff: boolean;
  public abstract toggle(): void;

  protected constructor(protected button: ButtonSettings) {
    this.button = button;
  }
}
