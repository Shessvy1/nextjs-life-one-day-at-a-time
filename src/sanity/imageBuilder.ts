import imageUrlBuilder from '@sanity/image-url';
import { client } from './client';

const { projectId, dataset } = client.config();

export const urlFor = (source: any) =>
  imageUrlBuilder({ projectId, dataset }).image(source);
