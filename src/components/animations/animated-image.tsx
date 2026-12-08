import Image, { type ImageProps } from "next/image";

interface AnimatedImageProps extends ImageProps { alt: string }

export function AnimatedImage({ alt, ...props }: AnimatedImageProps) {
  return (
    <div data-artwork className="relative h-full w-full overflow-hidden">
      <div data-art-image className="absolute -inset-x-[4%] -top-[7%] -bottom-[6%]">
        <Image alt={alt} {...props} />
      </div>
    </div>
  );
}
