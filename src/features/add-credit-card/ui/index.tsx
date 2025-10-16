import { FC } from 'react';
import { AddIcon } from './static/icons';
import { AddText, Container, Wrapper } from './styled';
import { showModal } from '@/entities/modal';
import { useDispatch } from 'react-redux';
import { commonModals } from '@/features/common-modals';

export const AddCreditCard: FC = ({ t }) => {
  const dispatch = useDispatch();

  const handleAddNewCard = () => {
    dispatch(
      showModal({
        component: commonModals.addNewCard,
        options: {},
        props: {},
      }),
    );
  };

  return (
    <Container onClick={handleAddNewCard}>
      <Wrapper>
        <AddIcon />
      </Wrapper>
      <AddText>{t('cards.button_add_card')}</AddText>
    </Container>
  );
};
