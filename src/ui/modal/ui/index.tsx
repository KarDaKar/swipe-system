import {
  FC,
  useCallback,
  useEffect,
  useRef,
  useState,
  MouseEventHandler,
  ReactNode,
} from 'react';
import { AnimatePresence } from 'framer-motion';
import { useTheme } from 'styled-components';
import { CloseIcon } from '@/shared/ui/static/icons';
import { Portal, createContainer } from './portal';
import { CloseButton, Content, Wrap } from './styled';

interface ModalProps {
  title?: any;
  hasTabBar?: boolean;
  onClose: () => void;
  children: ReactNode | ReactNode[];
  $big?: boolean;
  $report?: boolean;
  $rating?: boolean;
}

const MODAL_CONTAINER_ID = 'modal-container-id';

export const Modal: FC<ModalProps> = props => {
  const { colors } = useTheme();
  const { title, hasTabBar, onClose, children } = props;

  const rootRef = useRef<HTMLDivElement>(null);
  const [isMounted, setMounted] = useState(false);

  useEffect(() => {
    createContainer({ id: MODAL_CONTAINER_ID });
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleWrapperClick = (event: MouseEvent) => {
      const { target } = event;

      if (target instanceof Node && rootRef.current === target) {
        onClose?.();
      }
    };
    const handleEscapePress = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose?.();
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

  const handleClose: MouseEventHandler<HTMLDivElement | HTMLButtonElement> =
    useCallback(() => {
      onClose?.();
    }, [onClose]);

  return (
    isMounted && (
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
              $hasTabBar={hasTabBar}
              $rating={props.$rating}
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '0%' }}
              transition={{ ease: 'easeOut' }}>
              <CloseButton onClick={handleClose}>
                <CloseIcon color={colors.surfaceContrast} />
              </CloseButton>
              {title}
              {children}
            </Content>
          </Wrap>
        </AnimatePresence>
      </Portal>
    )
  );
};
