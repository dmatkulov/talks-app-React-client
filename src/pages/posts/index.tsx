import React from 'react';
import { useGetAllPostsQuery } from '@/app/services/postsApi.ts';
import { absoluteFullClasses } from '@heroui/react';
import CreatePost from '@/components/create-post';

const Posts = () => {
  const posts = useGetAllPostsQuery();
  return (
    <div className="mb-10 w-full">
      <CreatePost />
    </div>
  );
};

export default Posts;
