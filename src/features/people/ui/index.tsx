import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { useTheme } from 'styled-components';
import { matchingAPI, SwiperType } from '@/app/people/api';
import { showModal } from '@/entities/modal';
import { ILimits, Limit } from '@/shared/types/matching';
import { FilterIcon } from '@/ui/navbar/ui/filter-icon';
import { Filter } from '@/features/filter';
import { updateMatchingSection } from '@/entities/matching';
import { Nullable } from '@/shared/types/global';
import { CardSwiper } from '@/features/card-swiper';
import { GeolocationAccess } from '@/features/geolocation-access';
import { commonModals } from '@/features/common-modals';
import { showPopup } from '@/entities/popup';
import { promotionsAPI } from '@/shared/lib/api/promotions-api';
import { sections, actions } from '../constants';
import {
  DesktopWrapper,
  NavigationalPanel,
  IconContainer,
  TopWrapper,
  NavigationSection,
} from './styled';
import { CollapsibleSections } from '@/ui/collapsible-sections';
import { MasonryList } from '@/features/masonry-list';
import { useTelegramDetection } from '@/shared/lib/hooks';

export const People = () => {
  const dispatch = useDispatch();
  const { t: tMatching } = useTranslation('matching');

  const isTelegramMiniApp = useTelegramDetection();

  const filter = useSelector(state => state.matching.filters.bestPeople);

  const { colors } = useTheme();

  const currentlySetSection: SwiperType = useSelector(
    state => state.matching.section.matching,
  );

  const [currentSection, setCurrentSection] = useState<
    SwiperType | 'best' | 'rates'
  >(() => {
    return currentlySetSection ?? 'all';
  });

  const [currentSubsection, setCurrentSubsection] = useState(() => {
    if (currentlySetSection?.includes('_')) {
      return 1;
    }
    return 0;
  });
  const [coordinates, setCoordinates] = useState(null);
  const [accesses, setAccesses] = useState<Nullable<ILimits>>(null);

  const handleCoordinates = locations => {
    setCoordinates(locations);
    setCurrentSection('nearby');
    setCurrentSubsection(0);
  };

  const handleSection = selectedSection => () => {
    if (accesses[selectedSection] !== Limit.ALLOWED) {
      dispatch(
        showModal({
          component:
            commonModals[
              [
                Limit.LIMIT_EXCEEDED,
                Limit.LOW_RATING,
                Limit.LOWEST_RATING,
                Limit.SUBSCRIPTION_NEEDED,
              ].includes(accesses[selectedSection])
                ? 'subscriptionBasedLimit'
                : 'accessLimited'
            ],
          props: { limitCause: Limit[accesses[selectedSection]] },
        }),
      );

      return;
    }

    if (currentSection !== 'nearby' && selectedSection === 'nearby') {
      dispatch(
        showModal({
          component: GeolocationAccess,
          props: { setCoordinates: handleCoordinates },
          options: {},
        }),
      );

      return;
    }

    if (selectedSection !== currentSection) {
      setCurrentSubsection(0);
    }
    dispatch(updateMatchingSection(selectedSection));
    setCurrentSection(selectedSection);
  };

  const handleOpenFilter = () => {
    dispatch(showModal({ component: Filter, props: {}, options: {} }));
  };

  const onLoadUserLimits = async () => {
    const currentLimits = await matchingAPI.limits();
    setAccesses(currentLimits);
  };

  const onLoadPromotion = async () => {
    const { isActive, realPrices } = await promotionsAPI.getActivePromotion();

    if (!isActive || isTelegramMiniApp) {
      return;
    }

    dispatch(
      showPopup({
        component: commonModals.promotion,
        props: { prices: realPrices },
      }),
    );
  };

  const initializedRef = useRef(false);

  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;

    onLoadUserLimits();
    onLoadPromotion();
  }, []);

  useEffect(() => {
    if (currentlySetSection === null) {
      return;
    }

    setCurrentSection(currentlySetSection);
  }, [currentlySetSection]);

  return (
    <DesktopWrapper>
      <NavigationalPanel
        style={{
          justifyContent:
            currentSection === 'nearby' ? 'space-between' : 'flex-start',
          paddingTop:
            typeof window !== 'undefined' &&
            window.Telegram?.WebApp.initData &&
            ['ios', 'android'].includes(window.Telegram?.WebApp.platform)
              ? '89px'
              : '0',
        }}
        isRelative={true}
        hasOffset={false}>
        <IconContainer
          onClick={handleOpenFilter}
          isTranslucent={false}
          style={{
            color: colors.textMain,
            fontSize: '14px',
            backgroundColor: colors.surfaceLight,
            borderRadius: 20,
          }}>
          <FilterIcon color={colors.surfaceContrast} />
          Фильтры
        </IconContainer>
        <NavigationSection>
          <CollapsibleSections
            t={tMatching}
            sections={sections}
            currentSection={currentSection}
            currentSubsection={currentSubsection}
            accesses={accesses}
            onPress={handleSection}
          />
        </NavigationSection>
      </NavigationalPanel>

      <TopWrapper>
        {['all'].includes(currentSection) && currentSubsection === 0 && (
          <div style={{ marginTop: '8px' }}>
            <CardSwiper
              type={currentSection as SwiperType}
              actions={actions[currentSection]}
            />
          </div>
        )}
        {currentSection === 'online' && (
          <MasonryList
            section="online"
            onLoadEndpoint={matchingAPI.online}
            refreshTrigger={filter}
            t={tMatching}
          />
        )}
      </TopWrapper>
    </DesktopWrapper>
  );
};
