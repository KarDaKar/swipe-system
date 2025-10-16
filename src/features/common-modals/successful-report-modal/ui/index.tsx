import { FC } from 'react';
import { Button } from '@/shared/ui';
import { DescriptionText, MascotPicture, TitleText, Wrapper } from './styled';
import { hideModal } from '@/entities/modal';
import { useDispatch } from 'react-redux';

export const SuccessfulReportModal: FC = () => {
  const dispatch = useDispatch();

  const t = {
    title: 'Жалоба успешно отправлена!',
    description:
      'Мы обязательно рассмотрим вашу жалобу и примем соответствующеее решение.\n А пока можете продолжить пользоваться сервисом',
    button_to_dating: 'К анкетам',
  };

  const handleClose = () => {
    dispatch(hideModal());
  };

  return (
    <Wrapper>
      <TitleText>{t.title}</TitleText>
      <DescriptionText>{t.description}</DescriptionText>
      <MascotPicture
        src={require('./static/images/mira-like.png')}
        width={400}
        height={400}
        alt="Жалоба успешно отправлена"
      />
      <Button onClick={handleClose}>{t.button_to_dating}</Button>
    </Wrapper>
  );
};
