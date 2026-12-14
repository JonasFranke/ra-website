import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import Blumendeko from "#/references/blumendeko.webp";
import GrauerStoreWellenband from "#/references/grauer_store_wellenband.webp";
import Plissee2Fenster from "#/references/plissee_2_fenster.webp";
import PlisseeGelb from "#/references/plissee_gelb.webp";
import PlisseeModern from "#/references/plissee_modern.webp";
import PlisseeSonderanfertigung from "#/references/plissee_sonderanfertigung.webp";
import Primavera from "#/references/primavera.jpeg";
import Raffrollos from "#/references/raffrollos.webp";
import Raro from "#/references/raro.webp";
import Rund from "#/references/rund.webp";
import Deckenschiene from "#/references/schwarze_deckenschiene.webp";
import Sonderform from "#/references/sonderform.webp";
import { Masonry } from "./ui/masonry";

type Reference = {
  src: StaticImageData;
  alt: string;
  id: number;
};

export const referenceImages: Reference[] = [
  {
    id: 1,
    src: Blumendeko,
    alt: "Blumendeko",
  },
  {
    src: GrauerStoreWellenband,
    alt: "Grauer Store mit Wellenband",
    id: 2,
  },
  {
    src: Plissee2Fenster,
    alt: "Plissee am Fenster",
    id: 3,
  },
  {
    src: PlisseeGelb,
    alt: "Gelbes Plissee",
    id: 4,
  },
  {
    src: Deckenschiene,
    alt: "Deckenschiene in schwarz",
    id: 5,
  },
  {
    src: PlisseeModern,
    alt: "Modernes Plissee",
    id: 6,
  },
  {
    src: PlisseeSonderanfertigung,
    alt: "Plissee Sonderanfertigung",
    id: 7,
  },
  {
    src: Rund,
    alt: "Plissee an einem runden Fenster",
    id: 8,
  },
  {
    src: Sonderform,
    alt: "Plissee in einer Sonderform",
    id: 9,
  },
  {
    src: Raffrollos,
    alt: "Raffrollos",
    id: 10,
  },
  {
    src: Raro,
    alt: "Raffrollos an einem Fenster",
    id: 11,
  },
  {
    src: Primavera,
    alt: "Seitenschal Welle neben Wabenplissee",
    id: 12,
  },
];

export default function ReferenceComponent() {
  return (
    <div className="md:flex md:flex-row p-10 py-20">
      <div className="md:basis-1/4" />
      <h1 className="uppercase text-muted-foreground text-xl md:basis-1/4">
        Meine Referenzen
      </h1>
      <div className="md:basis-1/2">
        <Masonry>
          {referenceImages.map((image) => (
            <Link href={`/image/${image.id}`} key={image.id}>
              <Image
                src={image.src}
                alt={image.alt}
                key={image.id}
                sizes="(min-width: 1024px) 17vw, (min-width: 768px) 25vw, (min-width: 640px) 50vw, 100vw"
                className="mb-4 rounded-lg shadow-md"
                loading="lazy"
                placeholder="blur"
                style={{
                  maxWidth: "100%",
                  height: "auto",
                }}
              />
            </Link>
          ))}
        </Masonry>
      </div>
    </div>
  );
}
