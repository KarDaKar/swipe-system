export {};

declare global {
  interface Window {
    Telegram?: {
      WebApp: {
        initDataUnsafe?: Record<string, any>;
        expand?: () => void;
        close?: () => void;
        enableClosingConfirmation?: () => void;
        disableClosingConfirmation?: () => void;
        enableVerticalSwipes?: () => void;
        disableVerticalSwipes?: () => void;
        sendData?: (data: string) => void;
        ready?: () => void;
        showAlert?: (message: string, callback?: () => void) => void;
        showConfirm?: (
          message: string,
          callback?: (ok: boolean) => void,
        ) => void;
        showPopup?: (
          params: Record<string, any>,
          callback?: () => void,
        ) => void;
        MainButton?: {
          show?: () => void;
          hide?: () => void;
          setText?: (text: string) => void;
          onClick?: (callback: () => void) => void;
        };
        [key: string]: any;
      };
    };
  }
}
