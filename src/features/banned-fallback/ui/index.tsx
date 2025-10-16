import React from 'react';
import Image from 'next/image';
import { MainText, SectionText } from '@/shared/ui';

export const BannedFallback = () => {
  return (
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
      <SectionText>Вы были заблокированы по IP-адресу</SectionText>
      <MainText>
        Если считаете это ошибкой, напишите в{' '}
        <a
          href={'https://t.me/dusha_support_bot'}
          target="_blank"
          rel="noreferrer">
          поддержку
        </a>
      </MainText>
    </div>
  );
};
