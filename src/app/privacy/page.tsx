import BackButton from "../components/BackButton";

export default function PrivacyPage() {
  return (
    <>
      <div className="m-4 mb-0">
        <BackButton />
      </div>
      <section className="flex flex-col gap-4 px-6 md:px-20 m-4">
        <h1 className="text-3xl">Datenschutzerklärung</h1>
        <ol className="flex flex-col gap-4 ml-6 list-decimal">
          <li className="space-y-2">
            <h2 className="font-bold">Verantwortliche</h2>
            <address className="not-italic">
              Raumausstattung Franke, Inhaberin Maren Franke
              <br />
              Lilienthaler Heerstraße 354, 28357 Bremen
              <br />
              E-Mail:{" "}
              <a
                href="mailto:info@raumausstattung-franke.com"
                className="underline"
              >
                info@raumausstattung-franke.com
              </a>
            </address>
          </li>

          <li className="space-y-2">
            <h2 className="font-bold">Hosting bei Cloudflare Pages</h2>
            <p>
              Unsere Website wird über Cloudflare Pages gehostet, einen Dienst
              der Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107,
              USA. Beim Aufruf der Website werden technische Daten verarbeitet,
              insbesondere IP-Adresse, Browsertyp, Zeitpunkt des Zugriffs und
              aufgerufene Seiten. Wir selbst haben keinen Zugriff auf die
              detaillierten Protokolldaten, sondern erhalten nur
              zusammengefasste Nutzungsstatistiken.
            </p>
            <p>
              Die Verarbeitung dient der sicheren und fehlerfreien
              Bereitstellung der Website. Rechtsgrundlage ist unser berechtigtes
              Interesse daran (Art. 6 Abs. 1 lit. f DSGVO). Cloudflare
              verarbeitet die Daten in unserem Auftrag. Die Protokolldaten
              werden gelöscht, sobald sie für diese Zwecke nicht mehr
              erforderlich sind.
            </p>
            <p>
              Weitere Informationen:{" "}
              <a
                href="https://www.cloudflare.com/privacypolicy/"
                className="underline break-all"
              >
                https://www.cloudflare.com/privacypolicy/
              </a>
            </p>
          </li>

          <li className="space-y-2">
            <h2 className="font-bold">Spam-Schutz mit Cloudflare Turnstile</h2>
            <p>
              Zum Schutz unseres Kontaktformulars vor Spam und Missbrauch nutzen
              wir Cloudflare Turnstile. Der Dienst prüft, ob eine Eingabe von
              einem Menschen oder einem automatisierten Programm stammt. Dazu
              werden unter anderem IP-Adresse, Browser- und Geräteeigenschaften
              und Informationen zum Verhalten auf der Seite verarbeitet. Dabei
              können Cookies oder ähnliche Technologien eingesetzt werden.
            </p>
            <p>
              Rechtsgrundlage der Datenverarbeitung ist unser berechtigtes
              Interesse am Schutz der Website (Art. 6 Abs. 1 lit. f DSGVO). Der
              Zugriff auf Ihr Endgerät ist für den sicheren Betrieb des
              Formulars unbedingt erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG).
            </p>
          </li>

          <li className="space-y-2">
            <h2 className="font-bold">Kontaktformular und E-Mail</h2>
            <p>
              Wenn Sie uns über das Kontaktformular oder per E-Mail schreiben,
              verarbeiten wir Ihre Angaben (in der Regel Name, E-Mail-Adresse
              und Nachricht), um Ihre Anfrage zu beantworten. Betrifft die
              Anfrage einen Auftrag oder dessen Anbahnung, ist Rechtsgrundlage
              Art. 6 Abs. 1 lit. b DSGVO, sonst unser berechtigtes Interesse an
              der Beantwortung (Art. 6 Abs. 1 lit. f DSGVO).
            </p>
            <p>
              Die Angabe Ihrer Daten ist freiwillig. Ohne eine
              Kontaktmöglichkeit können wir Ihnen jedoch nicht antworten.
            </p>
            <p>
              Den Versand der Formularnachrichten übernimmt in unserem Auftrag
              der Dienst Resend (
              <a href="https://resend.com" className="underline break-all">
                https://resend.com
              </a>
              ), ein Angebot aus den USA. Resend speichert E-Mails
              einschließlich ihres Inhalts und Protokolldaten für 30 Tage. Unser
              E-Mail-Postfach wird von einem E-Mail-Dienstleister betrieben.
            </p>
            <p>
              Weitere Informationen:{" "}
              <a
                href="https://resend.com/legal/privacy-policy"
                className="underline break-all"
              >
                https://resend.com/legal/privacy-policy
              </a>
            </p>
          </li>

          <li className="space-y-2">
            <h2 className="font-bold">Übermittlung in die USA</h2>
            <p>
              Bei der Nutzung von Cloudflare und Resend werden personenbezogene
              Daten in den USA verarbeitet. Die Übermittlung stützt sich auf das
              EU-U.S. Data Privacy Framework (Art. 45 DSGVO) sowie auf
              Standardvertragsklauseln der EU-Kommission (Art. 46 Abs. 2 lit. c
              DSGVO). Eine Kopie der Klauseln finden Sie in den
              Auftragsverarbeitungsverträgen der Anbieter oder erhalten Sie auf
              Anfrage bei uns.
            </p>
          </li>

          <li className="space-y-2">
            <h2 className="font-bold">Cookies</h2>
            <p>
              Wir setzen keine Cookies zu Analyse- oder Werbezwecken ein. Im
              Rahmen des Spam-Schutzes kann Cloudflare Turnstile technisch
              notwendige Cookies setzen.
            </p>
          </li>

          <li className="space-y-2">
            <h2 className="font-bold">Speicherdauer</h2>
            <p>
              Ihre Anfragen speichern wir, solange dies für die Bearbeitung und
              mögliche Rückfragen erforderlich ist. Danach löschen wir sie,
              sofern keine gesetzlichen Aufbewahrungspflichten entgegenstehen,
              etwa für Geschäftsbriefe nach Handels- und Steuerrecht.
            </p>
          </li>

          <li className="space-y-2">
            <h2 className="font-bold">Ihre Rechte</h2>
            <p>
              Sie haben nach der DSGVO das Recht auf Auskunft (Art. 15),
              Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der
              Verarbeitung (Art. 18) und Datenübertragbarkeit (Art. 20). Eine
              erteilte Einwilligung können Sie jederzeit mit Wirkung für die
              Zukunft widerrufen (Art. 7 Abs. 3).
            </p>
            <p className="font-bold">
              Widerspruchsrecht (Art. 21 DSGVO): Verarbeiten wir Daten auf
              Grundlage berechtigter Interessen, können Sie dem jederzeit aus
              Gründen, die sich aus Ihrer besonderen Situation ergeben,
              widersprechen.
            </p>
          </li>

          <li className="space-y-2">
            <h2 className="font-bold">Beschwerderecht</h2>
            <p>
              Sie können sich bei einer Datenschutz-Aufsichtsbehörde beschweren
              (Art. 77 DSGVO). Für uns zuständig ist die Landesbeauftragte für
              Datenschutz und Informationsfreiheit der Freien Hansestadt Bremen
              (
              <a
                href="https://www.datenschutz.bremen.de"
                className="underline break-all"
              >
                https://www.datenschutz.bremen.de
              </a>
              ).
            </p>
          </li>
        </ol>
        <p>Stand: Januar 2027</p>
      </section>
    </>
  );
}
