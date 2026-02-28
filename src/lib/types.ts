// Post type for Sanity blog posts
export interface Post {
  _id: string;
  title: string;
  slug: {
    current: string;
  };
  mainImage?: {
    asset: {
      _ref: string;
    };
  };
  excerpt?: string;
  body?: any[];
  author?: string;
  publishedAt?: string;
}
