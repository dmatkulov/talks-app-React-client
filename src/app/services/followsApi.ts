import { api } from './api.ts';
import { Like } from '../types';

export const followsApi = api.injectEndpoints({
  endpoints: (builder) => ({
    followUser: builder.mutation<void, { followingId: string }>({
      query: (body) => ({
        url: '/follow',
        methid: 'POST',
        body: body,
      }),
    }),
    unfollowUser: builder.mutation<void, string>({
      query: (userId) => ({
        url: '/unfollow/' + userId,
        method: 'DELETE',
      }),
    }),
  }),
});

export const { useFollowUserMutation, useUnfollowUserMutation } = followsApi;

export const {
  endpoints: { followUser, unfollowUser },
} = followsApi;
