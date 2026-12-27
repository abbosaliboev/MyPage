import { imageVariants } from '../assets/image-variants';

export default function PortfolioImage({ src, alt, thumbnail = false, sizes, loading = 'lazy', ...props }) {
  const image = imageVariants[src];
  const responsive = image && image.thumbnailWidth < image.width;

  return (
    <img
      alt={alt}
      src={thumbnail && image ? image.thumbnail : src}
      srcSet={!thumbnail && responsive
        ? `${image.thumbnail} ${image.thumbnailWidth}w, ${src} ${image.width}w`
        : undefined}
      sizes={!thumbnail && responsive ? sizes : undefined}
      width={image?.width}
      height={image?.height}
      loading={loading}
      decoding="async"
      {...props}
    />
  );
}
