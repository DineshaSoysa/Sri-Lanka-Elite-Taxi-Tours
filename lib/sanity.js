import { createClient } from '@sanity/client'

export const client = createClient({
  projectId: 'k0gruvco',
  dataset: 'production',
  useCdn: true,
  apiVersion: '2024-01-01',
})