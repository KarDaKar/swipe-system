import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ifProp } from 'styled-tools';
import styled, { keyframes, useTheme } from 'styled-components';
import { color } from '@/shared/lib/themes';
import { Button, SectionText, SmallText, TinyText } from '@/shared/ui';
import { Logo } from './logo-icon';
import { HeartIcon } from './heart-icon';
import { authAPI } from '@/app/(auth-steps)/create-account/api';
import { analyticsAPI, registrationStep } from '@/shared/lib/api/analytics-api';

export const Introduction = ({ setStart }) => {
  const { colors } = useTheme();
  const [rows, setRows] = useState<string[][]>([]);
  const [t] = useTranslation('auth', { keyPrefix: 'create_profile.intro' });

  const onLoadPeople = async () => {
    const { photos } = await authAPI.intro();

    const perRow = Math.floor(photos.length / 3);
    const row1 = photos.slice(0, perRow);
    const row2 = photos.slice(perRow, perRow * 2);
    const row3 = photos.slice(perRow * 2, photos.length);

    setRows([row1, row2, row3]);
  };
  const generateMixedRow = (
    avatarList: string[],
    badgeText: string,
    isOutlined = false,
  ) => {
    let mixedRow: JSX.Element[] = [];

    avatarList.forEach((src, i) => {
      mixedRow.push(<Avatar key={`avatar-${src}-${i}`} imageUrl={src} />);

      if (Math.random() > 0.5 || i === Math.floor(avatarList.length / 2)) {
        mixedRow.push(
          <Badge key={`badge-${src}-${i}`} isOutlined={isOutlined}>
            {badgeText}
          </Badge>,
        );
      }

      if (Math.random() > 0.6) {
        mixedRow.push(
          <HeartIcon
            color={colors.surfaceBrandSecondary}
            key={`heart-${src}-${i}`}
          />,
        );
      }
    });

    return [...mixedRow, ...mixedRow];
  };

  const handleStartRegistration = async () => {
    analyticsAPI.register({ step: registrationStep.INTRO });
    setStart(true);
  };

  const handleOpenPolicy = () => {
    if (typeof window === 'undefined') {
      return;
    }
    window.open(
      'https://telegra.ph/Polzovatelskoe-soglashenie-11-15-3?clckid=7da976ff',
    );
  };
  useEffect(() => {
    onLoadPeople();
  }, []);

  return (
    <Container>
      <Logo />
      <div
        style={{
          overflow: 'hidden',
          width: 'calc(100vw - 32px)',
        }}>
        {rows.length === 3 && (
          <AvatarsGroup>
            <AvatarRow direction="right">
              <div>{generateMixedRow(rows[0], t('row1'))}</div>
            </AvatarRow>
            <AvatarRow direction="left">
              <div>{generateMixedRow(rows[1], t('row2'), true)}</div>
            </AvatarRow>
            <AvatarRow direction="right">
              <div>{generateMixedRow(rows[2], t('row3'))}</div>
            </AvatarRow>
          </AvatarsGroup>
        )}

        <TextWrapper>
          <Title>
            {t('title.part1')} <Highlight>{t('title.highlight')}</Highlight>
          </Title>
          <Subtitle>{t('subtitle')}</Subtitle>
        </TextWrapper>

        <ButtonWrapper>
          <Button onClick={handleStartRegistration}>{t('button')}</Button>
          <TermsText>
            {t('terms.before')}{' '}
            <Highlight onClick={handleOpenPolicy}>{t('terms.link')}</Highlight>.
          </TermsText>
        </ButtonWrapper>
      </div>
    </Container>
  );
};

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  height: calc(100svh - 56px);
  text-align: center;
  background-color: ${color('surfaceBackground')};
  padding: 24px 0 32px;

  @media (min-width: 1024px) {
    margin-left: -230px;
    height: 500px;
  }
`;

const Title = styled(SectionText)`
  font-size: 24px;
  line-height: 28px;
  font-weight: bold;
  margin-bottom: 10px;
`;

const Subtitle = styled(SmallText)`
  font-size: 16px;
  max-width: 80%;
  color: ${color('textMain')};
`;

const TermsText = styled(TinyText)`
  font-size: 12px;
  margin-top: 10px;
`;

const Highlight = styled.span`
  color: ${color('textBrand')};
  font-weight: bold;
`;

const scrollingRight = keyframes`
    from {
        transform: translateX(0);
    }
    to {
        transform: translateX(-100%);
    }
`;

const scrollingLeft = keyframes`
    from {
        transform: translateX(-100%);
    }
    to {
        transform: translateX(0);
    }
`;

const AvatarsGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin: 0px -16px 48px;
`;

const AvatarRow = styled.div<{ direction: 'left' | 'right' }>`
  display: flex;
  align-items: center;
  overflow: hidden;
  width: 100%;
  white-space: nowrap;

  > div {
    display: flex;
    align-items: center;
    gap: 4px;
    width: fit-content;

    animation: ${({ direction }) =>
        direction === 'right' ? scrollingRight : scrollingLeft}
      100s linear infinite;
  }
`;

const Avatar = styled.div<{ imageUrl: string }>`
  width: 64px;
  height: 64px;
  border-radius: 64px;
  object-fit: cover;
  background-color: ${color('surfaceBrand')};
  background: url(${props => props.imageUrl}) center/cover no-repeat;
`;

const ButtonWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-top: 32px;
`;

const TextWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
`;

const Badge = styled.div<{ isOutlined?: boolean }>`
  background: ${ifProp(
    'isOutlined',
    'transparent',
    color('surfaceBrandLight'),
  )};
  color: ${color('textMain')};
  font-size: 14px;
  font-family: Gilroy-Bold, sans-serif;
  padding: 0 32px;
  height: 64px;
  border-radius: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid ${ifProp('isOutlined', '#674CE0', 'transparent')};
`;
