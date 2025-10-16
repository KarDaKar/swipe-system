import { FC } from 'react';
import { useDispatch } from 'react-redux';
import { useRouter } from 'next/navigation';
import { useTheme } from 'styled-components';
import { showModal } from '@/entities/modal';
import { SmallText } from '@/shared/ui';
import {
  IUser,
  UserStatus,
  UserVerificationStatus,
} from '@/shared/types/profile';

import { PersonInformationModal } from '@/features/person-information-modal';

import { CheckIcon, EditIcon } from './static/icons';
import {
  BrandText,
  CardContainer,
  Container,
  EditPhotoWrapper,
  ModerationIndicator,
  Name,
  NameWrapper,
  Photo,
  UserStatisticsWrapper,
  SectionContainer,
  Wrapper,
} from './styled';

import { useTranslation } from 'react-i18next';

interface UserCardProps {
  user: IUser;
}

export const UserCard: FC<UserCardProps> = ({ user }) => {
  const dispatch = useDispatch();
  const [t] = useTranslation('profile');
  const { colors } = useTheme();
  const { push } = useRouter();

  const handleOpenSelfProfile = () => {
    dispatch(
      showModal({
        component: PersonInformationModal,
        props: {
          person: user,
          section: 'all',
          currentSlide: 0,
          hasEmptyPaddings: true,
        },
        options: {},
      }),
    );
  };

  const handleEdit = () => {
    push('/edit');
  };

  return (
    <Wrapper>
      <CardContainer>
        <SectionContainer>
          <Container>
            <Photo
              onClick={handleOpenSelfProfile}
              src={user.photos[0].photo}
              width={200}
              height={200}
              alt={user.name}
            />
          </Container>

          <UserStatisticsWrapper>
            <div>
              <NameWrapper>
                <Name>
                  {user.name}, {user.age}
                </Name>
                {user.verificationStatus ===
                  UserVerificationStatus.VERIFIED && (
                  <CheckIcon color={colors.surfaceBrand} />
                )}
              </NameWrapper>
              <SmallText>{user.city.label}</SmallText>
            </div>
            <div onClick={handleOpenSelfProfile}>
              <BrandText>{t('how_people_see_me')}</BrandText>
            </div>
          </UserStatisticsWrapper>
          <EditPhotoWrapper onClick={handleEdit}>
            <EditIcon color={colors.surfaceContrast} />
            {user.userStatus === UserStatus.RECHECK && <ModerationIndicator />}
          </EditPhotoWrapper>
        </SectionContainer>
      </CardContainer>
    </Wrapper>
  );
};
