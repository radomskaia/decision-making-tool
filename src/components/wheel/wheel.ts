import {
  CIRCLE,
  MILLISECONDS_IN_SECOND,
  MAX_PERCENTAGE,
  CURSOR,
  TEXT,
  DEFAULT_SETTINGS,
} from "@/constants/wheel-constants";
import type {
  ToggleViewState,
  DrawSectors,
  SectorData,
  UpdateSector,
  WheelColors,
} from "@/types";
import { AudioName } from "@/types";
import {
  DOUBLE,
  EMPTY_STRING,
  HALF,
  ONE,
  PAGE_PATH,
  ZERO,
} from "@/constants/constants";
import AudioService from "@/services/settings/audio-service";
import {
  calculateAngle,
  calculateWeightSum,
  degreesToRadians,
  easeInOutQuad,
  getAbsoluteProgressAnimation,
  getColorString,
  getOppositeShade,
  getRGB,
  normalizeAngle,
} from "@/utilities/utilities";
import FileHandler from "@/services/file-handler";
import ThemeService from "@/services/settings/theme-service";
import Router from "@/services/router";

export default class Wheel {
  private sectorData: SectorData[] = [];

  private duration = DEFAULT_SETTINGS.DURATION * MILLISECONDS_IN_SECOND;

  private startAngle = degreesToRadians(CIRCLE.INITIAL_DEGREE);

  private currentTitle: string | null = null;

  private currentTitleColor: string = EMPTY_STRING;

  private startAnimation: number | null = null;

  private turnsCount = DEFAULT_SETTINGS.TURNS_COUNT;

  private audio = AudioService.getInstance();

  private cursorAnimationDuration = MILLISECONDS_IN_SECOND;

  private cursorAnimationStartTimestamp = ZERO;

  private cursorBounceAngle = degreesToRadians(CURSOR.ANGLE.MIN);

  private isRotate = false;

  private cursorAngle = ZERO;

  private colors: WheelColors;

  constructor(
    private readonly drawSectors: DrawSectors,
    private titleSection: HTMLParagraphElement,
    private readonly toggleViewState: ToggleViewState
  ) {
    const themeToggle = ThemeService.getInstance();
    themeToggle.addListener(this.changeWheelColors.bind(this));
    this.colors = themeToggle.getColors();
    this.drawSectors = drawSectors;
    this.titleSection = titleSection;
    this.init();
    this.drawSectors(this.sectorData, {
      cursor: this.colors.cursor,
      stroke: this.colors.stroke,
    });
    this.toggleViewState = toggleViewState;
  }

  public setDuration(duration: number): void {
    this.duration = duration * MILLISECONDS_IN_SECOND;
  }

  public isSectorData(): boolean {
    return this.sectorData.length > ZERO;
  }

  public animateWheel(): void {
    if (Router.getInstance().getCurrentRoute() !== PAGE_PATH.DECISION_PICKER) {
      this.toggleViewState(true, this.currentTitleColor);
      return;
    }
    const now = Date.now();
    if (!this.startAnimation) {
      this.startAnimation = now;
    }
    const elapsedTime = now - this.startAnimation;
    if (elapsedTime > this.duration && !this.isRotate) {
      this.endWheelAnimation();
      return;
    }

    const offsetAngle = this.getOffsetAngle(elapsedTime);
    let { cursorAngle } = this;
    if (this.isRotate) {
      cursorAngle = this.animateCursor();
    }
    this.drawSectors(
      this.sectorData,
      { cursor: this.colors.cursor, stroke: this.colors.stroke },
      {
        offset: offsetAngle,
        updateSector: this.updateCurrentSector.bind(this),
        angle: cursorAngle,
      }
    );
    this.rotateSectors(offsetAngle);
    requestAnimationFrame(() => this.animateWheel());
  }

  private changeWheelColors(colors: WheelColors): void {
    this.colors = colors;
    this.sectorData = this.sectorData.map((sector) => {
      const rgbArray = sector.rgbArray.map((color) => getOppositeShade(color));
      const color = getColorString(rgbArray);
      if (!this.startAnimation && this.currentTitleColor === sector.color) {
        this.currentTitleColor = color;
        this.toggleViewState(true, color);
      }
      return { ...sector, rgbArray, color };
    });

    this.drawSectors(this.sectorData, {
      cursor: this.colors.cursor,
      stroke: this.colors.stroke,
    });
  }

  private rotateSectors(offset: number): void {
    this.sectorData = this.sectorData.map((sector) => {
      let startAngle = sector.startAngle + offset;
      if (startAngle > CIRCLE.FULL_RADIAN) {
        startAngle -= CIRCLE.FULL_RADIAN;
      }
      return { ...sector, startAngle };
    });
  }

  private animateCursor(): number {
    const now = Date.now();
    const initialAngle = this.cursorAngle;
    const elapsedTime = now - this.cursorAnimationStartTimestamp;
    let progress = elapsedTime / this.cursorAnimationDuration;
    let bounce: number;
    this.cursorBounceAngle = this.calculateCursorAngle(now);

    if (progress <= HALF) {
      progress *= DOUBLE;
      bounce = Math.sin(progress * Math.PI) * -this.cursorBounceAngle;
    } else {
      progress *= DOUBLE;
      bounce = ONE - Math.sin(progress * Math.PI) * this.cursorBounceAngle;
    }

    this.cursorAngle = initialAngle - bounce;
    if (progress >= ONE) {
      this.isRotate = false;
      this.cursorAngle = ZERO;
      return ZERO;
    }
    return bounce;
  }

  private calculateCursorAngle(now: number): number {
    const elapsedTime = now - this.cursorAnimationStartTimestamp;
    const maxSpeed = this.cursorAnimationDuration / DOUBLE;
    const speedFactor = Math.max(ZERO, (maxSpeed - elapsedTime) / maxSpeed);

    return degreesToRadians(
      CURSOR.ANGLE.MIN + speedFactor * (CURSOR.ANGLE.MAX - CURSOR.ANGLE.MIN)
    );
  }

  private updateCurrentSector: UpdateSector = (
    startAngle,
    angle,
    title,
    color
  ) => {
    if (
      this.isAngleInCursorRange(startAngle, angle) &&
      (title !== this.currentTitle || color !== this.currentTitleColor)
    ) {
      if (this.isRotate) {
        this.cursorAngle -=
          Math.floor(this.cursorAngle / CIRCLE.FULL_RADIAN) *
          CIRCLE.FULL_RADIAN;
      }
      this.isRotate = true;
      this.cursorAnimationStartTimestamp = Date.now();
      this.audio.stopAudio(AudioName.strike);
      this.audio.playAudio(AudioName.strike);
      this.currentTitle = title;
      this.currentTitleColor = color;
      this.titleSection.textContent = title;
    }
  };

  private isAngleInCursorRange(startAngle: number, angle: number): boolean {
    const cursorAngle = normalizeAngle(this.startAngle);
    const sectorStart = normalizeAngle(startAngle);
    const sectorEnd = normalizeAngle(startAngle + angle);

    if (sectorStart < sectorEnd) {
      return cursorAngle >= sectorStart && cursorAngle <= sectorEnd;
    }
    return cursorAngle >= sectorStart || cursorAngle <= sectorEnd;
  }

  private getOffsetAngle(elapsedTime: number): number {
    const progress = getAbsoluteProgressAnimation(elapsedTime, this.duration);
    return (
      ((this.turnsCount * CIRCLE.FULL_RADIAN +
        Math.floor(Math.random() * CIRCLE.FULL_RADIAN)) /
        MAX_PERCENTAGE) *
      easeInOutQuad(progress)
    );
  }

  private endWheelAnimation(): void {
    this.audio.playAudio(AudioName.end);
    this.startAnimation = null;
    this.turnsCount = DEFAULT_SETTINGS.TURNS_COUNT;
    this.toggleViewState(true, this.currentTitleColor);
    this.audio.getButton().disabledElement(false);
  }

  private init(): void {
    const data = FileHandler.getInstance().loadLSData();
    if (!data) {
      return;
    }
    const weightSum = calculateWeightSum(data);
    let { startAngle } = this;
    data.forEach(({ weight, title }) => {
      const angle = calculateAngle(weightSum, Number(weight));
      const rgbArray = getRGB(this.colors.thinner);
      const color = getColorString(rgbArray);

      const sectorData: SectorData = {
        startAngle,
        angle,
        color,
        rgbArray,
        title,
        isTitle: angle > TEXT.MIN_ANGLE,
      };
      startAngle += angle;
      this.sectorData.push(sectorData);
    });
  }
}
