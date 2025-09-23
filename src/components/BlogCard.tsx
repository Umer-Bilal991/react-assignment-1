import React from 'react';

interface BlogPost {
  id: number;
  title: string;
  body: string;
  userId?: number;
}

interface BlogCardProps {
  post: BlogPost;
}

const BlogCard: React.FC<BlogCardProps> = ({ post }) => {
  // Create a shorter excerpt from the body
  const excerpt = post.body.length > 100 ? post.body.substring(0, 100) + '...' : post.body;

  return (
    <article className="bg-white rounded-lg shadow-md dark:bg-gray-800 hover:shadow-lg transition-shadow duration-300">
      <div className="p-6">
        <div className="flex items-center mb-4">
          <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded dark:bg-blue-900 dark:text-blue-300">
            Article
          </span>
          <span className="text-gray-500 text-sm ml-4 dark:text-gray-400">
            {Math.ceil(post.body.length / 100)} min read
          </span>
        </div>
        <h3 className="mb-2 text-xl font-bold tracking-tight text-gray-900 dark:text-white">
          {post.title}
        </h3>
        <p className="mb-4 text-gray-500 dark:text-gray-400">
          {excerpt}
        </p>
        <div className="flex items-center justify-between">
          <a
            href={`/blog/${post.id}`}
            className="inline-flex items-center font-medium text-blue-600 hover:text-blue-800 dark:text-blue-500 dark:hover:text-blue-400"
          >
            Read more
            <svg className="ml-2 w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </a>
        </div>
      </div>
    </article>
  );
};

export default BlogCard;
