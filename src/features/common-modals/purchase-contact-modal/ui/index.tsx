import { FC, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTheme } from 'styled-components';
import { Formik } from 'formik';
import { useTranslation } from 'react-i18next';
import { Nullable, SubscriptionType } from '@/shared/types/global';
import { ContactType, IPerson, SectionType } from '@/shared/types/matching';
import { Button, Loader, SectionText, SmallText } from '@/shared/ui';
import { HeartIcon, TopIcon } from './static/icons';
import { hideModal, showModal } from '@/entities/modal';
import { commonModals } from '@/features/common-modals';
import { shopAPI } from '@/features/shop/api';
import { profileAPI } from '@/app/(profile)/profile/api';
import { WishTypo } from '@/features/card-swiper/ui/styled';
import { InstagramIcon, TelegramIcon } from '@/ui/place/ui/static/icons';
import {
  contactLabel,
  validationSchema,
  initialValues,
  PossibleContacts,
} from './constants';
import {
  Wrapper,
  PersonWrapper,
  PersonAvatar,
  InformationWrapper,
  BottomSheetHeader,
  BadgesWrapper,
  BestInfoWrapper,
  BestInfoLabel,
  BestInfoContainer,
  AdditionalInfoWrapper,
  WishContainer,
  TextContainer,
  Option,
} from './styled';
import { toastService } from '@/shared/lib/toast';
import { LocationIcon } from '@/ui/feed-message-card/ui/location-icon';
import { chatAPI } from '@/shared/lib/api/chat-api';
import { useRouter } from 'next/navigation';
import { SubscriptionModal } from '@/ui/subscription-modal';
import { Limit } from '@/shared/types/likes';
import { Gender } from '@/shared/types/user';

export const getAvailableContacts = (person: IPerson, section: SectionType) => {
  const options = [];

  if (section === 'best') {
    options.push({
      type: ContactType.TELEGRAM,
      label: 'telegram',
      Icon: TelegramIcon,
    });
    return options;
  }

  if (!person.contacts || !person.contacts.includes('username')) {
    options.push({
      type: ContactType.TELEGRAM,
      label: 'telegram',
      Icon: TelegramIcon,
    });
  }

  if (
    person.instagram &&
    (!person.contacts || !person.contacts.includes('instagram'))
  ) {
    options.push({
      type: ContactType.INSTAGRAM,
      label: 'instagram',
      Icon: InstagramIcon,
    });
  }

  return options;
};

interface PurchaseContactModalProps {
  person: IPerson;
  contact: string;
  section: SectionType;
  hasTelegramOption?: boolean;
  hasChattingOption?: boolean;
}

export const PurchaseContactModal: FC<PurchaseContactModalProps> = ({
  person,
  section,
  hasTelegramOption = true,
  hasChattingOption = true,
}) => {
  const dispatch = useDispatch();
  const [t] = useTranslation('matching', { keyPrefix: 'modals.get_contact' });
  const { colors } = useTheme();
  const { push } = useRouter();

  const [contactsPrices, setContactsPrices] = useState<
    Nullable<{
      telegram: number;
      instagram: number;
      bothContacts: number;
    }>
  >(null);
  const [isTelegram, setIsTelegram] = useState(!hasChattingOption);
  const [isTelegramAllowed, setIsTelegramAllowed] = useState(false);
  const user = useSelector(state => state.profile.user);
  const isSelfUser = user.userId === person.userId;

  const purchasableContacts = getAvailableContacts(person, section);
  const possibleContacts = person.instagram
    ? PossibleContacts.HAS_BOTH_SOCIALS
    : PossibleContacts.HAS_ONE_SOCIAL;
  const hasPurchasableContacts =
    (person.contacts && person.contacts.length !== possibleContacts) ||
    !person.contacts;

  const personal =
    person.goals || person.wishes
      ? [...person.goals, ...person.wishes].filter(field => field !== null)
      : [];
  const userPersonal = [...user?.wishes, ...user?.goals];
  const isWishMutual = wish => {
    return userPersonal.some(field => wish.value === field.value);
  };
  const balance = useSelector(state => state.profile.user.balance);

  const handleOpenChat = (id: number) => () => {
    // dispatch(setCurrentChat(null));
    push(`/chats/${id}`);
    dispatch(hideModal('force'));
  };

  const handleCheckChat = async (userId: string) => {
    try {
      const { chatId } = await chatAPI.checkChat({}, { userId });

      if (chatId) {
        handleOpenChat(chatId)();
        return;
      }

      const { chatId: createdChatId } = await chatAPI.createChat(
        { type: section },
        { personID: userId, type: 'mutual' },
      );

      handleOpenChat(createdChatId)();
    } catch (error: any) {
      const status = error.response?.status;

      if (status === 423) {
        await toastService.show({
          title: 'Ошибка',
          description: 'Твоя анкета не размещена',
          type: 'error',
        });
        return;
      }

      if (status === 432) {
        const sub = user.currentSubscription;

        // нет подписки
        if (!sub) {
          dispatch(
            showModal({
              component: commonModals.subscriptionBasedLimit,
              props: { limitCause: Limit[Limit.CHATS_EXCEEDED] },
              options: {},
            }),
          );
          return;
        }

        // VIP подписка
        if (sub.id === SubscriptionType.BASIC) {
          await toastService.show({
            type: 'error',
            title: 'Лимит VIP исчерпан',
            description: 'Обнови подписку до Ultra, чтобы открыть больше чатов',
          });

          dispatch(
            showModal({
              component: SubscriptionModal,
              props: {
                subscription: {
                  name: 'ULTRA',
                  type: SubscriptionType.PREMIUM,
                  isTopSeller: true,
                  id: SubscriptionType.PREMIUM,
                },
              },
            }),
          );

          return;
        }

        // Ultra подписка
        if (sub.id === SubscriptionType.PREMIUM) {
          await toastService.show({
            type: 'error',
            title: 'Лимит исчерпан',
            description: 'Ты достиг лимита на сегодня. Попробуй снова завтра.',
          });

          return;
        }
      }

      // fallback
      await toastService.show({
        title: 'Ошибка',
        description: 'Что-то пошло не так',
        type: 'error',
      });
    }
  };

  const handleSuccessfulPurchase = contact => {
    dispatch(hideModal());

    dispatch(
      showModal({
        component: commonModals.contactPurchased,
        props: { person, contact },
        options: {},
      }),
    );
  };
  const onSubmit = async (values: { contact: number }) => {
    if (!isTelegram) {
      await handleCheckChat(person.userId);

      return;
    }
    if (contactsPrices[contactLabel[values.contact]].freeQueries! < 1) {
      dispatch(
        showModal({
          component: commonModals.paymentOptions,
          props: {
            balance,
            purchaseType: 'contact',
            price: contactsPrices[contactLabel[values.contact]].cost,
            requestBody: {
              contact: contactLabel[values.contact],
              purchaseID: person.userId,
            },
            onPurchase: () => handleSuccessfulPurchase(values.contact),
          },
          options: {},
        }),
      );

      return;
    }

    try {
      await shopAPI.contact(
        { contact: contactLabel[values.contact] },
        { id: person.userId },
      );
    } catch (e) {
      if (e.response.status === 428) {
        toastService.show({
          type: 'error',
          title: 'Ошибка приобретения контакта',
          description: 'Похоже, контакт пользователя нерабочий',
        });
      }
      if (e.response.status === 433) {
        toastService.show({
          type: 'error',
          title: 'Ошибка приобретения контакта',
          description: `${person.name} запретил${
            person.gender === Gender.MALE ? '' : 'а'
          } делиться своим телеграмом`,
        });
      }

      return;
    }
    handleSuccessfulPurchase(values.contact);
  };

  const onLoadContactPrices = async () => {
    const { prices, shareTelegram } = await profileAPI.contactPrices(
      {},
      { userId: person.userId },
      { forceRefresh: true },
    );

    setIsTelegramAllowed(shareTelegram);
    setContactsPrices(prices);
  };

  useEffect(() => {
    onLoadContactPrices();
  }, []);

  return (
    <div style={{ maxHeight: 'calc(100svh - 100px)' }}>
      <div>
        <TextContainer>
          <SectionText>Написать пользователю</SectionText>
          <SmallText>
            Ты можешь написать пользователю в Телеграм или внутри нашего
            приложения
          </SmallText>
        </TextContainer>
        <div
          style={{
            display: 'flex',
            width: '100%',
            justifyContent: 'flex-start',
            gap: '8px',
            marginBottom: '16px',
          }}>
          {hasChattingOption && (
            <Option isActive={!isTelegram} onClick={() => setIsTelegram(false)}>
              Внутри приложения
            </Option>
          )}
          {hasTelegramOption && isTelegramAllowed && (
            <Option isActive={isTelegram} onClick={() => setIsTelegram(true)}>
              Telegram
            </Option>
          )}
        </div>
        <Formik
          initialValues={initialValues(purchasableContacts)}
          validationSchema={validationSchema}
          onSubmit={onSubmit}>
          {({ handleSubmit, isSubmitting, isValid, values, setFieldValue }) => (
            <div>
              <Wrapper>
                <div style={{ position: 'relative' }}>
                  <BottomSheetHeader
                    width={500}
                    height={500}
                    alt="header"
                    src={require('@/shared/ui/static/images/bottom-sheet-header.png')}
                  />
                </div>
                <PersonWrapper>
                  <PersonAvatar
                    src={person.photos[0]}
                    width={100}
                    height={100}
                    alt={person.name}
                  />
                  <div
                    style={{
                      marginTop: '24px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '4px',
                    }}>
                    <SectionText>{person.name}</SectionText>
                    <SmallText>
                      <LocationIcon color={colors.surfaceEdge} />
                      {person.city}
                    </SmallText>
                  </div>
                  {person.place && (
                    <BestInfoContainer style={{ marginTop: '48px' }}>
                      <BestInfoWrapper>
                        <TopIcon color={colors.surfaceEdge} />
                        <BestInfoLabel>
                          {person.place?.global ?? person.place}
                        </BestInfoLabel>
                      </BestInfoWrapper>

                      <BestInfoWrapper>
                        <HeartIcon color={colors.surfaceEdge} />
                        <BestInfoLabel>
                          {person.likes?.global ?? person.likes}
                        </BestInfoLabel>
                      </BestInfoWrapper>
                    </BestInfoContainer>
                  )}
                </PersonWrapper>
                <AdditionalInfoWrapper>
                  {person.about ? (
                    <InformationWrapper>
                      <SmallText>{t('about')}</SmallText>
                      <SmallText style={{ color: colors.textMain }}>
                        {person.about}
                      </SmallText>
                    </InformationWrapper>
                  ) : null}
                  {personal.length > 0 && (
                    <InformationWrapper>
                      <SmallText>{t('wishes')}</SmallText>
                      <BadgesWrapper>
                        {personal.map(wish => (
                          <WishContainer
                            key={wish.value}
                            $isMutual={isWishMutual(wish.value) && !isSelfUser}>
                            <WishTypo
                              $isMutual={
                                isWishMutual(wish.value) && !isSelfUser
                              }>
                              {wish.label}
                            </WishTypo>
                          </WishContainer>
                        ))}
                      </BadgesWrapper>
                    </InformationWrapper>
                  )}
                </AdditionalInfoWrapper>
              </Wrapper>
              {hasPurchasableContacts && (
                <Button
                  onClick={handleSubmit}
                  disabled={isSubmitting || !isValid || !contactsPrices}
                  hasCallout={Boolean(contactsPrices) && isTelegram}
                  price={
                    isTelegram
                      ? contactsPrices
                        ? contactsPrices[contactLabel[values.contact]]
                            .freeQueries > 0
                          ? t('free_contacts', {
                              contacts:
                                contactsPrices[contactLabel[values.contact]]
                                  .freeQueries,
                            })
                          : contactsPrices[contactLabel[values.contact]].cost
                        : null
                      : user?.importantData?.freeChats > 0
                        ? t('free_contacts', {
                            contacts: user?.importantData?.freeChats,
                          })
                        : null
                  }>
                  {isTelegram ? (
                    contactsPrices ? (
                      t('button_purchase')
                    ) : (
                      <Loader size={40} />
                    )
                  ) : (
                    t('button_write')
                  )}
                </Button>
              )}
            </div>
          )}
        </Formik>
      </div>
    </div>
  );
};
