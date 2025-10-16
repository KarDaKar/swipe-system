import { FC, useEffect, useRef, useState } from 'react';
import { EmptyList } from '@/shared/ui';
import { updateUser } from '@/entities/profile';
import { Place } from '@/ui/place';
import {
  IOffsetPagination,
  Nullable,
  initialMeta,
} from '@/shared/types/global';
import { useDispatch } from 'react-redux';
import { placesAPI } from '@/app/places/api';
import { IPlace } from '@/shared/types/places';
import { Categories } from '@/ui/categories';
import { Loader } from '../../../../shared/ui/loader';
import { PlacesWrapper, Wrapper, Container, Gap, TitleText } from './styled';
import { placesT } from '@/features/places-modals';

export const FavoritePlacesModal: FC = () => {
  const dispatch = useDispatch();
  const t = placesT;

  const placesWrapperRef = useRef();

  const [isLoaded, setLoaded] = useState(false);
  const [categories, setCategories] = useState([]);
  const [currentCategoryId, setCurrentCategoryId] =
    useState<Nullable<number>>(null);
  const [places, setPlaces] = useState<IOffsetPagination<IPlace>>({
    data: [],
    meta: initialMeta,
  });

  const handleSelectCategory = async (newCategoryId: number) => {
    if (newCategoryId === currentCategoryId) return;

    setCurrentCategoryId(newCategoryId);

    const loadedPlaces = await placesAPI.getPlaces(
      {},
      { categoryID: newCategoryId, page: 1 },
    );

    placesWrapperRef?.current?.scrollToOffset({ animated: true, offset: 0 });

    setPlaces(loadedPlaces);
  };

  const onUpdatePlaces = async () => {
    if (!places.meta.hasMorePages) return;

    const loadedPlaces = await placesAPI.getPlaces(
      {},
      {
        page: places.meta.nextPage,
        categoryID: currentCategoryId,
      },
    );

    setPlaces(prevState => ({
      data: [...prevState.data, ...loadedPlaces.data],
      meta: loadedPlaces.meta,
    }));
  };

  const onLoadPlaces = async () => {
    if (!places.meta.hasMorePages) return;

    const { categories: loadedCategories } = await placesAPI.getCategories();

    setCategories(loadedCategories);
    setCurrentCategoryId(loadedCategories[0].id);

    const loadedPlaces = await placesAPI.getPlaces(
      {},
      {
        page: 1,
        categoryID: loadedCategories[0].id,
      },
    );

    setPlaces(loadedPlaces);
    setLoaded(true);
  };

  const onFavorite = async (placeID: number) => {
    setPlaces(prevState => ({
      ...prevState,
      data: prevState.data.map(place =>
        place.id === placeID
          ? {
              ...place,
              isFavorite: !place.isFavorite,
            }
          : place,
      ),
    }));

    placesAPI.favorite({}, { placeID });

    dispatch(
      updateUser({
        favoritePlaces: places.data
          .filter(place => place.isFavorite)
          .map(place => place.title),
      }),
    );
  };

  useEffect(() => {
    onLoadPlaces();
  }, []);

  return (
    <div style={{ maxHeight: 'calc(100svh - 100px)' }}>
      <Container>
        <TitleText>{t.favorite_places.title}</TitleText>
        <Categories
          currentCategory={currentCategoryId}
          categories={categories}
          onSelectCategory={handleSelectCategory}
        />

        <Wrapper>
          {isLoaded ? (
            places.data.length > 0 ? (
              <PlacesWrapper
                ref={placesWrapperRef}
                data={places.data}
                estimatedItemSize={450}
                onEndReached={onUpdatePlaces}
                onEndReachedThreshold={0.5}
                keyExtractor={(place: IPlace) => place.id}
                ItemSeparatorComponent={() => <Gap />}
                renderItem={({ item: place }: { item: IPlace }) => (
                  <Place
                    hasCompany={false}
                    place={place}
                    onFavorite={onFavorite}
                  />
                )}
              />
            ) : (
              <EmptyList title={t.favorite_places.empty_list} />
            )
          ) : (
            <div>
              <Loader size={150} />
            </div>
          )}
        </Wrapper>
      </Container>
    </div>
  );
};
