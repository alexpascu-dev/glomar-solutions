export type ProjectSlug = 'arcadiei' | 'icoanei' | 'central';

export type Project = {
  slug: ProjectSlug;
  mainImage: string;
  ghostImage: string;
  galleryImages: string[];
  progressImages: string[];
  interiorImages: string[];
  msgKey: string;
};

export const projects: Project[] = [
  {
    slug: 'arcadiei',
    mainImage: '/brand_assets/images/proiecte/arcadiei/Arcadiei-main.webp',
    ghostImage: '/brand_assets/images/proiecte/arcadiei/Arcadiei2.webp',
    galleryImages: [
      '/brand_assets/images/proiecte/arcadiei/Arcadiei1.webp',
      '/brand_assets/images/proiecte/arcadiei/Arcadiei2.webp',
      '/brand_assets/images/proiecte/arcadiei/Arcadiei3.webp',
      '/brand_assets/images/proiecte/arcadiei/Arcadiei4.webp',
      '/brand_assets/images/proiecte/arcadiei/Arcadiei5.webp',
    ],
    progressImages: [],
    interiorImages: [],
    msgKey: 'arcadiei',
  },
  {
    slug: 'icoanei',
    mainImage: '/brand_assets/images/proiecte/icoanei/Icoanei-main.webp',
    ghostImage: '/brand_assets/images/proiecte/icoanei/Icoanei1.jpg',
    galleryImages: [
      '/brand_assets/images/proiecte/icoanei/Icoanei1.jpg',
      '/brand_assets/images/proiecte/icoanei/Icoanei2.jpg',
      '/brand_assets/images/proiecte/icoanei/Icoanei3.jpg',
      '/brand_assets/images/proiecte/icoanei/Icoanei4.jpg',
    ],
    progressImages: [
      '/brand_assets/images/proiecte/icoanei/progress/Icoanei1r.webp',
      '/brand_assets/images/proiecte/icoanei/progress/Icoanei2r.webp',
      '/brand_assets/images/proiecte/icoanei/progress/Icoanei3r.webp',
    ],
    interiorImages: [],
    msgKey: 'icoanei',
  },
  {
    slug: 'central',
    mainImage: '/brand_assets/images/proiecte/central/CentralBoutique-main.webp',
    ghostImage: '/brand_assets/images/proiecte/central/Central1.jpg',
    galleryImages: [
      '/brand_assets/images/proiecte/central/Central1.jpg',
      '/brand_assets/images/proiecte/central/Central2.jpg',
      '/brand_assets/images/proiecte/central/Central3.jpg',
      '/brand_assets/images/proiecte/central/Central4.jpg',
    ],
    progressImages: [
      '/brand_assets/images/proiecte/central/progress/Central1.webp',
      '/brand_assets/images/proiecte/central/progress/Central2.webp',
      '/brand_assets/images/proiecte/central/progress/Central3.webp',
    ],
    interiorImages: [
      '/brand_assets/images/proiecte/central/interior/central1t.webp',
      '/brand_assets/images/proiecte/central/interior/central2t.webp',
      '/brand_assets/images/proiecte/central/interior/central3t.webp',
      '/brand_assets/images/proiecte/central/interior/central4.webp',
      '/brand_assets/images/proiecte/central/interior/central5.webp',
      '/brand_assets/images/proiecte/central/interior/central6.webp',
      '/brand_assets/images/proiecte/central/interior/central7.webp',
      '/brand_assets/images/proiecte/central/interior/central8.webp',
      '/brand_assets/images/proiecte/central/interior/central9.webp',
    ],
    msgKey: 'central',
  },
];

export function getProject(slug: ProjectSlug): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
