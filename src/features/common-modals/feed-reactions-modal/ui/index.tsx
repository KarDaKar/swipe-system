import { useEffect, useState } from 'react';
import styled from 'styled-components';
import Image from 'next/image';
import { profileAPI } from '@/app/(profile)/profile/api';
import { initialMeta } from '@/shared/types/global';
import { color } from '@/shared/lib/themes';
import { Button, Loader, SectionText, SmallText } from '@/shared/ui';
import { usePersonCard } from '@/shared/lib/hooks';
import { AxiosError } from 'axios';
import { toastService } from '@/shared/lib/toast';

export const FeedReactionsModal = ({ messageID }) => {
  const onOpenCard = usePersonCard();

  const [isLoaded, setIsLoaded] = useState(false);
  const [reactions, setReactions] = useState([]);
  const [meta, setMeta] = useState(initialMeta);

  const onLoadReactions = async () => {
    try {
      const { data: currentReactions, meta: currentMeta } =
        await profileAPI.getReactions(
          {},
          {
            messageID,
            page: meta.nextPage,
          },
        );

      setReactions(prevState => [...prevState, ...currentReactions]);
      setMeta(currentMeta);
      setIsLoaded(true);
    } catch (error: AxiosError) {
      setIsLoaded(true);
      if (error.response.status === 423) {
        toastService.show({
          title: 'Не получилось загрузить реакции',
          type: 'error',
          description: 'Твоя анкета не опубликована',
        });
      }
    }
  };

  const reactionsPictures = [
    // { id: 0, reaction: 'heart' },
    // { id: 1, reaction: 'thumb' },
    // { id: 2, reaction: 'smile' },
    'heart',
    'thumb',
    'smile',
  ];

  useEffect(() => {
    onLoadReactions();
  }, []);

  // Группировка по userId
  const groupedReactions = reactions.reduce((acc, reaction) => {
    const existing = acc[reaction.userId];
    if (!existing) {
      acc[reaction.userId] = {
        userId: reaction.userId,
        name: reaction.name,
        age: reaction.age,
        photos: reaction.photos,
        reactionIds: [reaction.reactionId],
      };
    } else {
      if (!existing.reactionIds.includes(reaction.reactionId)) {
        existing.reactionIds.push(reaction.reactionId);
      }
    }
    return acc;
  }, {});

  const uniquePeople = Object.values(groupedReactions);

  return (
    <Container>
      <TextContainer>
        <SectionText>Реакции</SectionText>
        <SmallText>Те, кто отреагировал на твое сообщение</SmallText>
      </TextContainer>
      <PeopleContainer>
        {isLoaded ? (
          uniquePeople.length > 0 ? (
            uniquePeople.map(person => (
              <ReactedPersonContainer
                key={person.userId}
                onClick={onOpenCard(person.userId, 'feed')}>
                <PersonAvatar
                  src={person.photos[0]}
                  width={64}
                  height={64}
                  alt={person.name}
                />
                <PersonName>
                  {person.name}, {person.age}
                </PersonName>
                <ReactionsRow>
                  {person.reactionIds.map(id => (
                    <Image
                      key={id}
                      src={require(`./static/${reactionsPictures[id]}.png`)}
                      alt=""
                      width={20}
                      height={20}
                    />
                  ))}
                </ReactionsRow>
              </ReactedPersonContainer>
            ))
          ) : (
            <SmallText>Пока никто не отреагировал на твое сообщение</SmallText>
          )
        ) : (
          <Loader size={120} />
        )}
      </PeopleContainer>

      {reactions.length > 0 && meta.hasMorePages ? (
        <Button onClick={onLoadReactions}>Еще</Button>
      ) : null}
    </Container>
  );
};

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;
export const PeopleContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  max-height: 55svh;
  overflow: auto;
`;
export const ReactedPersonContainer = styled.div`
  display: flex;
  flex-direction: row;
  gap: 8px;
  align-items: center;
`;

export const PersonAvatar = styled(Image)`
  width: 40px;
  height: 40px;
  object-fit: cover;
  border-radius: 64px;
  background: ${color('surfaceBrand')};
`;

export const PersonName = styled(SmallText)`
  text-align: center;
  white-space: nowrap;
  color: ${color('textMain')};
  font-family: Gilroy-Bold, sans-serif;
`;

export const ReactionsRow = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 4px;
`;
