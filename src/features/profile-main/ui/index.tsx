import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { UserCard } from '@/ui/user-card';
import { IUser, IUserRating, UserStatus } from '@/shared/types/profile';
import { loadProfile } from '@/entities/profile';
import { profileAPI } from '@/app/(profile)/profile/api';
import { Loader } from '@/shared/ui';
import { Container, Wrapper } from './styled';

interface RootState {
  profile: {
    user: IUser;
    rating: IUserRating;
  };
}

export const ProfileMain = () => {
  const dispatch = useDispatch();

  const profile = useSelector((state: RootState) => state.profile);
  const { user, rating } = profile;

  const onLoadUser = async () => {
    const newProfile = await profileAPI.getUser(
      {},
      {},
      {
        onSoftRefresh: newUser => {
          dispatch(
            loadProfile({
              user: newUser,
            }),
          );
        },
      },
    );
    dispatch(loadProfile({ user: newProfile }));
  };

  useEffect(() => {
    onLoadUser();
  }, []);

  if (!user.photos) {
    return (
      <div style={{ marginTop: '20svh' }}>
        <Loader size={120} />
      </div>
    );
  }

  return (
    <Container>
      <Wrapper>
        <UserCard user={user} rating={rating} />
      </Wrapper>
    </Container>
  );
};
