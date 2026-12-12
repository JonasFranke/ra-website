import Image from "next/image";
import Link from "next/link";
import Stoff from "#/stoff.jpg";
import Stoffmuster from "#/stoffmuster.jpg";
import { Button } from "./ui/button";

export default function WelcomeComponent() {
  return (
    <section className="md:min-h-screen sm:h-min foreground background">
      <div className="md:flex md:flex-row p-10 py-20">
        <div className="md:basis-1/4" />
        <h1 className="uppercase text-xl md:basis-1/4 text-muted-foreground">
          Alles aus einer Hand – vom Aufmaß bis zur fertigen Dekoration Ihres
          Fensters
        </h1>
        <div className="md:basis-1/2 mt-3 md:mt-0">
          <p className="text-balance">
            Ich bin Maren Franke, Raumausstatterin seit mehr als 30 Jahren, und
            fertige in meinem eigenen Nähatelier alles in Handarbeit an.
          </p>
          <Link href="#contact" aria-labelledby="contactbutton">
            <Button className="my-3 cursor-pointer" id="contactbutton">
              Kontakt aufnehmen
            </Button>
          </Link>
          <br />
          <p className="text-balance font-bold">
            Handwerkliche Perfektion – individuell und maßgefertigt
          </p>
          <br />
          <p className="text-balance">
            Ich biete Ihnen eine große Stoffauswahl namhafter Hersteller an.
            Daraus fertige ich maßgeschneiderte Raffrollos, Dekoschals und
            Stores sowie Polster- und Sofakissen nach ihren Wünschen.
          </p>
          <br />
          <p className="text-balance font-bold">Meine Produktpalette</p>
          <ul className="text-balance list-disc">
            <li>
              Sicht- und Sonnenschutz:
              <ul className="list-disc pl-5">
                <li>Plissées</li>
                <li>Rollos</li>
                <li>Flächenvorhänge</li>
                <li>Vertikallamellen</li>
                <li>Jalousien</li>
              </ul>
            </li>
            <li>Gardinenstangen- und Schienen</li>
            <li>Stoffkollektionen namhafter Hersteller</li>
          </ul>
          <br />
          <Image
            src={Stoffmuster}
            alt="Maren Franke mit einem Stoffmuster in der Hand"
            loading="lazy"
            sizes="(min-width: 768px) 42vw, 100vw"
            placeholder="blur"
            className="h-auto md:w-10/12 sm:w-full"
          />
          <br />
          <p className="text-balance font-bold">
            Ich gebe Ihrem Fenster einen neuen Rahmen
          </p>
          <p className="text-balance">
            Ich berate Sie persönlich und individuell zu gewünschten Leistungen
            und Designs. Nach einem Aufmaß vor Ort erhalten Sie im nächsten
            Schritt ein verbindliches Angebot. Nach Auftragserteilung und
            fachgerechter Anfertigung in meinem Nähatelier, vereinbaren wir
            einen zeitnahen Montagetermin.
          </p>
          <br />
          <Image
            src={Stoff}
            alt="Maren Franke bei der Arbeit im Nähatelier"
            loading="lazy"
            sizes="(min-width: 768px) 42vw, 100vw"
            placeholder="blur"
            className="h-auto md:w-10/12 sm:w-full"
          />
          <br />
          <p className="text-balance font-bold">So erreichen Sie mich</p>
          <p className="text-balance">
            Nehmen Sie Kontakt zu mir auf – ich freue mich Ihren Fenstern einen
            neuen Look zu verpassen. Schreiben Sie mir eine Nachricht an{" "}
            <a
              href="mailto:info@raumausstattung-franke.com"
              className="underline underline-offset-1"
            >
              info@raumausstattung-franke.com
            </a>{" "}
            mit Ihren Wünschen sowie Kontaktdaten und ich melde mich bei Ihnen.
          </p>
        </div>
      </div>
    </section>
  );
}
