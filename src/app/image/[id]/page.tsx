import Image from "next/image";
import { use } from "react";
import BackButton from "~/app/components/BackButton";
import { referenceImages } from "~/app/components/ReferenceComponent";

export default function ImagePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  const image = referenceImages.find((image) => image.id === +id);

  if (!image) {
    return (
      <section className="md:min-h-screen sm:h-min background foreground">
        <p>Image not found</p>
      </section>
    );
  }

  return (
    <section className="flex flex-row md:min-h-screen sm:h-min background foreground p-5">
      <div className="pr-5">
        <BackButton />
      </div>
      <Image
        src={image.src}
        alt={image.alt}
        placeholder="blur"
        sizes="100vw"
        className="h-[calc(100vh-theme(padding.10))] w-auto"
      />
    </section>
  );
}
