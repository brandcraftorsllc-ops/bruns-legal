// Image that is still to be generated (see docs/image-prompts.md).
// The file lives at /images/generated/<name>.jpg: replace it with the real
// image using the same filename. No code change needed.
export default function GenImage({ name, alt, className = '', eager = false, position }) {
  return (
    <img
      src={`/images/generated/${name}.jpg`}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={`gen-img ${className}`}
      style={position ? { objectPosition: position } : undefined}
    />
  );
}
