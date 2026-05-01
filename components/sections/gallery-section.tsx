import { galleryItems } from "@/data/site-content";
import { MediaGallery } from "@/components/ui/media-gallery";
import { SectionHeader } from "@/components/ui/section-header";
import { SectionWrapper } from "@/components/ui/section-wrapper";

export function GallerySection() {
  return (
    <SectionWrapper id="gallery" className="forest-surface forest-texture forest-pattern-soft">
      <SectionHeader
        eyebrow="Gallery"
        title="Stories from the field through photos and videos"
        description="Browse moments from classroom activities, community events, and grassroots interventions."
      />
      <MediaGallery items={galleryItems} />
    </SectionWrapper>
  );
}
