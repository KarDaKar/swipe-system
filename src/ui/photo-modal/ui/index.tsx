import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Field, FormikContext, useFormik } from 'formik';
import { useTranslation } from 'react-i18next';
import { useTheme } from 'styled-components';
import { apiURL } from '@/app/apiConfig';
import { Loader, Button, SectionText, SmallText } from '@/shared/ui';
import { hideModal } from '@/entities/modal';
import { TrashIcon } from '@/shared/ui/static/icons';
import { updateUser } from '@/entities/profile';
import { PhotoStatus, UserStatus } from '@/shared/types/profile';
import { PhotoForm, PhotoZone, RemoveButton, Zone } from './styled';
import { toastService } from '@/shared/lib/toast';

export const PhotoModal = ({ userPhotos }) => {
  const dispatch = useDispatch();
  const { colors } = useTheme();
  const [t] = useTranslation('profile', { keyPrefix: 'edit_photos' });

  const user = useSelector(state => state.profile.user);

  const initialPhotos = userPhotos
    .map(photo => photo || null)
    .concat(Array(6 - userPhotos.length).fill(null));

  const isPhotoEditingDisabled =
    [UserStatus.MODERATION, UserStatus.BANNED, UserStatus.DECLINED].includes(
      user.userStatus,
    ) || user.photosStatus === PhotoStatus.MODERATION;

  const [photos, setPhotos] = useState(initialPhotos);
  const [originalPhotos, setOriginalPhotos] = useState([...initialPhotos]);
  const [isLoading, setLoading] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

  const onPhotoChange = (index, event) => {
    const newPhoto = event.target.files ? event.target.files[0] : null;
    const updatedPhotos = [...photos];
    updatedPhotos[index] = newPhoto;
    setPhotos(updatedPhotos);
  };

  const removePhoto = index => {
    setPhotos(photos.map((photo, i) => (i === index ? null : photo)));
  };

  const onSubmit = async () => {
    if (!hasChanges) return;

    const formData = new FormData();
    photos.forEach((photo, index) => {
      formData.append(`photo_${index}`, photo ? photo : 'null');
    });

    if (typeof window === 'undefined') return;

    const userID = window.localStorage.getItem('userID');
    if (userID) formData.append('user_id', userID);

    try {
      setLoading(true);

      const res = await fetch(`${apiURL}/webapp/api/profile/edit-photos`, {
        method: 'POST',
        body: formData,
      });

      if (res.status === 424) {
        const errorData = await res.json();
        throw {
          response: {
            status: 424,
            data: errorData,
          },
        };
      }

      if (!res.ok) {
        throw new Error('Unexpected error');
      }

      const { userStatus, photosStatus } = await res.json();

      dispatch(updateUser({ userStatus, photosStatus }));
      await toastService.show({
        title: t('update_success_title'),
        description: t('update_success_description'),
        type: 'success',
      });
      setOriginalPhotos([...photos]);
      setHasChanges(false);
    } catch (error) {
      if (error?.response?.status === 424) {
        await toastService.show({
          type: 'error',
          title: t('update_error_title'),
          description:
            error.response.data.cause ?? t('update_error_default_description'),
        });
      } else {
        console.error('Ошибка обновления фото:', error);
      }
    } finally {
      setLoading(false);
      dispatch(hideModal());
    }
  };

  const value = useFormik({
    initialValues: {},
    onSubmit,
  });

  useEffect(() => {
    setHasChanges(JSON.stringify(photos) !== JSON.stringify(originalPhotos));
  }, [photos]);

  return (
    <>
      <SectionText>{t('title')}</SectionText>
      <SmallText>{t('note')}</SmallText>
      <FormikContext.Provider value={value}>
        <PhotoForm isDisabled={isPhotoEditingDisabled}>
          {photos.map((photo, index) => (
            <Field key={index} name={`photo_${index}`} type="file">
              {() => (
                <Zone
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    maxWidth: '200px',
                    borderRadius: '12px',
                    transition: 'transform 0.2s ease',
                  }}>
                  <input
                    type="file"
                    id={`photo_${index}`}
                    accept="image/*"
                    style={{ display: 'none' }}
                    disabled={isPhotoEditingDisabled}
                    onChange={event => onPhotoChange(index, event)}
                  />
                  {photo ? (
                    <PhotoZone
                      src={
                        photo instanceof File
                          ? URL.createObjectURL(photo)
                          : photo.photo
                      }
                      alt="photo"
                    />
                  ) : (
                    <AddIcon />
                  )}
                  {photo && (
                    <RemoveButton onClick={() => removePhoto(index)}>
                      <TrashIcon color={colors.surfaceError} />
                    </RemoveButton>
                  )}
                </Zone>
              )}
            </Field>
          ))}
          {isLoading ? (
            <Loader size={50} />
          ) : (
            hasChanges && (
              <Button
                onClick={value.handleSubmit}
                disabled={
                  value.isSubmitting || !photos.some(photo => photo !== null)
                }>
                {value.isSubmitting ? (
                  <Loader size={50} />
                ) : photos.some(photo => photo !== null) ? (
                  t('update_button')
                ) : (
                  t('upload_button')
                )}
              </Button>
            )
          )}
        </PhotoForm>
        {isPhotoEditingDisabled ? (
          <SmallText>{t('editing_disabled')}</SmallText>
        ) : null}
      </FormikContext.Provider>
    </>
  );
};

const AddIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none">
    <path
      opacity="0.4"
      d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
      fill="#674CE0"
    />
    <path
      d="M16 11.25H12.75V8C12.75 7.59 12.41 7.25 12 7.25C11.59 7.25 11.25 7.59 11.25 8V11.25H8C7.59 11.25 7.25 11.59 7.25 12C7.25 12.41 7.59 12.75 8 12.75H11.25V16C11.25 16.41 11.59 16.75 12 16.75C12.41 16.75 12.75 16.41 12.75 16V12.75H16C16.41 12.75 16.75 12.41 16.75 12C16.75 11.59 16.41 11.25 16 11.25Z"
      fill="#674CE0"
    />
  </svg>
);
