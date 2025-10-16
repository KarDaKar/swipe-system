import { useEffect, useRef } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Portal, createContainer } from './portal';
import { CloseIcon } from '@/shared/ui/static/icons';
import { CloseButton, Content, Wrap } from './styled';
import { useDispatch, useSelector } from 'react-redux';
import { useTheme } from 'styled-components';
import { hidePopup } from '@/entities/popup';

const MODAL_CONTAINER_ID = 'modal-id';

export const PopupSystem = () => {
  const dispatch = useDispatch();
  const { colors } = useTheme();

  const modal = useSelector(state => state.popup);
  const { isVisible, component: Component, props, options } = modal;

  const rootRef = useRef<HTMLDivElement>(null);

  const onClose = () => dispatch(hidePopup());

  useEffect(() => {
    createContainer({ id: MODAL_CONTAINER_ID });
  }, []);

  useEffect(() => {
    const handleWrapperClick = (event: MouseEvent) => {
      const { target } = event;

      if (target instanceof Node && rootRef.current === target) {
        onClose();
      }
    };
    const handleEscapePress = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    if (typeof window !== 'undefined') {
      window.addEventListener('click', handleWrapperClick);
      window.addEventListener('keydown', handleEscapePress);
    }

    return () => {
      if (typeof window !== 'undefined') {
        window.removeEventListener('click', handleWrapperClick);
        window.removeEventListener('keydown', handleEscapePress);
      }
    };
  }, [onClose]);

  return Component && isVisible ? (
    <Portal id={MODAL_CONTAINER_ID}>
      <AnimatePresence>
        <Wrap
          ref={rootRef}
          data-testid="wrap"
          initial={{ opacity: 0, backdropFilter: 'blur(0)' }}
          animate={{ opacity: 1, backdropFilter: 'blur(4px)' }}
          exit={{ opacity: 0, backdropFilter: 'blur(0)' }}
          transition={{ duration: 0.15, ease: 'easeOut' }}>
          <Content
            $report={props.$report}
            $big={props.$big}
            $rating={props.$rating}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 1 }}
            transition={{ ease: 'easeOut' }}>
            <CloseButton onClick={onClose}>
              <CloseIcon color={colors.surfaceContrast} />
            </CloseButton>
            <Component {...props} />
          </Content>
        </Wrap>
      </AnimatePresence>
    </Portal>
  ) : null;
};
