import { useCallback, useEffect, useRef } from 'react';

export function useAgram({ blockId, onReward, onError }) {
  const AdControllerRef = useRef<any>();
  const scriptLoadedRef = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const loadScript = () =>
      new Promise<void>((resolve, reject) => {
        if (window.Adsgram) {
          resolve();
          return;
        }

        const script = document.createElement('script');
        script.src = 'https://sad.adsgram.ai/js/sad.min.js';
        script.async = true;

        script.onload = () => resolve();
        script.onerror = () =>
          reject({
            error: true,
            done: false,
            state: 'load',
            description: 'Не удалось загрузить Adsgram script',
          });

        document.body.appendChild(script);
      });

    loadScript()
      .then(() => {
        try {
          AdControllerRef.current = window.Adsgram?.init({
            blockId,
          });
          scriptLoadedRef.current = true;
        } catch (e) {
          onError?.({
            error: true,
            done: false,
            state: 'init',
            description: 'Ошибка инициализации Adsgram',
          });
        }
      })
      .catch(onError);
  }, [blockId, onError]);

  const showAd = useCallback(async () => {
    // Ждём загрузки скрипта и инициализации
    if (!scriptLoadedRef.current || !AdControllerRef.current) {
      // Подождём 100 мс и попробуем снова (максимум 5 попыток)
      for (let i = 0; i < 5; i++) {
        if (scriptLoadedRef.current && AdControllerRef.current) break;
        await new Promise(res => setTimeout(res, 100));
      }
    }

    if (!scriptLoadedRef.current || !AdControllerRef.current) {
      onError?.({
        error: true,
        done: false,
        state: 'not_ready',
        description: 'Adsgram script ещё не загрузился',
      });
      return;
    }

    try {
      await AdControllerRef.current.show();
      onReward();
    } catch (result) {
      onError?.(result);
    }
  }, [onReward, onError]);

  return showAd;
}
