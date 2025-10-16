import { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { useTheme } from 'styled-components';
import { IService } from '@/shared/types/shop';
import { SectionText, SmallText } from '@/shared/ui';
import { ArrowRightIcon } from '@/shared/ui/static/icons';
import { BadgeSvg } from './badge-svg';
import { Container, Wrapper, Label, TextContainer } from './styled';
import { SmallCoinIcon } from '@/ui/task/ui/static/icons';

export interface ServiceCardProps {
  service: IService;
  onPress: () => void;
  type?: 'secondary' | 'primary';
}

export const ServiceCard: FC<ServiceCardProps> = ({
  service,
  onPress,
  type = 'primary',
}) => {
  const { colors } = useTheme();
  const [t] = useTranslation('shop');
  return (
    <div onClick={onPress} style={{ position: 'relative', width: '100%' }}>
      <BadgeSvg label={service.label} />
      <Container isSecondary={type === 'secondary'}>
        <TextContainer>
          <Label>{service.name}</Label>
          <SmallText>{service.description}</SmallText>
        </TextContainer>
        <Wrapper>
          <div
            onClick={onPress}
            style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <SectionText>
              {t('price_from', { price: service.price })}
            </SectionText>
            <SmallCoinIcon />
          </div>
          {type === 'primary' && (
            <ArrowRightIcon color={colors.surfaceContrast} />
          )}
        </Wrapper>
      </Container>
    </div>
  );
};
