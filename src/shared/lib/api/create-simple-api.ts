import axios, { RawAxiosRequestHeaders, Method } from 'axios';
import camelCase from 'lodash/camelCase';
import * as logger from 'axios-logger';
import { fillEndpointTemplate } from './fill-endpoint-template';
import i18n from '@/shared/lib/i18n';
import { getUserFingerprint } from '@/shared/lib/api/get-fingerprint';

const convertKeysToCamelCase = <T>(data: T): T => {
  if (Array.isArray(data)) {
    return data.map(item => convertKeysToCamelCase(item)) as T;
  }

  if (typeof data === 'object' && data !== null) {
    const converted = {} as T;

    Object.keys(data).forEach(key => {
      const camelCaseKey = camelCase(key);

      converted[camelCaseKey as keyof T] = convertKeysToCamelCase(
        data[key as keyof T],
      );
    });

    return converted;
  }

  return data;
};

const getPreliminaryPlatform = (): 'android' | 'ios' | 'web' => {
  if (typeof navigator === 'undefined') return 'web';

  const ua = navigator.userAgent.toLowerCase();

  if (/android/.test(ua)) return 'android';
  if (/iphone|ipad|ipod/.test(ua)) return 'ios';

  return 'web';
};

export const createSimpleApi = (baseURL: string) => {
  return function createEndpoint<R = any, P = any, RP = any, O = any>(
    method: string,
    httpMethod: Method = 'GET',
    headers?: RawAxiosRequestHeaders,
  ) {
    const sendParamsInBody = ['POST', 'PUT', 'PATCH'].includes(httpMethod);

    if (method.indexOf('/') === 0) {
      console.error("Api calls can't start with /", { method });
    }

    return async (
      params: P = <P>{},
      routeParams: RP = {} as RP,
      opts: {
        useCache?: boolean; // включить кэш (по умолчанию true для GET)
        alwaysCache?: boolean; // статические запросы
        forceRefresh?: boolean; // игнорировать кэш и принудительно обновить
        softRefresh?: boolean; // отобразить кэш и мягко подгрузить данные
        onSoftRefresh?: (data: R) => void;
        cacheTTL?: number; // переопределить TTL для этого запроса (мс)
        cacheStorage?: 'memory' | 'localStorage' | 'both'; // куда сохранять
        logCache?: boolean; // логировать содержимое кэша при hit
      } = {},
    ): Promise<R> => {
      if (typeof window === 'undefined') {
        return;
      }

      const isTelegramMiniApp =
        typeof window !== 'undefined' && !!window.Telegram?.WebApp?.initData;
      const fastPlatform = getPreliminaryPlatform(); // android / ios / web
      const telegramPlatform =
        window.Telegram?.WebApp?.platform ?? fastPlatform;
      const userID = window.localStorage.getItem('userID');
      const storedLang = window?.localStorage.getItem('appLanguage');
      const rawLang = storedLang ?? i18n.language ?? 'ru';
      const userLanguage = rawLang === 'ru' ? 'ru' : 'en';

      const computedHeaders = userID
        ? {
            'user-id': userID,
            'is-telegram-client': isTelegramMiniApp.toString(),
            'user-platform': telegramPlatform,
            'X-LANGUAGE': userLanguage,
            'X-DEVICE-ID': getUserFingerprint(),
            'Content-Type': 'application/json',
            ...(headers ?? {}),
          }
        : {};

      const resolvedUrl = `${baseURL}/${fillEndpointTemplate(
        method,
        routeParams as any,
      )}`;

      const axiosResponse = await axios.request<R>({
        method: httpMethod,
        url: resolvedUrl,
        data: sendParamsInBody ? params : undefined,
        params: sendParamsInBody ? undefined : params,
        ...(params instanceof FormData
          ? { transformRequest: () => params }
          : {}),
        headers: userID ? computedHeaders : {},
      });

      const data = convertKeysToCamelCase<R>(axiosResponse.data);

      return data;
    };
  };
};

logger.setGlobalConfig({
  dateFormat: 'HH:MM:ss',
  headers: true,
  params: true,
});
