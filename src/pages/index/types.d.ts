/**
 * Конфигурация символа слота
 */
export interface SymbolConfig {
  /** Символ для отображения */
  char: string;
  /** Цвет фона в формате HEX */
  color: string;
  /** Множитель выигрыша (выигрыш = ставка × multiplier) */
  multiplier: number;
  /** Является ли символ джекпотом */
  isJackpot: boolean;
}

