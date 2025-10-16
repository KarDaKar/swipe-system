import { FC } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { Formik } from 'formik';
import { AxiosError } from 'axios';
import { Button, SectionText, SmallText } from '@/shared/ui';
import { hideModal } from '@/entities/modal';
import { matchingAPI } from '@/app/people/api';
import { toast } from 'react-toastify';
import { AddPhotoIcon } from '@/features/common-modals/select-photo-modal/ui/add-photo-icon';
import { updateUser } from '@/entities/profile';
import { initialValues } from './constants';
import {
  Photo,
  PhotosSection,
  Wrapper,
  TextWrapper,
  AddPhotoWrapper,
  ButtonsWrapper,
  RateWrapper,
  RateText,
} from './styled';

const t = {
  title: 'Выбери фото',
  description:
    'Выбери фотографию, которую будут видеть и оценивать пользователи',
  button_cancel: 'Отмена',
  button_confirm: 'Выбрать',
  success: {
    title: 'Фото выбрано!',
    description: 'Теперь оно доступно для оценок другим людям',
  },
  error: {
    title: 'Не удалось выбрать фото',
    description: 'Фото или анкета находятся на модерации',
  },
};

export const SelectPhotoModal: FC = () => {
  const dispatch = useDispatch();

  const userPhotos = useSelector(state => state.profile.user.photos);
  const { push } = useRouter();

  const currentPhotos = Array.from(
    { length: 6 },
    (_, index) => userPhotos[index] || null,
  );

  const onClose = () => dispatch(hideModal());
  const handleAddPhoto = () => {
    push('/profile');

    onClose();
  };
  const onSubmit = async (values: typeof initialValues) => {
    try {
      await matchingAPI.changePhoto({ position: values.ratedPhotoPosition });

      dispatch(
        updateUser({
          photos: userPhotos.map((photo, index) => ({
            ...photo,
            isRated: index === values.ratedPhotoPosition,
          })),
        }),
      );

      toast.success(t.success.title);
    } catch (e: AxiosError) {
      if (e.response.status == 424) {
        toast.error(t.error.description);
      }
    }

    onClose();
  };

  return (
    <div>
      <Formik initialValues={initialValues(userPhotos)} onSubmit={onSubmit}>
        {({ handleSubmit, setFieldValue, values }) => (
          <Wrapper>
            <TextWrapper>
              <SectionText>{t.title}</SectionText>
              <SmallText>{t.description}</SmallText>
            </TextWrapper>
            <PhotosSection>
              {currentPhotos.map(photo =>
                photo ? (
                  <div
                    key={photo.position}
                    onClick={() =>
                      setFieldValue('ratedPhotoPosition', photo.position)
                    }>
                    <Photo
                      src={photo.photo}
                      alt="photo"
                      width={400}
                      height={400}
                      $isSelected={values.ratedPhotoPosition === photo.position}
                    />
                    {photo.rate && (
                      <RateWrapper>
                        <RateText>{photo.rate}</RateText>
                      </RateWrapper>
                    )}
                  </div>
                ) : (
                  <AddPhotoWrapper onClick={handleAddPhoto}>
                    <AddPhotoIcon />
                  </AddPhotoWrapper>
                ),
              )}
            </PhotosSection>
            <ButtonsWrapper>
              <Button buttonTheme="secondary" isSmall onClick={onClose}>
                {t.button_cancel}
              </Button>
              <Button isSmall onClick={handleSubmit}>
                {t.button_confirm}
              </Button>
            </ButtonsWrapper>
          </Wrapper>
        )}
      </Formik>
    </div>
  );
};
