// Wortlaut der AGB für die Hundebetreuung vom 20.12.2026.
function CancellationTable({ rows }: { rows: readonly (readonly [string, string])[] }) {
  return (
    <table className="w-full table-fixed text-left text-sm leading-relaxed sm:text-base">
      <thead className="bg-grass">
        <tr>
          <th scope="col" className="px-3 py-3">
            Zugang der Absage vor Beginn
          </th>
          <th
            scope="col"
            className="w-[43%] px-2 py-3 text-right hyphens-manual max-[370px]:text-[.8125rem] sm:w-[34%] sm:px-3"
          >
            Stornierungs&shy;kosten
          </th>
        </tr>
      </thead>
      <tbody className="divide-y border-b">
        {rows.map(([notice, cost]) => (
          <tr key={notice}>
            <td className="px-3 py-3">{notice}</td>
            <td className="px-2 py-3 text-right font-semibold whitespace-nowrap sm:px-3">{cost}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export const sections = [
  {
    number: 1,
    title: 'Geltungsbereich und Vertragsgegenstand',
    content: (
      <>
        <p>
          Diese Allgemeinen Geschäftsbedingungen (AGB) gelten für die Verträge über
          Hundebetreuungsleistungen zwischen Michelle Wattenberg, handelnd unter der Bezeichnung
          Pfotenpfadfinder, nachfolgend „Pfotenpfadfinder“, und dem jeweiligen Auftraggeber. Sie
          gelten für Tages-, Urlaubs- und sonstige ausdrücklich vereinbarte Hundebetreuungen, soweit
          sie wirksam in den jeweiligen Betreuungsvertrag einbezogen werden.
        </p>
        <p>
          Die Veröffentlichung dieser AGB allein begründet weder eine Buchungs- noch eine
          Zahlungspflicht. Die Buchung richtet sich nach § 6.
        </p>
        <h3>a) Checkliste und Informationspflichten</h3>
        <p>
          Die für die Betreuung vorgesehene Checkliste ist Bestandteil des Betreuungsvertrages und
          vor Betreuungsbeginn einschließlich Anschrift und Kontaktdaten vollständig nach bestem
          Wissen auszufüllen. Insbesondere sind Notfallkontakte, Futter- und Medikamentenplan,
          Erkrankungen, Allergien, Verhaltensauffälligkeiten (z. B. Ängste, Unsicherheiten,
          reaktives Verhalten, Aggressionen), Probleme beim Alleinbleiben, Läufigkeit und sonstige
          betreuungsrelevante Umstände anzugeben. Änderungen sind unverzüglich mitzuteilen. Die
          Angaben ändern die gesetzlichen Beweislastregeln nicht.
        </p>
        <p>
          Fehlen für eine sichere Betreuung wesentliche Angaben oder sind sie erkennbar unrichtig,
          bittet Pfotenpfadfinder um Klärung. Noch nicht gebuchte Betreuungen dürfen bis dahin
          abgelehnt werden; für bestätigte Buchungen gilt § 3.
        </p>
        <h3>b) Probetermin und Gruppenverträglichkeit</h3>
        <p>
          Vor der ersten regulären Betreuung ist ein erfolgreicher, gesondert vereinbarter
          Probetermin erforderlich, zum Beispiel ein Probetag oder eine Probeübernachtung. Dabei
          werden das Verhalten des Hundes und seine Verträglichkeit mit der vorgesehenen Gruppe
          beurteilt.
        </p>
      </>
    ),
  },
  {
    number: 2,
    title: 'Pflichten des Auftraggebers',
    content: (
      <>
        <p>Der Auftraggeber verpflichtet sich:</p>
        <ul className="list-disc space-y-3 pl-5 marker:text-fern">
          <li>
            den Hund ordnungsgemäß geimpft, entwurmt und frei von Parasiten zu übergeben; ein
            aktueller Impfausweis ist vor der ersten Betreuung und anschließend auf Verlangen
            vorzulegen.
          </li>
          <li>
            den Hund frei von akuten oder ansteckenden Erkrankungen, akuten Schmerzen und
            entsprechenden Symptomen wie Durchfall, Erbrechen, Fieber, Husten, anhaltendem Niesen,
            starkem Nasen- oder Augenausfluss, ansteckenden Hauterkrankungen oder Parasitenbefall zu
            übergeben. Bekannte nicht ansteckende chronische Erkrankungen und erforderliche
            Medikamentengaben sind nach vorheriger Abstimmung zulässig, sofern eine sichere
            Betreuung gewährleistet ist.
          </li>
          <li>
            eine gültige Hundehalterhaftpflichtversicherung aufrechtzuerhalten; ein Nachweis ist vor
            der ersten Betreuung und anschließend auf Verlangen vorzulegen.
          </li>
          <li>den Hund behördlich angemeldet und gechippt zu haben.</li>
          <li>
            den Hund mindestens eine Stunde vor der Betreuung nicht zu füttern; abweichende
            tierärztliche Vorgaben sind vorab abzustimmen.
          </li>
        </ul>
        <h3>Maulkorb</h3>
        <p>
          Wenn nach fachlicher Einschätzung ein Maulkorb erforderlich ist, stellt der Auftraggeber
          einen geeigneten, passend sitzenden Maulkorb bereit und gewöhnt den Hund positiv daran. Er
          gestattet dessen Anlegen, soweit und solange dieser nach fachlicher Einschätzung zum
          Schutz von Menschen oder Tieren erforderlich ist. Die Verwendung erfolgt tierschutzgerecht
          unter Berücksichtigung von Gesundheitszustand und Maulkorbgewöhnung.
        </p>
        <h3>Medikamente und besondere Versorgung</h3>
        <p>
          Eine Medikamentengabe oder besondere Versorgung erfolgt nach vorheriger Abstimmung, soweit
          fachlich vertretbar und rechtlich zulässig. Der Auftraggeber stellt benötigte Medikamente
          in ausreichender Menge, eindeutig beschriftet und möglichst in der Originalverpackung
          bereit. Er übergibt eine aktuelle schriftliche Anweisung (in der Checkliste oder als
          gesonderten Dosierplan) zu Dosierung, Verabreichung, Einnahmezeit, Besonderheiten und
          gegebenenfalls tierärztlichen Vorgaben.
        </p>
        <p>
          Bei unklaren Angaben, fehlenden Medikamenten oder unsicherer Verabreichung hält
          Pfotenpfadfinder unverzüglich Rücksprache; notwendige Schutzmaßnahmen bleiben möglich.
        </p>
        <h3>Erreichbarkeit, Bring- und Abholzeiten</h3>
        <p>
          Der Auftraggeber ist während der Betreuung selbst erreichbar und zur Abholung in der Lage
          oder benennt vorab mindestens eine erreichbare, zur Abholung bevollmächtigte Ersatzperson
          mit Namen und Telefonnummer.
        </p>
        <p>
          Die vereinbarten Bring- und Abholzeiten sind verbindlich. Verspätungen oder absehbare
          Änderungen sind unverzüglich mitzuteilen; Änderungen bedürfen der Abstimmung. Bei einer
          vom Auftraggeber zu vertretenden verspäteten Abholung von mehr als 30 Minuten kann die
          notwendige zusätzliche Betreuungszeit ab Ablauf der ersten 30 Minuten nach dem vor der
          Buchung ausdrücklich vereinbarten Tarif abgerechnet werden.
        </p>
        <h3>Nichtabholung</h3>
        <p>
          Bei Nichtabholung versucht Pfotenpfadfinder unverzüglich, den Auftraggeber oder seine
          Ersatzperson zu erreichen. Ist die weitere Betreuung am vereinbarten Ort nicht möglich und
          niemand erreichbar, darf Pfotenpfadfinder erforderliche Notfallmaßnahmen ergreifen,
          einschließlich einer geeigneten, rechtlich zulässigen und erforderlichenfalls genehmigten
          anderweitigen Unterbringung. Über die Maßnahmen und den Aufenthaltsort des Hundes wird
          unverzüglich informiert.
        </p>
        <p>
          Für notwendige weitere Betreuung gilt der vorab vereinbarte Tarif. Unabhängig davon sind
          angemessene, erforderliche und nachgewiesene Mehrkosten (z. B. für Transport oder
          Ersatzunterbringung) nur zu ersetzen, soweit ein gesetzlicher Anspruch besteht. Eigene
          Pflichtverletzungen von Pfotenpfadfinder bleiben bei der Abrechnung zu berücksichtigen.
        </p>
        <h3>Läufigkeit</h3>
        <p>
          Läufige Hündinnen werden auch in Einzelbetreuung nicht angenommen. Bei bestehender oder
          voraussichtlich in die Betreuung fallender Läufigkeit bzw. erkennbaren Anzeichen
          informiert der Auftraggeber Pfotenpfadfinder vor Betreuungsbeginn und stellt eine
          geeignete alternative Betreuung einschließlich Abholung sicher.
        </p>
        <p>
          Beginnt die Läufigkeit während der Betreuung, informiert Pfotenpfadfinder den Auftraggeber
          unverzüglich. Die Hündin ist unverzüglich abzuholen und in die Ersatzbetreuung zu
          übergeben. Bis zur Übergabe sind geeignete Maßnahmen zur Vermeidung ungewollter Deckakte
          zu treffen. Ein Anspruch auf Fortsetzung besteht nicht; die Abrechnung richtet sich nach §
          3. Der Beginn der Läufigkeit allein begründet keine schuldhafte Pflichtverletzung.
        </p>
        <h3>Tierärztliche Behandlung</h3>
        <p>
          Ist eine sofortige tierärztliche Behandlung zum Wohl des Hundes notwendig, ist
          Pfotenpfadfinder bevollmächtigt, diese im Namen und auf Rechnung des Auftraggebers zu
          veranlassen. Soweit dies die Versorgung nicht verzögert, wird zuvor versucht, ihn oder
          seine Ersatzperson zu erreichen. Über die Behandlung wird unverzüglich informiert. Der
          Auftraggeber trägt die erforderlichen Behandlungskosten; Schadensersatzansprüche wegen
          einer Pflichtverletzung bleiben unberührt.
        </p>
      </>
    ),
  },
  {
    number: 3,
    title: 'Pflichten des Dienstleisters',
    content: (
      <>
        <p>
          Pfotenpfadfinder betreut und transportiert den Hund art- und verhaltensgerecht unter
          Einhaltung der tierschutzrechtlichen Vorschriften. Aufsichts-, Versorgungs- und
          Schutzpflichten bestehen bis zur sicheren Übergabe des Hundes. Tierschutzrechtliche
          Verstöße dürfen den zuständigen Behörden gemeldet werden, soweit dies rechtlich zulässig
          und erforderlich ist.
        </p>
        <h3>Fahrzeugtransport, Spaziergänge und Ausflüge</h3>
        <p>
          Der Auftraggeber gestattet im Rahmen der vereinbarten Hundebetreuung den Transport zu
          geeigneten Spazierorten, betreuungsbezogenen Ausflügen und bei Bedarf zum Tierarzt. Die
          Beförderung erfolgt artgerecht unter Berücksichtigung des Gesundheitszustands, der Angaben
          zur Verträglichkeit von Autofahrten in der Checkliste sowie der geltenden
          Sicherungsvorschriften im Straßenverkehr. Bei bekannten Einschränkungen wird die
          Durchführung vorab abgestimmt; erforderliche Notfalltransporte bleiben möglich.
        </p>
        <p>
          Spazierorte und Ausflüge werden entsprechend der vereinbarten Leistung,
          Gruppenzusammensetzung und Sicherheit ausgewählt. Entläuft ein Hund, werden unverzüglich
          angemessene Such- und Sicherungsmaßnahmen eingeleitet, der Auftraggeber oder die
          Ersatzperson und erforderlichenfalls die zuständigen Stellen informiert. Für Freilauf und
          Haftung gilt § 4.
        </p>
        <h3>Änderung, Ausfall oder vorzeitige Beendigung</h3>
        <p>
          Eine Betreuung kann aus sachlich gerechtfertigten Gründen, insbesondere bei akuten
          Erkrankungen oder Schmerzen des Hundes, erheblichen Stressreaktionen, Aggressionen,
          Unverträglichkeiten, einem fehlenden erforderlichen Maulkorb, extremen Wetterlagen,
          eigener Krankheit, Unfall, Krankenhausaufenthalt, Todesfall im nahen Angehörigenkreis,
          höherer Gewalt, behördlicher Anordnung oder erheblichen Schäden an den Betreuungsräumen,
          gefährdet oder unmöglich sein.
        </p>
        <p>
          Pfotenpfadfinder prüft in diesen Fällen zunächst geeignete, zumutbare Schutzmaßnahmen oder
          Möglichkeiten zur sicheren Fortführung, einschließlich einer geeigneten Vertretung.
          Änderungen des Leistungsumfangs, Terminverschiebungen, kostenpflichtige Einzelbetreuung
          oder eine externe Ersatzbetreuung bedürfen der Zustimmung des Auftraggebers; notwendige
          vorläufige Schutzmaßnahmen sowie Notfallmaßnahmen nach § 2 bleiben möglich. Eine externe
          Ersatzbetreuung muss geeignet, ausreichend versichert und erforderlichenfalls genehmigt
          sein.
        </p>
        <p>
          Ist die vereinbarte Betreuung nicht sicher oder andernfalls aus einem der genannten
          sachlichen Gründe nicht möglich, darf Pfotenpfadfinder sie absagen, verkürzen oder
          vorzeitig beenden. Der Auftraggeber wird unverzüglich über den Grund und Zeitpunkt
          informiert und organisiert, sofern erforderlich, die unverzügliche sichere Abholung. Ein
          Abbruch allein aus wirtschaftlichen Gründen ist ausgeschlossen.
        </p>
        <p>
          Bei einer von Pfotenpfadfinder veranlassten Absage, Verkürzung oder Beendigung werden nur
          tatsächlich erbrachte, vereinbarte Leistungen zeitanteilig abgerechnet. Vorauszahlungen
          für entfallene Leistungen werden unverzüglich erstattet; eine Ausfallgebühr nach § 8 fällt
          hierfür nicht an. Gesetzliche Schadensersatzansprüche beider Parteien bleiben unberührt.
        </p>
        <h3>Alleinbleiben und „Nie-alleine-Pauschale“</h3>
        <p>
          Pfotenpfadfinder beurteilt unabhängig von den Angaben des Auftraggebers anhand
          nachvollziehbarer Beobachtungen vor Ort (z. B. deutliche Angst- oder Stressanzeichen,
          Selbstgefährdung), ob der Hund alleine bleiben kann. Die Beurteilung bleibt überprüfbar.
        </p>
        <p>
          Bei erforderlicher durchgehender Betreuung gilt die je betroffenem Betreuungstag
          berechnete „Nie-alleine-Pauschale“ nur, wenn Höhe und Voraussetzungen vor der Buchung
          ausdrücklich vereinbart und dokumentiert wurden. Ohne vorherige Preisvereinbarung ist eine
          ausdrückliche Einigung über die Mehrkosten erforderlich.
        </p>
        <p>
          Pfotenpfadfinder informiert den Auftraggeber unverzüglich über Beobachtungen,
          Betreuungsbedarf, Betrag und Berechnungsbeginn. Die Pauschale fällt bei erst während der
          Betreuung erkanntem Bedarf frühestens ab dieser Mitteilung und nur für Tage mit
          tatsächlichem Bedarf an. Bis zu einer notwendigen Einigung sind Schutzmaßnahmen auch ohne
          Mehrvergütung geschuldet.
        </p>
      </>
    ),
  },
  {
    number: 4,
    title: 'Haftung',
    content: (
      <>
        <h3>a) Haftung von Pfotenpfadfinder</h3>
        <p>
          Pfotenpfadfinder haftet unbeschränkt für Vorsatz und grobe Fahrlässigkeit sowie für
          Schäden aus der schuldhaften Verletzung des Lebens, des Körpers oder der Gesundheit von
          Menschen.
        </p>
        <p>
          Bei sonstigen Schäden durch einfache Fahrlässigkeit haftet Pfotenpfadfinder bei Verletzung
          wesentlicher Vertragspflichten, begrenzt auf den bei Vertragsschluss vorhersehbaren,
          vertragstypischen Schaden. Wesentliche Vertragspflichten ermöglichen die ordnungsgemäße
          Vertragsdurchführung; der Auftraggeber darf regelmäßig auf ihre Einhaltung vertrauen. Dazu
          gehören insbesondere Versorgung, Beaufsichtigung und Sicherung des anvertrauten Hundes.
        </p>
        <p>
          Im Übrigen ist die Haftung für einfache Fahrlässigkeit ausgeschlossen. Diese Regelungen
          gelten auch für gesetzliche Vertreter und Erfüllungsgehilfen sowie für Schäden an
          mitgebrachten Gegenständen. Zwingende gesetzliche Haftung bleibt unberührt.
        </p>
        <h3>b) Tierhalter- und Tieraufseherhaftung</h3>
        <p>
          Für Schäden, die der Hund verursacht, haftet der Tierhalter nach den gesetzlichen
          Vorschriften, insbesondere § 833 BGB. Eine daneben bestehende Haftung von Pfotenpfadfinder
          als Tieraufseher nach § 834 BGB oder wegen eigener Pflichtverletzungen bleibt im Rahmen
          der vorstehenden Regelungen bestehen. Ansprüche geschädigter Dritter werden durch diesen
          Vertrag nicht eingeschränkt.
        </p>
        <h3>c) Freilauf</h3>
        <p>
          Freilauf erfolgt nur mit vorheriger ausdrücklicher Zustimmung des Auftraggebers und soweit
          er unter Berücksichtigung des Hundes, der Umgebung und der geltenden Vorschriften
          vertretbar ist. Pfotenpfadfinder kann den Freilauf jederzeit unterlassen oder beenden.
        </p>
        <h3>d) Restrisiken der Betreuung</h3>
        <p>
          Soweit vereinbart und fachlich geeignet, erfolgt die Betreuung in einer sozial
          ausgewählten Hundegruppe. Trotz sorgfältiger Gruppenzusammenstellung, Aufsicht und
          fachgerechter Betreuung können typische Restrisiken auftreten, insbesondere kleinere
          Verletzungen durch soziale Interaktionen, Verschmutzungen, Beschädigungen mitgebrachter
          Gegenstände und unvorhersehbare Reaktionen auf andere Hunde oder äußere Reize, etwa
          Wildtiere bei Spaziergängen.
        </p>
        <p>
          Die Zustimmung zur Betreuungsform und zum Freilauf beinhaltet keinen Haftungsverzicht und
          entbindet Pfotenpfadfinder nicht von den Aufsichts-, Schutz- und Sorgfaltspflichten.
        </p>
        <h3>e) Mitverschulden</h3>
        <p>
          Ein Mitverschulden des Auftraggebers wird nach den gesetzlichen Vorschriften, insbesondere
          § 254 BGB, berücksichtigt. Dies kann insbesondere bei schuldhaft fehlenden oder
          unrichtigen Angaben, etwa zur Läufigkeit oder zu Verhaltensauffälligkeiten, der Fall sein,
          soweit diese für den Schaden mitursächlich waren.
        </p>
      </>
    ),
  },
  {
    number: 5,
    title: 'Datenschutz und Hundefotos für Werbezwecke',
    content: (
      <>
        <p>
          Die gesonderten Datenschutzhinweise zur Hundebetreuung werden dem Auftraggeber vor der
          Datenerhebung zur Verfügung gestellt. Die zur Anfrage, Betreuung, Abrechnung und Erfüllung
          gesetzlicher Pflichten erforderliche Datenverarbeitung ist unabhängig von einer
          Werbeeinwilligung. Zur Beobachtung des Betreuungsbereichs ist ein durchgängiger lokaler
          Kamera-Livebetrieb (rund um die Uhr, mit Bild und Ton) ohne Aufzeichnung, Speicherung oder
          Cloud-Übertragung vorgesehen. Der Einsatz erfolgt nur im rechtlich zulässigen Umfang. Eine
          Zustimmung zu diesen AGB ersetzt keine gegebenenfalls erforderliche Einwilligung erfasster
          Personen. Einzelheiten ergeben sich aus den Datenschutzhinweisen.
        </p>
        <p>
          Pfotenpfadfinder fertigt im Betreuungsalltag Gruppenaufnahmen der betreuten Hunde an und
          veröffentlicht diese für eigene Werbung und Öffentlichkeitsarbeit, insbesondere auf der
          eigenen Website, in sozialen Medien und in Flyern. Bei Gruppenaufnahmen kann nicht
          gewährleistet werden, dass einzelne Hunde nicht zu sehen sind. Dies gilt ausschließlich
          für Aufnahmen ohne Personenbezug, auch unter Berücksichtigung der Begleitinformationen.
        </p>
        <p>
          Die werbliche Verwendung gezielter Einzelaufnahmen eines Hundes ohne Personenbezug bedarf
          der freiwilligen Zustimmung des Auftraggebers in der Checkliste. Diese Zustimmung ist
          jederzeit für die Zukunft widerrufbar. Die Ablehnung oder der Widerruf betrifft nur diese
          Einzelaufnahmen und schließt Gruppenaufnahmen ohne Personenbezug nicht aus.
        </p>
        <p>
          Bei möglicher direkter oder indirekter Zuordnung zu Personen oder Zweifeln ist vor der
          werblichen Aufnahme und Nutzung eine gesonderte freiwillige Einwilligung erforderlich.
          Individuelle Vereinbarungen und gesetzliche Rechte bleiben unberührt.
        </p>
      </>
    ),
  },
  {
    number: 6,
    title: 'Buchung und Vergütung',
    content: (
      <>
        <p>
          Eine verbindliche Buchung kommt durch ausdrückliche Annahme eines konkreten Angebots
          zustande, insbesondere per WhatsApp oder E-Mail. Vor der verbindlichen Erklärung des
          Auftraggebers stellt Pfotenpfadfinder diese AGB, die für die Buchung relevanten Unterlagen
          sowie die vereinbarte Preisliste zur Verfügung. Die AGB werden Vertragsbestandteil, wenn
          auf sie hingewiesen wurde, der Auftraggeber sie zur Kenntnis nehmen konnte und ihrer
          Geltung zugestimmt hat. Pfotenpfadfinder bestätigt die Buchung mit dem vereinbarten
          Vertragsinhalt in Textform auf einem dauerhaften Datenträger, spätestens vor
          Betreuungsbeginn.
        </p>
        <p>
          Betreuungsform, Leistungsumfang, Ort, Termine, Bring- und Abholzeiten, Gesamtpreis und
          ausdrücklich vereinbarte Zuschläge werden in Textform dokumentiert. Bei regelmäßiger
          Betreuung werden Preis pro Termin oder Abrechnungszeitraum und Turnus festgehalten.
          Hierfür kann eine gesonderte Buchungsvereinbarung oder eine gleichwertige Vereinbarung per
          WhatsApp oder E-Mail genutzt werden.
        </p>
        <p>
          Es gilt nur die vor Vertragsschluss vereinbarte, datierte oder versionierte Preisliste.
          Änderungen wirken nicht auf bestätigte Buchungen. Zusatzentgelte bedürfen ausdrücklicher
          Vereinbarung; ein allgemeiner Verweis auf die jeweils aktuelle Preisliste genügt nicht.
          Eine doppelte Berechnung derselben Leistung oder desselben Ausfalls ist ausgeschlossen.
        </p>
        <p>
          Die Vergütung ist innerhalb von 14 Tagen nach Rechnungszugang auf das angegebene Konto zu
          überweisen. Die erste Buchung wird als Vorkasse mit gleicher Frist berechnet. Abweichende
          Fälligkeiten bei kurzfristigen Buchungen müssen vorab ausdrücklich vereinbart werden.
          Zahlungsverzug und seine Folgen richten sich nach dem Gesetz.
        </p>
      </>
    ),
  },
  {
    number: 7,
    title: 'Vertragsdauer, Kündigung und Widerruf',
    content: (
      <>
        <h3>Einzelbuchungen und regelmäßige Betreuung</h3>
        <p>
          Einzelbuchungen enden mit Ablauf des vereinbarten Zeitraums. Eine ausdrücklich vereinbarte
          regelmäßige Betreuung läuft auf unbestimmte Zeit und kann beiderseits jederzeit mit einer
          Frist von 14 Tagen gekündigt werden. Für Termine nach wirksamem Vertragsende fallen keine
          Stornokosten an.
        </p>
        <p>
          Kündigung und Absage sind in Textform möglich, etwa per WhatsApp oder E-Mail. Das Recht
          zur außerordentlichen Kündigung aus wichtigem Grund bleibt bestehen; soweit gesetzlich
          erforderlich, ist zuvor Gelegenheit zur Abhilfe zu geben. Der Auftraggeber kann die
          Herausgabe seines Hundes jederzeit verlangen. Bereits gebuchte Leistungen werden nach den
          gesetzlichen Vorschriften und den wirksam vereinbarten Vertragsbedingungen abgerechnet.
        </p>
        <h3>Widerruf bei Fernbuchungen</h3>
        <p>
          Verbrauchern wird für per WhatsApp oder E-Mail abgeschlossene Buchungen ein 14-tägiges
          Widerrufsrecht nach der gesondert zur Verfügung gestellten Widerrufsbelehrung eingeräumt,
          auch wenn im Einzelfall kein gesetzliches Widerrufsrecht besteht. Gesetzliche
          Widerrufsrechte, auch bei außerhalb von Geschäftsräumen abgeschlossenen Verträgen, bleiben
          uneingeschränkt.
        </p>
        <p>
          Bei gewünschtem Leistungsbeginn innerhalb der Widerrufsfrist werden das ausdrückliche
          Verlangen zum vorzeitigen Beginn und die Kenntnis vom Erlöschen des Widerrufsrechts bei
          vollständiger Vertragserfüllung gesondert dokumentiert, zum Beispiel in der
          Buchungsvereinbarung. Eine kurzfristige Buchung allein reicht nicht aus.
        </p>
      </>
    ),
  },
  {
    number: 8,
    title: 'Versäumnis, Absage und Nichterscheinen',
    content: (
      <>
        <p>
          Bei einer Absage durch den Auftraggeber ist der Zeitabstand zwischen dem Zugang der Absage
          und dem vereinbarten Betreuungsbeginn maßgeblich. Bei Nichterscheinen gilt die letzte
          Stufe. Eine Frist ist auch bei genau dem jeweils angegebenen Zeitabstand eingehalten. Die
          Prozentsätze begrenzen den nach Buchstabe c berechneten Ausfall; sie sind keine
          automatisch fälligen Pauschalen. Für eine Absage durch Pfotenpfadfinder gilt § 3.
        </p>
        <h3>a) Urlaubsbetreuung / mehrtägige Betreuung</h3>
        <CancellationTable
          rows={[
            ['Genau 28 Tage vorher oder früher', 'Kostenfrei'],
            ['28-Tage-Frist verstrichen, 14-Tage-Frist eingehalten', '75 %'],
            ['14-Tage-Frist verstrichen oder Nichterscheinen', '100 %'],
          ]}
        />
        <h3>b) Einzelne Tagesbetreuungstermine</h3>
        <CancellationTable
          rows={[
            ['Genau 7 Tage vorher oder früher', 'Kostenfrei'],
            ['7-Tage-Frist verstrichen, 24-Stunden-Frist eingehalten', '75 %'],
            ['24-Stunden-Frist verstrichen oder Nichterscheinen', '100 %'],
          ]}
        />
        <h3>c) Berechnung des tatsächlichen Ausfalls</h3>
        <p>
          Bezugsgröße ist der vereinbarte Preis der abgesagten Leistung. Pfotenpfadfinder legt einen
          gesetzlich ersatz- oder vergütungsfähigen Ausfall nachvollziehbar dar, maximal in Höhe der
          angegebenen Prozentsätze. Ersparte Aufwendungen, Ersatzbuchungen, anderweitiger Erwerb
          sowie gesetzlich anzurechnender unterlassener Erwerb werden abgezogen; nicht angefallene
          variable Zuschläge entfallen.
        </p>
        <p>
          Der Auftraggeber darf ausdrücklich nachweisen, dass kein oder ein wesentlich geringerer
          Ausfall oder Schaden entstanden ist. Bei fehlendem Anspruch wird nichts berechnet. Bei
          kostenfreier Absage werden Vorauszahlungen binnen 14 Tagen erstattet. Gesetzliche
          Lösungsrechte bleiben unberührt; bei einem wirksamen Widerruf gelten die Vorschriften zum
          Widerruf sowie die gesondert bereitgestellte Widerrufsbelehrung.
        </p>
      </>
    ),
  },
  {
    number: 9,
    title: 'Schlussbestimmungen',
    content: (
      <>
        <p>
          Individuelle Vereinbarungen haben Vorrang, auch wenn sie mündlich getroffen werden; zur
          Dokumentation wird Textform empfohlen. Gesetzliche Formvorschriften und die gesetzliche
          gerichtliche Zuständigkeit bleiben unberührt. Es gilt deutsches Recht; zwingender
          Verbraucherschutz des gewöhnlichen Aufenthaltsstaates bleibt bei seiner Anwendbarkeit
          erhalten.
        </p>
        <p>
          Ist eine Bestimmung unwirksam oder nicht einbezogen, gelten die gesetzlichen Rechtsfolgen.
          Der Vertrag bleibt im Übrigen nach Maßgabe des § 306 BGB wirksam.
        </p>
      </>
    ),
  },
]
