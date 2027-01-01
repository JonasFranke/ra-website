import BackButton from "../components/BackButton";

export default function ImpressumPage() {
  return (
    <>
      <div className="m-4 mb-0">
        <BackButton />
      </div>
      <section className="flex flex-col gap-4 px-6 md:px-20 m-4">
        <h1 className="text-3xl">Impressum</h1>

        <h2 className="font-bold">Angaben gemäß § 5 DDG</h2>
        <address className="not-italic">
          Raumausstattung Franke
          <br />
          Inhaberin: Maren Franke
          <br />
          Lilienthaler Heerstraße 354
          <br />
          28357 Bremen
        </address>

        <h2 className="font-bold">Kontakt</h2>
        <div>
          <p>
            E-Mail:{" "}
            <a
              href="mailto:info@raumausstattung-franke.com"
              className="underline break-all"
            >
              info@raumausstattung-franke.com
            </a>
          </p>
        </div>

        <h2 className="font-bold">
          Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG
        </h2>
        <p>DE 31 61 76 70 9</p>

        <h2 className="font-bold">Kammerzugehörigkeit</h2>
        <p>Mitglied der Handwerkskammer Bremen</p>
      </section>
    </>
  );
}
