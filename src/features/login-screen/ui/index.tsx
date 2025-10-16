import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { useTheme } from 'styled-components';
import TelegramLoginButton, {
  TelegramUser,
} from '@v9v/ts-react-telegram-login';
import { apiURL } from '@/app/apiConfig';
import { SplashScreen } from '@/ui/splash-screen';
import { profileAPI } from '@/app/(profile)/profile/api';
import { updateUser } from '@/entities/profile';
import { SocialBlock } from '@/ui/navbar/ui/styled';
import {
  ButtonContainer,
  Container,
  DescriptionText,
  HeaderLastWord,
  HeaderText,
  MediumText,
  SmallText,
  SocialIcon,
  SocialRow,
} from './styled';

export const LoginScreen = () => {
  const { colors } = useTheme();
  const dispatch = useDispatch();
  const router = useRouter();

  const [isAuthorizing, setIsAuthorizing] = useState(false);

  const handleLink = (social: string) => () => {
    let link = null;

    switch (social) {
      case 'vk':
        link = 'https://vk.com/datingsoul';
        break;

      case 'tg':
        link = 'https://t.me/znakomstva1rf';
        break;
      case 'inst':
        link = 'https://instagram.com/dating.soul';
    }

    if (link && typeof window !== 'undefined') {
      const externalLink = document.createElement('a');
      externalLink.href = link;
      externalLink.target = '_blank';
      externalLink.click();
    }
  };

  const handleTelegramResponse = async (user: TelegramUser) => {
    const sendUserData = async () => {
      try {
        const response = await fetch(
          `${apiURL}/webapp/api/profile/correctly-auth`,
          {
            method: 'post',
            headers: new Headers({
              'Content-Type': 'application/json',
            }),
            body: JSON.stringify(user),
          },
        );

        const { token } = await response.json();
        if (typeof window === 'undefined') {
          return;
        }

        window.localStorage.setItem('userID', token);

        window.localStorage.setItem(
          'username',
          JSON.stringify(user['username']),
        );
        await fetchUserData();
        setIsAuthorizing(false);
      } catch (error) {
        console.error('Error fetching user data:', error);
      }
    };

    await sendUserData();
  };
  let id: any = null;

  const fetchUserData = async () => {
    if (typeof window !== 'undefined') {
      id = window.localStorage.getItem('userID');
    }
    if (id !== null) {
      try {
        const userData = await profileAPI.getUser(
          {},
          {},
          { forceRefresh: true },
        );

        if (userData.hasOwnProperty('name')) {
          dispatch(updateUser(userData));
          router.push('/profile');
        }

        if (!userData.hasOwnProperty('name')) {
          router.push('/create-account');
        }
      } catch (e) {
        if (e.response.status === 422) {
          router.push('/create-account');
        }

        console.error('Error fetching user data:', e);
      }
    }
  };

  if (isAuthorizing) {
    return <SplashScreen $layer />;
  }

  return (
    <>
      <HeaderText>
        Самое время найти себе человека по <HeaderLastWord>душе</HeaderLastWord>
      </HeaderText>

      <DescriptionText>
        Получай контакт понравившегося человека в Telegram в один клик и
        наслаждайся общением!
      </DescriptionText>

      <Container>
        <ButtonContainer>
          <TelegramLoginButton
            dataOnAuth={handleTelegramResponse}
            botName="facemeet_bot"
          />
        </ButtonContainer>
        <SmallText>
          Нажимая «Войти», ты соглашаешься с <br />
          Политикой конфиденциальности
        </SmallText>
      </Container>

      <MediumText>Мы в социальных сетях</MediumText>

      <SocialBlock>
        <SocialRow>
          <SocialIcon onClick={() => handleLink('vk')}>
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg">
              <g id="vk">
                <path
                  id="Vector"
                  d="M20.3462 7.5543C20.4773 7.1186 20.3461 6.79907 19.7258 6.79907H17.6709C17.1481 6.79907 16.9091 7.07549 16.7779 7.37909C16.7779 7.37909 15.7331 9.92685 14.2526 11.5789C13.7747 12.0595 13.5564 12.2113 13.2959 12.2113C13.1656 12.2113 12.9764 12.0595 12.9764 11.6238V7.5543C12.9764 7.03145 12.8255 6.79907 12.3898 6.79907H9.1608C8.83477 6.79907 8.63797 7.04083 8.63797 7.27133C8.63797 7.7661 9.37822 7.8804 9.45412 9.27472V12.2994C9.45412 12.9619 9.3351 13.0828 9.07275 13.0828C8.37652 13.0828 6.68239 10.5256 5.67695 7.59832C5.48112 7.02958 5.2834 6.80001 4.75867 6.80001H2.7047C2.11719 6.80001 2.00006 7.07643 2.00006 7.38003C2.00006 7.9254 2.69627 10.624 5.24311 14.1931C6.941 16.6303 9.33135 17.9515 11.509 17.9515C12.8143 17.9515 12.9754 17.6583 12.9754 17.1523V15.3101C12.9754 14.7235 13.1001 14.6054 13.5133 14.6054C13.8169 14.6054 14.3398 14.7591 15.5588 15.9332C16.9513 17.3256 17.1817 17.9506 17.9642 17.9506H20.0182C20.6048 17.9506 20.898 17.6573 20.7294 17.0782C20.5448 16.502 19.8795 15.6634 18.9968 14.671C18.517 14.1051 17.8002 13.496 17.5819 13.1914C17.2774 12.7988 17.3654 12.6255 17.5819 12.2769C17.5819 12.2769 20.0856 8.7528 20.3462 7.5543Z"
                  fill={colors.surfaceContrast}
                />
              </g>
            </svg>
          </SocialIcon>
          <SocialIcon onClick={() => handleLink('tg')}>
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg">
              <g id="telegram">
                <path
                  id="Vector"
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M17.7648 5.37622C17.981 5.28521 18.2177 5.25382 18.4501 5.28532C18.6826 5.31682 18.9024 5.41006 19.0866 5.55532C19.2708 5.70058 19.4127 5.89257 19.4976 6.11129C19.5825 6.33001 19.6071 6.56748 19.569 6.79897L17.5845 18.8363C17.392 19.9975 16.118 20.6633 15.0531 20.085C14.1624 19.6011 12.8394 18.8556 11.6494 18.0777C11.0544 17.6884 9.2318 16.4415 9.45575 15.5542C9.64827 14.7956 12.7107 11.9449 14.4608 10.2499C15.1476 9.5841 14.8344 9.19995 14.0232 9.81247C12.0081 11.3332 8.77505 13.6459 7.70577 14.2969C6.7625 14.8708 6.27078 14.9689 5.68278 14.8708C4.61003 14.6923 3.61515 14.4158 2.80315 14.079C1.7059 13.624 1.75928 12.1155 2.80227 11.6762L17.7648 5.37622Z"
                  fill={colors.surfaceContrast}
                />
              </g>
            </svg>
          </SocialIcon>
          <SocialIcon onClick={() => handleLink('inst')}>
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg">
              <g id="icons8-instagram 1">
                <path
                  id="Vector"
                  d="M7.99846 2.40002C4.91126 2.40002 2.40002 4.91359 2.40002 8.00159V16.0016C2.40002 19.0888 4.91359 21.6 8.00159 21.6H16.0016C19.0888 21.6 21.6 19.0865 21.6 15.9985V7.99846C21.6 4.91126 19.0865 2.40002 15.9985 2.40002H7.99846ZM17.6 5.60002C18.0416 5.60002 18.4 5.95842 18.4 6.40002C18.4 6.84162 18.0416 7.20002 17.6 7.20002C17.1584 7.20002 16.8 6.84162 16.8 6.40002C16.8 5.95842 17.1584 5.60002 17.6 5.60002ZM12 7.20002C14.6472 7.20002 16.8 9.35282 16.8 12C16.8 14.6472 14.6472 16.8 12 16.8C9.35282 16.8 7.20002 14.6472 7.20002 12C7.20002 9.35282 9.35282 7.20002 12 7.20002ZM12 8.80002C11.1513 8.80002 10.3374 9.13717 9.73728 9.73728C9.13717 10.3374 8.80002 11.1513 8.80002 12C8.80002 12.8487 9.13717 13.6626 9.73728 14.2628C10.3374 14.8629 11.1513 15.2 12 15.2C12.8487 15.2 13.6626 14.8629 14.2628 14.2628C14.8629 13.6626 15.2 12.8487 15.2 12C15.2 11.1513 14.8629 10.3374 14.2628 9.73728C13.6626 9.13717 12.8487 8.80002 12 8.80002Z"
                  fill={colors.surfaceContrast}
                />
              </g>
            </svg>
          </SocialIcon>
        </SocialRow>
      </SocialBlock>
    </>
  );
};
