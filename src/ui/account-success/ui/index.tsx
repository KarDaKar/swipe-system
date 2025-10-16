import React from 'react';
import { useRouter } from 'next/navigation';
import ArrowRight from '../../../../public/arrow-right.svg';
import { ButtonIcon, Container, DefaultText, HeaderText } from './styled';
import { Button } from '@/shared/ui';

export const AccountSuccess = () => {
  const router = useRouter();

  const handleClick = () => {
    router.push('/people');
  };

  return (
    <Container>
      <HeaderText>Поздравляем!</HeaderText>
      <DefaultText>Аккаунт успешно создан</DefaultText>

      <Button onClick={handleClick}>
        К анкетам
        <ButtonIcon src={ArrowRight} alt="" />
      </Button>
    </Container>
  );
};
