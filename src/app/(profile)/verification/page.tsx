'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { useFormik } from 'formik';
import { mixed, object } from 'yup';
import styled from 'styled-components';
import Webcam from 'react-webcam';
import { profileAPI } from '@/app/(profile)/profile/api';
import { updateUser } from '@/entities/profile';
import { Button, SecondaryText, SectionText } from '@/shared/ui';
import { color } from '@/shared/lib/themes';
import { toastService } from '@/shared/lib/toast';

const t = {
  title: 'Верификация',
  description: 'Запиши короткое видео, где ты произносишь "Душа Рядом"',
  button_retry: 'Заново',
  button_send: 'Отправить',
};

const validationSchema = object().shape({
  video: mixed().required(),
});

const Page = () => {
  const dispatch = useDispatch();
  const webcamRef = useRef<Webcam>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const [recording, setRecording] = useState(false);
  const [videoURL, setVideoURL] = useState<string | null>(null);
  const [videoBlob, setVideoBlob] = useState<Blob | null>(null);
  const [permissionGranted, setPermissionGranted] = useState(false);

  const formik = useFormik({
    initialValues: { video: null },
    validationSchema,
    onSubmit: async () => {
      if (!videoBlob) {
        alert('Ошибка: Видео не найдено.');
        return;
      }
      const formData = new FormData();
      formData.append('file', videoBlob, 'verification.mp4');
      try {
        const { verificationStatus } = await profileAPI.verify(formData);
        dispatch(updateUser({ verificationStatus }));
        toastService.show({
          type: 'success',
          title: 'Отправлено!',
          description: 'Мы вскоре проверим твое видео',
        });
      } catch (error) {
        console.error('Ошибка отправки видео:', error);
        toastService.show({
          type: 'error',
          title: 'Не получилось отправить!',
          description: 'Пожалуйста, попробуй еще раз',
        });
      }
    },
  });

  const handleStartRecording = useCallback(async () => {
    setRecording(true);
    const stream = await navigator.mediaDevices.getUserMedia({
      video: true,
      audio: true,
    });
    mediaRecorderRef.current = new MediaRecorder(stream, {
      mimeType: 'video/mp4',
    });
    const chunks: Blob[] = [];
    mediaRecorderRef.current.ondataavailable = e => chunks.push(e.data);
    mediaRecorderRef.current.onstop = () => {
      const blob = new Blob(chunks, { type: 'video/mp4' });
      setVideoBlob(blob);
      setVideoURL(URL.createObjectURL(blob));
      formik.setFieldValue('video', blob);
      stream.getTracks().forEach(track => track.stop());
    };
    mediaRecorderRef.current.start();
    setTimeout(() => {
      mediaRecorderRef.current?.stop();
      setRecording(false);
    }, 7000);
  }, []);

  const handleRetry = () => {
    setVideoURL(null);
    setVideoBlob(null);
    handleStartRecording();
  };

  useEffect(() => {
    return () => {
      if (videoURL) URL.revokeObjectURL(videoURL);
    };
  }, [videoURL]);

  return (
    <Wrapper>
      <TextContainer>
        <SectionText>{t.title}</SectionText>
        <SecondaryText>{t.description}</SecondaryText>
      </TextContainer>

      <RecordingIndicatorWrapper>
        {!videoURL ? (
          <MirrorWrapper ref={webcamRef} audio={false} />
        ) : (
          <VideoWrapper src={videoURL} />
        )}
      </RecordingIndicatorWrapper>

      <BottomSection>
        <ButtonsWrapper>
          {videoURL && (
            <Button isSmall onClick={handleRetry} buttonTheme="secondary">
              {t.button_retry}
            </Button>
          )}

          {!videoURL ? (
            <Button onClick={handleStartRecording} disabled={recording}>
              {recording ? 'Идет запись...' : 'Начать запись'}
            </Button>
          ) : (
            <Button
              isSmall
              type="submit"
              onClick={formik.handleSubmit}
              disabled={!videoURL || formik.isSubmitting}>
              {t.button_send}
            </Button>
          )}
        </ButtonsWrapper>
      </BottomSection>
    </Wrapper>
  );
};

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  height: calc(100svh - 150px);
  justify-content: space-between;
  gap: 16px;
`;

const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const BottomSection = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 24px;
  width: 100%;
`;

const ButtonsWrapper = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
  justify-content: center;
  width: 100%;
`;

const RecordingIndicatorWrapper = styled.div`
  position: relative;
  width: calc(100vw - 32px);
  height: calc(100vw - 32px);

  @media (min-width: 1024px) {
    width: 300px;
    height: 300px;
  }
`;

const VideoWrapper = styled.video`
  width: 100%;
  height: 100%;
  border-radius: 50%;
  z-index: 10;
  object-fit: cover;
  padding: 1px;
  position: absolute;
  top: 0;
  left: 0;
  background-color: ${color('surfaceBrand')};
`;

const MirrorWrapper = styled(Webcam)`
  width: 100%;
  height: 100%;
  border-radius: 50%;
  z-index: 10;
  object-fit: cover;
  padding: 1px;
  position: absolute;
  top: 0;
  left: 0;
  background-color: ${color('surfaceBrand')};
`;
export default Page;
