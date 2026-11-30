import { Gallery } from '../components/Gallery';
import { PageHeader } from '../components/PageHeader';
import { Section } from '../components/Section';
import { siteConfig } from '../config/site';

export function GalleryPage() {
  const { gallerySection } = siteConfig;

  return (
    <>
      <PageHeader eyebrow="Gallery" title={gallerySection.heading} />

      <Section id="gallery-grid" surface="canvas">
        <Gallery items={gallerySection.items} />
      </Section>
    </>
  );
}
