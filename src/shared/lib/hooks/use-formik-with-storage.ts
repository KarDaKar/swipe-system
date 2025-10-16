import { useEffect, useRef, useState } from 'react';
import { useFormik, FormikConfig, FormikValues } from 'formik';

const STORAGE_KEY = 'registration_draft';
const EXCLUDED_FIELDS = ['photos'];

export const useFormikWithStorage = <TValues extends FormikValues>(
  config: FormikConfig<TValues>,
) => {
  const [isMounted, setIsMounted] = useState(false);
  const restoredOnce = useRef(false);

  const formik = useFormik<TValues>({
    ...config,
    initialValues: config.initialValues,
  });

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted || restoredOnce.current) return;

    try {
      const saved =
        typeof window !== 'undefined' && localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);

        EXCLUDED_FIELDS.forEach(field => delete parsed[field]);

        const restored = {
          ...config.initialValues,
          ...parsed,
        };

        if (!('photos' in restored)) {
          restored.photos = Array.from({ length: 6 }, () => null);
        }

        formik.setValues(restored);
      }
    } catch (err) {
      console.warn('Ошибка при восстановлении черновика формы:', err);
    }

    restoredOnce.current = true;
  }, [isMounted]);

  useEffect(() => {
    if (!isMounted) return;

    const valuesToSave = { ...formik.values };
    EXCLUDED_FIELDS.forEach(field => delete valuesToSave[field]);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(valuesToSave));
    } catch (err) {
      console.warn('Ошибка при сохранении формы:', err);
    }
  }, [formik.values, isMounted]);

  const clearDraft = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  return {
    ...formik,
    clearDraft,
  };
};
