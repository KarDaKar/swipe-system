import React, { useState, useEffect, useMemo } from 'react';
import {
  ErrorBoundary as ReactErrorBoundary,
  FallbackProps,
} from 'react-error-boundary';
import Image from 'next/image';
import { LayoutProvider } from '@/app/layoutProvider';
import { MainText, SectionText } from '@/shared/ui';
import { ErrorText } from '@/features/account-form/ui/styled';
import { useTheme } from 'styled-components';
import { devAPI } from '@/app/api/dev-api/api';
import { usePathname } from 'next/navigation';

interface IProps {
  children: React.ReactNode;
}

interface IErrorDetails {
  message: string;
  jsStack?: string;
  reactStack?: string;
  pathname?: string;
}

export const ErrorFallback: React.FC<
  FallbackProps & { errorDetails?: IErrorDetails }
> = ({ error, resetErrorBoundary, errorDetails }) => {
  const { colors } = useTheme();

  return (
    <LayoutProvider>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 16,
        }}>
        <Image
          src={require('@/shared/ui/static/images/mira-sad.png')}
          alt="произошла ошибка"
          width={300}
          height={300}
        />
        <SectionText>Что-то пошло не так</SectionText>
        <MainText>
          Напишите в нашу{' '}
          <a
            href={'https://t.me/dusha_support_bot'}
            target="_blank"
            rel="noreferrer">
            поддержку
          </a>
        </MainText>

        {errorDetails && (
          <div
            style={{
              margin: 16,
              maxWidth: 600,
              background: colors.surfaceLight,
              borderRadius: 16,
              padding: 8,
            }}>
            <ErrorText
              style={{
                whiteSpace: 'pre-wrap',
                fontSize: 12,
                color: colors.textMain,
                padding: 0,
              }}>
              {`Ошибка: ${errorDetails.message}.\n\nПроизошло на странице ${errorDetails.pathname}`}
            </ErrorText>
          </div>
        )}
      </div>
    </LayoutProvider>
  );
};

function isDevRuntime(): boolean {
  if (typeof window === 'undefined') return false;

  try {
    const nd = (window as any).__NEXT_DATA__;
    if (nd && typeof nd.dev !== 'undefined') {
      return Boolean(nd.dev);
    }
  } catch (e) {}

  try {
    const host = window.location.hostname || '';

    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host.endsWith('.local') ||
      host.startsWith('192.168.') ||
      host.startsWith('10.') ||
      host.startsWith('172.')
    ) {
      return true;
    }
  } catch (e) {}

  return false;
}

export const ErrorBoundary: React.FC<IProps> = ({ children }) => {
  const [errorDetails, setErrorDetails] = useState<IErrorDetails | undefined>();

  const pathname = usePathname();

  useEffect(() => {
    setErrorDetails(undefined);
  }, [pathname]);

  return (
    <ReactErrorBoundary
      resetKeys={[pathname]}
      FallbackComponent={props => (
        <ErrorFallback {...props} errorDetails={errorDetails} />
      )}
      onError={(error, info) => {
        setErrorDetails({
          message: error.message,
          jsStack: error.stack,
          reactStack: info.componentStack,
          pathname,
        });

        if (!isDevRuntime()) {
          devAPI.sendBugReport({
            path: pathname,
            content: `${error.message}`,
            stack: `JS Stack:\n${error.stack?.substring(
              0,
              400,
            )}\n\nReact Stack:\n${info.componentStack?.substring(0, 400)}`,
          });
        }
      }}>
      {children}
    </ReactErrorBoundary>
  );
};
