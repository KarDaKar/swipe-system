import { useDispatch } from 'react-redux';
import styled, { useTheme } from 'styled-components';
import { TinyText } from '@/shared/ui';
import { color } from '@/shared/lib/themes';
import { showModal } from '@/entities/modal';
import { EmotionsDescription } from '@/features/emotions-popup/emotions-description';
import { availableEmotions, emotionIcon } from '../constatnts';

export const EmotionsPopup = ({ popupProps, onClose }) => {
  const dispatch = useDispatch();
  const { colors } = useTheme();

  const icons = emotionIcon(colors);

  const handleConfirmAction = emotion => () => {
    if (emotion.id === 10000) {
      dispatch(showModal({ component: EmotionsDescription, props: {} }));
      return;
    }
    popupProps.emotions[emotion.id]();

    popupProps?.confirmAction(emotion);
    onClose();
  };

  return (
    <Container>
      {availableEmotions.map((emotion, index) => {
        const Icon = icons[emotion.id].Icon;
        return (
          <EmotionContainer
            key={emotion.id}
            onClick={handleConfirmAction(emotion)}>
            <Wrapper>
              <Icon color={icons[emotion.id].color} />
            </Wrapper>
            {index !== availableEmotions.length - 1 && <Divider />}
          </EmotionContainer>
        );
      })}
    </Container>
  );
};

export const Container = styled.div`
  width: 100%;
  border-radius: 100px;
  background: ${color('surfaceStatic')};
  margin-bottom: 0px;
`;

export const EmotionContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;
export const Wrapper = styled.div`
  padding: 3px;
  height: 53px;
  width: 100%;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;

export const EmotionLabel = styled(TinyText)`
  font-size: 12px;
`;

export const Divider = styled.div`
  background: rgba(181, 181, 181, 0.4);
  height: 1px;
  width: 44px;
  border-radius: 10px;
`;
