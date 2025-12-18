import { api } from './api.ts'
import { Comment, Post } from '../types'

export const commentApi = api.injectEndpoints({
  endpoints: (builder) => ({
    createComment: builder.mutation<Comment, Partial<Comment>>({
      query: (newComments) => ({
        url: '/comments',
        method: 'POST',
        body: newComments
      })
    }),
    deleteComment: builder.mutation<void, string>({
      query: (commentsId) => ({
        url: '/comments' + commentsId,
        method: 'DELETE'
      })
    }),
  })
})

export const {useCreateCommentMutation, useDeleteCommentMutation} = commentApi

export const {
  endpoints: {
    createComment, deleteComment
  }
} = commentApi