import { imageVariants } from '../assets/image-variants';

export default function PortfolioImage({ src, alt, thumbnail = false, sizes, loading = 'lazy', ...props }) {
  const image = imageVariants[src];
  const responsive = image && image.thumbnailWidth < image.width;
  const sources = responsive ? [
    `${image.thumbnail} ${image.thumbnailWidth}w`,
    ...(image.medium ? [`${image.medium} ${image.mediumWidth}w`] : []),
    `${src} ${image.width}w`,
  ].join(', ') : undefined;

  return (
    <img
      alt={alt}
      src={thumbnail && image ? image.thumbnail : src}
      srcSet={!thumbnail ? sources : undefined}
      sizes={!thumbnail && responsive ? sizes : undefined}
      width={image?.width}
      height={image?.height}
      loading={loading}
      decoding="async"
      {...props}
    />
  );
}
