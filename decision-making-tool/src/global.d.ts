interface HTMLDialogElement {
  returnValue: string;
  show(): void;
  showModal(): void;
  close(returnValue?: string): void;
}

declare function structuredClone<T>(value: T): T;
