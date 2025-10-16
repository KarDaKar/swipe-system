import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Portal, createContainer } from './portal';
import { CloseIcon } from '@/shared/ui/static/icons';
import { CloseButton, Content, Wrap } from './styled';
import { useDispatch, useSelector } from 'react-redux';
import { hideModal, showModal } from '@/entities/modal';
import { useTheme } from 'styled-components';
import { ErrorBoundary } from 'react-error-boundary';
import { Button, MainText, SectionText, SmallText } from '@/shared/ui';

const MODAL_CONTAINER_ID = 'modal-id';

export const ModalSystem = () => {
  const dispatch = useDispatch();
  const { colors } = useTheme();

  const modals = useSelector(state => state.modal.modals);
  const activeModal =
    modals.length > 0
      ? modals[modals.length - 1]
      : {
          isVisible: false,
          component: null,
          props: {},
          options: {},
        };

  const { isVisible } = activeModal;
  const rootRef = useRef<HTMLDivElement>(null);

  const onClose = () => {
    document?.activeElement?.blur();
    dispatch(hideModal());
  };

  const handleWrapperClick = (event: MouseEvent) => {
    if (event.currentTarget === event.target) {
      onClose();
    }
  };

  useEffect(() => {
    createContainer({ id: MODAL_CONTAINER_ID });
    document.body.style.overflow = isVisible ? 'hidden' : 'auto';

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isVisible]);

  return (
    <Portal id={MODAL_CONTAINER_ID}>
      <AnimatePresence>
        {modals.map((modal, index) => {
          const { component: ModalComponent, props } = modal;
          const modalKey = modal.id ?? index;

          const ModalFallback: React.FC<{ onClose: () => void }> = ({
            onClose,
          }) => (
            <div
              style={{
                padding: 16,
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}>
              <MainText>Произошла ошибка в модальном окне</MainText>
              <SmallText>
                Напишите в нашу{' '}
                <a
                  href={'https://t.me/dusha_support_bot'}
                  target="_blank"
                  rel="noreferrer">
                  поддержку
                </a>
              </SmallText>
              <Button onClick={onClose} style={{ marginTop: 12 }}>
                Закрыть
              </Button>
            </div>
          );

          return (
            <Wrap
              key={modalKey}
              data-testid="wrap"
              onClick={handleWrapperClick}
              as={motion.div}
              initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
              animate={{ opacity: 1, backdropFilter: 'blur(4px)' }}
              exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
              transition={{ duration: 0.15, ease: 'easeOut' }}>
              <Content
                as={motion.div}
                initial={{ y: '100%' }}
                $hasEmptyPaddings={props.hasEmptyPaddings}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={{ ease: 'easeOut' }}>
                <CloseButton
                  style={{
                    backgroundColor: props.hasEmptyPaddings
                      ? 'rgba(0,0,0,0.34)'
                      : colors.surfaceBackground,
                    marginTop: props.hasEmptyPaddings ? '56px' : '-8px',
                    marginRight: props.hasEmptyPaddings ? '16px' : '0',
                  }}
                  onClick={onClose}>
                  <CloseIcon
                    color={
                      props.hasEmptyPaddings
                        ? colors.surfaceStatic
                        : colors.surfaceContrast
                    }
                  />
                </CloseButton>

                <ErrorBoundary
                  FallbackComponent={props => (
                    <ModalFallback onClose={onClose} />
                  )}
                  onError={() => {
                    dispatch(hideModal());
                    dispatch(
                      showModal({
                        component: ModalFallback,
                        props: {},
                        options: {},
                      }),
                    );
                  }}>
                  <ModalComponent {...props} />
                </ErrorBoundary>
              </Content>
            </Wrap>
          );
        })}
      </AnimatePresence>
    </Portal>
  );
};
