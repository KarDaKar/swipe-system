import { FC } from 'react';
import { rgba } from 'polished';
import { color } from '@/shared/lib/themes';
import styled, { useTheme } from 'styled-components';
import { SectionText, SmallText } from '@/shared/ui';
import { ProgressGraphic } from './static/icons';
import { ifProp, prop } from 'styled-tools';
import { useSelector } from 'react-redux';
import { ArrowIcon } from '@/ui/user-card/ui/static/icons/arrow-icon';

interface RatingProps {
  type: 'primary' | 'secondary';
}

export const Rating: FC<RatingProps> = ({ type = 'primary' }) => {
  const { colors } = useTheme();
  const rating = useSelector(state => state.profile.rating) ?? 0;

  return (
    <div style={{ position: 'relative' }}>
      <Wrapper isSecondary={type === 'secondary'}>
        <Container isSecondary={type === 'secondary'}>
          {type === 'secondary' ? (
            <ArrowIcon color={colors.surfaceEdge} />
          ) : null}
          <TextContainer style={{ gap: type === 'primary' ? '8px' : '4px' }}>
            <RatingTitle
              style={{ fontSize: type === 'primary' ? '20px' : '16px' }}
              color={
                type === 'primary' ? color('textButton') : color('textMain')
              }>
              Твой рейтинг доверия
            </RatingTitle>
            <RatingDescriptionText
              color={
                type === 'primary'
                  ? color('textButton')
                  : color('textSecondary')
              }>
              {type === 'primary'
                ? 'Повышает интерес к твоей анкете и открывает доступ к дополнительному функционалу'
                : 'Повышай рейтинг и получай больше преимуществ'}
            </RatingDescriptionText>
          </TextContainer>

          <GraphicContainer>
            <ProgressGraphic
              percentage={Math.min(rating.rating, 100)}
              progressColor={
                type === 'primary'
                  ? rgba(colors.surfaceStatic, 0.65)
                  : colors.surfaceBrand
              }
              backgroundColor={rgba(
                type === 'primary' ? colors.surfaceStatic : colors.surfaceBrand,
                0.15,
              )}
              textColor={
                type === 'primary' ? colors.textButton : colors.textBrand
              }
              textSize={type === 'primary' ? 20 : 16}
              size={type === 'primary' ? 85 : 64}
              strokeWidth={10}
            />
          </GraphicContainer>
        </Container>
      </Wrapper>
    </div>
  );
};

export const Wrapper = styled.div`
  background: ${ifProp(
    'isSecondary',
    color('surfaceLight'),
    color('surfaceBrand'),
  )};
  border-radius: 20px;
  padding: 16px;
  overflow: hidden;
`;

export const RatingDescriptionText = styled(SmallText)`
  color: ${prop('color')};
  font-size: 13px;
`;

export const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-width: calc(100vw - 180px);
`;
export const Container = styled.div`
  display: flex;
  flex-direction: ${ifProp('isSecondary', 'row-reverse', 'row')};
  align-items: center;
  width: 100%;
  gap: ${ifProp('isSecondary', '16px', '20px')};
  justify-content: space-between;
`;

export const GraphicContainer = styled.div`
  position: relative;
`;

export const RatingTitle = styled(SectionText)`
  color: ${prop('color')};
`;
