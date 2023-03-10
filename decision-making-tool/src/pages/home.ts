import type { Callback } from "src/types";
import BaseComponent from "@/components/base-component";
import utilitiesStyles from "@/styles/utilities.module.css";
import OptionList from "@/components/options/option-list/option-list";
import TextButton from "@/components/buttons/text-button";
import PasteModal from "@/components/modal/paste-modal";
import Router from "@/services/router";
import FileHandler from "@/services/file-handler";
import { BUTTON_TEXT, PAGE_PATH } from "@/constants/constants";
import ValidModal from "@/components/modal/valid-modal";

export default class Home extends BaseComponent<"main"> {
  private static instance: Home | undefined;

  private constructor() {
    super();
  }

  public static getInstance(): Home {
    if (!Home.instance) {
      Home.instance = new Home();
    }
    return Home.instance;
  }

  protected createView(): HTMLElement {
    const main = this.createDOMElement({
      tagName: "main",
      classList: [
        utilitiesStyles.container,
        utilitiesStyles.flex,
        utilitiesStyles.gap30,
        utilitiesStyles.flexColumn,
        utilitiesStyles.alignCenter,
      ],
    });
    const optionList = this.addOptionList();
    const buttons = this.createButtons(optionList);

    main.append(optionList.getElement(), ...buttons);

    return main;
  }

  private createButtons(optionList: OptionList): HTMLButtonElement[] {
    const pasteModal = PasteModal.getInstance(optionList);
    const validModal = ValidModal.getInstance();
    const fileHandler = FileHandler.getInstance();
    const router = Router.getInstance();
    return [
      this.createButton(BUTTON_TEXT.ADD_OPTION, () => optionList.addOption()),
      this.createButton(BUTTON_TEXT.CLEAR_LIST, () => optionList.reset()),
      this.createButton(BUTTON_TEXT.PASTE_LIST, () => pasteModal.showModal()),
      this.createButton(BUTTON_TEXT.SAVE_LIST, () =>
        fileHandler.saveJSON(optionList)
      ),
      this.createButton(BUTTON_TEXT.LOAD_LIST, () =>
        fileHandler.loadJSON(optionList)
      ),
      this.createButton(BUTTON_TEXT.START, () => {
        const data = optionList.filterOption();
        if (data) {
          router.navigateTo(PAGE_PATH.SECOND, data);
        } else {
          validModal.showModal();
        }
      }),
    ];
  }

  private createButton(text: string, callback: Callback): HTMLButtonElement {
    const button = new TextButton(text, callback);
    return button.getElement();
  }

  private addOptionList(): OptionList {
    const optionList = new OptionList();
    optionList.addOption();
    return optionList;
  }
}
