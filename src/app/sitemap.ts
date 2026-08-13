import { MetadataRoute } from 'next';
import booksData from '@/data/books.json';
import reviewsData from '@/data/reviews.json';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://aqpi.com.br';

  const booksUrls = booksData.map((book) => ({
    url: `${baseUrl}/acervo/${book.slug}`,
    lastModified: new Date(book.createdAt),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  const reviewsUrls = reviewsData.map((review) => ({
    url: `${baseUrl}/resenhas/${review.slug}`,
    lastModified: new Date(review.publishedAt),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${baseUrl}/acervo`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/como-funciona`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/resenhas`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/sobre`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/contato`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    ...booksUrls,
    ...reviewsUrls,
  ];
}
