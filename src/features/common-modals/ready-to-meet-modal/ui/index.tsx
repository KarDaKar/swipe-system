import { Button, SectionText, SmallText, Switch } from '@/shared/ui';
import styled, { useTheme } from 'styled-components';
import Image from 'next/image';
import { color } from '@/shared/lib/themes';
import { Gender } from '@/shared/types/user';
import { hideModal, showModal } from '@/entities/modal';
import { commonModals } from '@/features/common-modals';
import { useDispatch, useSelector } from 'react-redux';
import { TelegramIcon } from '@/features/common-modals/contact-purchased-modal/ui/static/icons';
import { ifProp } from 'styled-tools';
import { profileAPI } from '@/app/(profile)/profile/api';
import { updateUser } from '@/entities/profile';
import { useTranslation } from 'react-i18next';

export const ReadyToMeetModal = ({ person, section }) => {
  const dispatch = useDispatch();
  const { colors } = useTheme();
  const [t] = useTranslation('matching', { keyPrefix: 'modals.ready_to_meet' });

  const isUserReady = useSelector(state => state.profile.user.readyToMeet);

  const handleToggleReady = async () => {
    dispatch(updateUser({ readyToMeet: !isUserReady }));

    await profileAPI.toggleReadyToMeet({
      ready_to_meet: !isUserReady,
    });
  };
  const handlePurchaseContact = () => {
    if (person.contacts?.includes('username')) {
      if (typeof window === 'undefined') return;

      const externalLink = document.createElement('a');
      externalLink.href = `https://t.me/${person.username}`;
      externalLink.target = '_blank';
      externalLink.click();

      return;
    }
    dispatch(
      showModal({
        component: commonModals.purchaseContact,
        options: {},
        props: { contact: 1, person, section },
      }),
    );
  };

  return (
    <Container>
      <SectionText>{t('title')}</SectionText>
      <PersonContainer>
        <Person>
          <PersonAvatar
            src={
              person.photos
                ? typeof person.photos[0] === 'string'
                  ? person.photos[0]
                  : person.photos[0].photo
                : person.photo
            }
            width={100}
            height={100}
            alt={person.name}
          />
          <TextContainer>
            <PersonName>{person.name}</PersonName>
            <SmallText>
              {t('confirmed_ready', {
                suffix: person.gender === Gender.MALE ? '' : 'а',
              })}
            </SmallText>
          </TextContainer>
        </Person>

        <ContactButton onClick={handlePurchaseContact}>
          <TelegramIcon color={colors.surfaceBrand} />
        </ContactButton>
      </PersonContainer>
      <Divider />
      <SwitchWrapper>
        <SwitchContainer onClick={handleToggleReady}>
          <SwitchLabel>
            <Indicator isActive={isUserReady} />
            <PersonName>{t('title')}</PersonName>
          </SwitchLabel>
          <Switch handleToggle={() => null} isActive={isUserReady} />
        </SwitchContainer>
        <SwitchDescription>{t('profile_ready_description')}</SwitchDescription>
      </SwitchWrapper>

      <Button onClick={() => dispatch(hideModal())}>
        {t('continue_search')}
      </Button>
    </Container>
  );
};

export const PersonAvatar = styled(Image)`
  width: 56px;
  height: 56px;
  border-radius: 56px;
  background: ${color('surfaceBrand')};
  object-fit: cover;
  border: 1px solid ${color('surfaceBrand')};
`;

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  gap: 24px;
`;

export const Person = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
  width: 100%;
`;
export const PersonContainer = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
  justify-content: space-between;
  width: 100%;
`;

export const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-width: calc(100vw - 150px);
`;

export const PersonName = styled(SectionText)`
  font-size: 16px;
  line-height: 18px;
`;

export const ContactButton = styled.div`
  border: none;
  background: ${color('surfaceBackgroundSecondary')};
  align-items: center;
  justify-content: center;
  display: flex;
  min-width: 40px;
  height: 40px;
  padding: 0;
  border-radius: 12px;
`;

export const Divider = styled.div`
  height: 1px;
  background: ${color('surfaceBackgroundSecondary')};
  width: 100%;
`;

export const SwitchContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: calc(100vw - 56px);
  background: ${color('surfaceBackgroundSecondary')};
  border-radius: 12px;
  padding: 12px;
`;

export const SwitchLabel = styled.div`
  display: flex;
  flex-direction: row;
  gap: 8px;
  align-items: center;
  max-width: calc(100vw - 100px);
`;

export const Indicator = styled.div`
  height: 12px;
  width: 12px;
  border-radius: 12px;
  background: ${ifProp(
    'isActive',
    color('surfaceSuccess'),
    color('surfaceDisabled'),
  )};

  transition: background 0.2s ease;
`;

export const SwitchWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;
export const SwitchDescription = styled(SmallText)`
  font-size: 13px;
`;
