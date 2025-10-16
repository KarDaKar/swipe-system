import { useDispatch } from 'react-redux';
import { Button, SectionText, SmallText } from '@/shared/ui';
import { useRouter } from 'next/navigation';
import { hideModal } from '@/entities/modal';
import { Wrapper, TextContainer } from './styled';

export const AdvancedFilterModal = () => {
  const dispatch = useDispatch();
  const { push } = useRouter();

  const handleGoToShop = () => {
    push('/shop');
    dispatch(hideModal('force'));
  };

  return (
    <Wrapper>
      <TextContainer>
        <SectionText>Продвинутые настройки поиска</SectionText>
        <SmallText>
          При наличии подписки ты сможешь включить дополнительные фильтры, а
          именно &#34;Только пользователи с подпиской&#34; и &#34;Только
          проверенные пользователи&#34;
        </SmallText>
      </TextContainer>
      <Button onClick={handleGoToShop}>В магазин</Button>
    </Wrapper>
  );
};
