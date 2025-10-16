import { ChangeEvent, useState } from 'react';
import Image from 'next/image';
import { FormikContext } from 'formik';
import { useTheme } from 'styled-components';
import { SectionText, SecondaryText } from '@/shared/ui';
import { TrashIcon } from '@/shared/ui/static/icons';
import { InfoIcon } from '@/features/auth-photo-section/ui/info-icon';
import {
  AdContainer,
  CellContainer,
  Container,
  PhotoForm,
  PhotoZone,
  RemoveButton,
  TitleContainer,
  Zone,
} from './styled';
import { rgba } from 'polished';
import { useTranslation } from 'react-i18next';

export const AuthPhotoSection = ({ value }) => {
  const { colors } = useTheme();
  const [t] = useTranslation('auth', { keyPrefix: 'create_profile' });

  const [photoCount, setPhotoCount] = useState(1);

  const onPhotoChange = (
    index: number,
    event: ChangeEvent<HTMLInputElement>,
  ) => {
    const newPhotoFile = event.currentTarget.files?.[0] || null;
    const updatedPhotos = [...value.values.photos];
    updatedPhotos[index] = newPhotoFile;
    value.setFieldValue('photos', updatedPhotos);

    if (newPhotoFile && photoCount < 3) {
      setPhotoCount(photoCount + 1);
    }
  };

  const removePhoto = (index: number) => {
    const updatedPhotos = [...value.values.photos];
    updatedPhotos[index] = null;
    value.setFieldValue('photos', updatedPhotos);

    if (!updatedPhotos[photoCount - 1] && photoCount > 1) {
      setPhotoCount(photoCount - 1);
    }
  };

  return (
    <Container>
      <TitleContainer>
        <SectionText>{t('photos.title')}</SectionText>
      </TitleContainer>

      <FormikContext.Provider value={value}>
        <PhotoForm>
          {Array.from({ length: photoCount }).map((_, index) => (
            <CellContainer key={index}>
              <input
                style={{ display: 'none' }}
                type="file"
                id={`photo_${index}`}
                accept="image/*"
                onChange={event => onPhotoChange(index, event)}
              />

              <Zone htmlFor={`photo_${index}`}>
                {value.values.photos[index] ? (
                  <PhotoZone
                    src={URL.createObjectURL(value.values.photos[index])}
                    alt="photo"
                  />
                ) : (
                  <Image
                    src={require('./add-photo-icon.svg')}
                    alt="add-photo-icon"
                    width={20}
                    height={20}
                  />
                )}
                {value.values.photos[index] && (
                  <RemoveButton onClick={() => removePhoto(index)}>
                    <TrashIcon color={colors.surfaceError} />
                  </RemoveButton>
                )}
              </Zone>
            </CellContainer>
          ))}
        </PhotoForm>
      </FormikContext.Provider>

      <div
        style={{
          backgroundColor: rgba(colors.surfaceBrand, 0.1),
          padding: '12px',
          borderRadius: '16px',
        }}>
        <SecondaryText style={{ color: colors.textBrand }}>
          {t('photos.warning')}
        </SecondaryText>
      </div>
      <AdContainer>
        <InfoIcon />
        <div style={{ maxWidth: 'calc(100vw - 80px)' }}>
          <SecondaryText>{t('photos.hint')}</SecondaryText>
        </div>
      </AdContainer>
    </Container>
  );
};
