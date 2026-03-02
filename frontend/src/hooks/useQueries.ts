import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Link } from '../backend';

const LINKS_KEY = ['links'];

export function useGetLinks() {
  const { actor, isFetching } = useActor();

  return useQuery<Link[]>({
    queryKey: LINKS_KEY,
    queryFn: async () => {
      if (!actor) return [];
      return actor.getLinks();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpdateLink() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      index,
      displayLabel,
      url,
    }: {
      index: number;
      displayLabel: string;
      url: string;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.updateLink(BigInt(index), displayLabel, url);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: LINKS_KEY });
    },
  });
}
