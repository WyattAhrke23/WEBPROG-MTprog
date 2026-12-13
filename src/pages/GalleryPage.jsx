import Gallery from '../components/Gallery.jsx'
import PageBanner from '../components/PageBanner.jsx'
import { photos } from '../data/photos.js'

export default function GalleryPage() {
  return (
    <section>
      <PageBanner title="Photo Gallery" text="Press View on a card. Use the arrow keys to browse and Esc to close." count={photos.length} countLabel="Photos" />
      <Gallery />
    </section>
  )
}
