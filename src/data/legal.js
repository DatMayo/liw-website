// Texts of the imprint and the privacy policy (DE/EN, same content). Short HTML per section.
// Keep the privacy policy true: it describes what the website, the game server, the panel, the voice chat and the
// mail server really do (server repo: docs/SERVER.md; storage times as in liw-panel/server/src/lib/dataexport.ts).
// Change UPDATED whenever the content of the privacy policy changes.
export const UPDATED = { de: '14. Dezember 2026', en: '14 December 2026' };

const ADDRESS = {
    de: 'Mario Franze<br>Friedrich-Ebert-Str. 86<br>06237 Leuna<br>Deutschland',
    en: 'Mario Franze<br>Friedrich-Ebert-Str. 86<br>06237 Leuna<br>Germany',
};
const mail = (address) => `<a href="mailto:${address}">${address}</a>`;
const out = (url, text) => `<a href="${url}" target="_blank" rel="noopener">${text}</a>`;
const DISCORD = 'https://discord.gg/playliw';

export const IMPRINT = {
    de: {
        title: 'Impressum',
        lede: 'Wer hinter Life In Wilderness steht und wie du uns erreichst.',
        sections: [
            { id: 'anbieter', title: 'Angaben gemäß § 5 DDG', html: `<p>${ADDRESS.de}</p>` },
            { id: 'kontakt', title: 'Kontakt', html: `<p>E-Mail: ${mail('info@playliw.com')}<br>Discord: ${out(DISCORD, 'discord.gg/playliw')}</p>` },
            { id: 'verantwortlich', title: 'Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV', html: '<p>Mario Franze, Anschrift wie oben.</p>' },
            { id: 'fanprojekt', title: 'Fanprojekt', html: '<p>Life In Wilderness steht in keiner Verbindung zu Rockstar Games oder Take-Two Interactive. Red Dead Redemption 2 und alle zugehörigen Namen und Marken gehören ihren Eigentümern.</p>' },
            { id: 'bildnachweis', title: 'Bildnachweis', html: '<p>Wolf im Siegel: Grafik von Freepik.</p>' },
        ],
    },
    en: {
        title: 'Imprint',
        lede: 'Who is behind Life In Wilderness and how to reach us.',
        sections: [
            { id: 'anbieter', title: 'Information according to § 5 DDG (Germany)', html: `<p>${ADDRESS.en}</p>` },
            { id: 'kontakt', title: 'Contact', html: `<p>Email: ${mail('info@playliw.com')}<br>Discord: ${out(DISCORD, 'discord.gg/playliw')}</p>` },
            { id: 'verantwortlich', title: 'Responsible for the content (§ 18 (2) MStV)', html: '<p>Mario Franze, address as above.</p>' },
            { id: 'fanprojekt', title: 'Fan project', html: '<p>Life In Wilderness is not affiliated with Rockstar Games or Take-Two Interactive. Red Dead Redemption 2 and all related names and trademarks belong to their owners.</p>' },
            { id: 'bildnachweis', title: 'Credits', html: '<p>Wolf in the seal: graphic by Freepik.</p>' },
        ],
    },
};

export const PRIVACY = {
    de: {
        title: 'Datenschutz',
        lede: 'Welche Daten Life In Wilderness verarbeitet, wofür, wie lange und was du darüber bestimmen kannst.',
        updated: 'Stand',
        sections: [
            { id: 'verantwortlich', title: '1. Verantwortlich', html: `
<p>${ADDRESS.de}<br>E-Mail: ${mail('datenschutz@playliw.com')}</p>
<p>Diese Erklärung gilt für diese Website, den Spielserver, das Panel (panel.playliw.com), den Voice-Chat und E-Mails an unsere Adressen.</p>` },
            { id: 'kurz', title: '2. Das Wichtigste in Kürze', html: `
<ul>
<li>Die Website setzt keine Cookies und nutzt keine Werbung und keine Besucherstatistik.</li>
<li>Im Spiel speichern wir dein Konto, deine Tiere und das, was zum Schutz des Servers nötig ist.</li>
<li>Gespräche im Voice-Chat werden nicht aufgezeichnet.</li>
<li>Wir verkaufen keine Daten.</li>
<li>Deine Daten kannst du im Panel unter „Mein Konto“ jederzeit selbst herunterladen.</li>
</ul>` },
            { id: 'website', title: '3. Diese Website', html: `
<p><strong>Auslieferung:</strong> Die Website liegt bei Vercel Inc. (USA). Beim Aufruf verarbeitet Vercel die technisch nötigen Zugriffsdaten: IP-Adresse, Zeitpunkt, aufgerufene Seite und Browser-Kennung. Das ist nötig, um die Seite auszuliefern und Angriffe abzuwehren.</p>
<p><strong>Bilder der Tiere:</strong> Sie kommen von cdn.redm-forge.com und werden über Cloudflare, Inc. (USA) ausgeliefert. Dabei erhält Cloudflare deine IP-Adresse und die Browser-Kennung.</p>
<p><strong>Server-Status:</strong> Die Statusseite ruft ihre Werte von unserem eigenen Server in Deutschland ab (log.playliw.com). Wir führen dort kein Zugriffsprotokoll.</p>
<p><strong>Sprache:</strong> Wählst du Deutsch oder Englisch, merkt sich dein Browser das lokal (Eintrag „liw_lang“). Die Angabe wird nicht an uns übertragen. Sie ist nötig, um deine Auswahl umzusetzen (§ 25 Abs. 2 Nr. 2 TDDDG).</p>
<p><strong>Downloads:</strong> Die Links zum Voice-Client und zum Mumble-Plugin leiten zu GitHub (GitHub, Inc., USA) weiter, das dann deine IP-Adresse erhält.</p>
<p>Rechtsgrundlage ist unser berechtigtes Interesse an einer sicheren und funktionierenden Website (Art. 6 Abs. 1 lit. f DSGVO).</p>` },
            { id: 'spielserver', title: '4. Spielserver', html: `
<p>Beim Verbinden übermittelt der Spielclient (Cfx.re) deinen Namen, deine IP-Adresse und Kennungen: die Rockstar-Lizenzkennung, Gerätekennungen und, falls verknüpft, Discord, Steam, Xbox, Microsoft und Cfx.re. Daraus und aus dem Spielen entstehen diese Daten:</p>
<ul>
<li><strong>Konto:</strong> Lizenzkennung, Name, Sprache, Spielzeit, erster und letzter Besuch, verknüpfte Konten.</li>
<li><strong>Spielstand:</strong> deine Tiere und ihre Entwicklung, Rudel, Abstammung, Reviere, Quests, Errungenschaften, Statistiken und Texte oder Zeichnungen, die du im Spiel erstellst.</li>
<li><strong>Schutz des Servers:</strong> Anmeldungen mit IP-Bereich (nie die vollständige Adresse), Anbieter und Land, Kennungen, Gerätekennungen und Auffälligkeiten der Cheat-Erkennung. Anbieter und Land bestimmen wir auf dem eigenen Server aus einer Liste, ohne einen fremden Dienst zu fragen.</li>
<li><strong>Regeln:</strong> Verwarnungen, Banns, Meldungen, Anträge, Notizen des Teams und ein Kampfprotokoll.</li>
<li><strong>Technik:</strong> Fehler und Abstürze mit Name und Lizenzkennung. Die Fehlerauswertung läuft auf unserem eigenen Server.</li>
</ul>
<p>Konto und Spielstand verarbeiten wir, damit du spielen kannst (Art. 6 Abs. 1 lit. b DSGVO). Schutz, Regeln und Technik beruhen auf unserem berechtigten Interesse an einem fairen und stabilen Server (Art. 6 Abs. 1 lit. f DSGVO).</p>
<p>Ohne die Kennungen des Spielclients ist das Spielen nicht möglich, weil wir dein Konto sonst nicht wiedererkennen. Bilder in den Spielmenüs kommen wie auf der Website über Cloudflare.</p>` },
            { id: 'automatisch', title: '5. Automatische Banns', html: `
<p>Die Cheat-Erkennung vergibt Punkte für Messwerte, die im normalen Spiel nicht vorkommen, zum Beispiel zu hohes Tempo. Ab einer festen Grenze wird ein Konto automatisch gebannt und kann nicht mehr auf den Server. Auch ein Konto, das einen bestehenden Bann umgeht, kann automatisch abgewiesen werden.</p>
<p>Du kannst das von einem Menschen prüfen lassen und deine Sicht schildern: mit einem Antrag im Panel unter „Mein Konto“ oder per E-Mail an ${mail('datenschutz@playliw.com')}.</p>` },
            { id: 'panel', title: '6. Panel', html: `
<p>Im Panel meldest du dich mit Discord oder aus dem Spiel heraus an. Bei der Anmeldung mit Discord erhalten wir deine Discord-Kennung und deinen Namen, nicht deine E-Mail-Adresse.</p>
<p>Das Panel setzt nur technisch nötige Cookies: eines für die Anmeldung und während der Anmeldung mit Discord kurz ein zweites. Zur Anmeldung speichern wir deine IP-Adresse, bis die Anmeldung abläuft. Deine Sprache merkt sich der Browser lokal. Karten- und Tierbilder kommen über Cloudflare.</p>
<p>Rechtsgrundlagen sind Art. 6 Abs. 1 lit. b und f DSGVO, für die Cookies § 25 Abs. 2 Nr. 2 TDDDG.</p>` },
            { id: 'voice', title: '7. Voice-Chat', html: `
<p>Der Voice-Chat läuft über unseren eigenen Mumble-Server in Deutschland. Deine Stimme wird nur an die Spieler übertragen, die dich hören sollen, und nicht aufgezeichnet. Verarbeitet werden dein Name, deine IP-Adresse und die Kennung deines Mumble-Zertifikats. Verbindungen stehen mit IP-Adresse im technischen Protokoll.</p>
<p>LiW Voice fragt beim Start und danach alle sechs Stunden bei GitHub nach einer neuen Version. GitHub erhält dabei deine IP-Adresse. Das lässt sich im Programm abschalten.</p>
<p>Rechtsgrundlagen sind Art. 6 Abs. 1 lit. b und f DSGVO.</p>` },
            { id: 'discord', title: '8. Discord', html: `
<p>Unser Discord-Server ist ein Angebot auf der Plattform Discord. Was du dort schreibst, verarbeitet Discord nach der ${out('https://discord.com/privacy', 'eigenen Datenschutzerklärung')}. Der Spielserver schickt außerdem Hinweise an Kanäle des Teams, zum Beispiel zu Meldungen und Banns. Darin können Spielernamen und Kennungen stehen (Art. 6 Abs. 1 lit. f DSGVO).</p>` },
            { id: 'email', title: '9. E-Mail', html: `
<p>Schreibst du uns eine E-Mail, speichern wir sie mit deiner Adresse auf unserem eigenen Mailserver in Deutschland, um dir zu antworten. Wir löschen sie, sobald dein Anliegen erledigt ist und keine gesetzliche Pflicht zur Aufbewahrung besteht. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b oder f DSGVO.</p>` },
            { id: 'empfaenger', title: '10. Wer die Daten bekommt', html: `
<ul>
<li><strong>Team:</strong> Moderation und Administration sehen Daten je nach ihren Rechten.</li>
<li><strong>Andere Spieler:</strong> was im Spiel sichtbar ist, zum Beispiel Namen deiner Tiere, Rudel und Ranglisten.</li>
<li><strong>Hetzner Online GmbH (Deutschland):</strong> Spielserver, Datenbank, Panel, Voice-Chat, E-Mail und Sicherungen stehen dort in deutschen Rechenzentren.</li>
<li><strong>Vercel Inc. und Cloudflare, Inc. (USA):</strong> Auslieferung der Website und der Bilder.</li>
<li><strong>Discord und GitHub:</strong> wie oben beschrieben.</li>
</ul>
<p>Bei Anbietern in den USA können Daten dort verarbeitet werden. Grundlage dafür sind der Angemessenheitsbeschluss der EU-Kommission zum EU-US Data Privacy Framework, soweit der Anbieter danach zertifiziert ist, und sonst die Standardvertragsklauseln der EU-Kommission.</p>
<p>Für das Spiel selbst und die Plattform RedM sind Rockstar Games und Cfx.re eigenständig verantwortlich.</p>` },
            { id: 'speicherdauer', title: '11. Wie lange wir speichern', html: `
<table>
<thead><tr><th>Daten</th><th>Dauer</th></tr></thead>
<tbody>
<tr><td>Konto und Spielstand</td><td>bis du die Löschung verlangst</td></tr>
<tr><td>Chronik der Tiere</td><td>2 Jahre</td></tr>
<tr><td>Anmeldungen am Spielserver, Auffälligkeiten der Cheat-Erkennung</td><td>90 Tage</td></tr>
<tr><td>Kennungen und Gerätekennungen</td><td>90 Tage, bei einem Bann bis zu dessen Ende</td></tr>
<tr><td>Erledigte Meldungen</td><td>90 Tage</td></tr>
<tr><td>Kampfprotokoll, Nachrichten im Spiel, Fehler und Abstürze in der Spieldatenbank</td><td>30 Tage</td></tr>
<tr><td>Fehlerauswertung</td><td>90 Tage</td></tr>
<tr><td>Verwarnungen, Banns, Anträge und Notizen des Teams</td><td>solange sie für die Durchsetzung der Regeln nötig sind</td></tr>
<tr><td>Anmeldungen im Panel</td><td>bis sie ablaufen</td></tr>
<tr><td>Technische Protokolle der Server</td><td>bis sie bei Erreichen einer festen Größe überschrieben werden</td></tr>
<tr><td>Sicherungskopien</td><td>höchstens 30 Tage</td></tr>
</tbody>
</table>` },
            { id: 'rechte', title: '12. Deine Rechte', html: `
<p>Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Datenübertragbarkeit. Eine Kopie deiner Daten bekommst du im Panel unter „Mein Konto“. Für alles andere genügt eine E-Mail an ${mail('datenschutz@playliw.com')}.</p>
<p class="legal-note"><strong>Widerspruch:</strong> Verarbeiten wir Daten aufgrund eines berechtigten Interesses, kannst du dem aus Gründen, die sich aus deiner besonderen Situation ergeben, jederzeit widersprechen (Art. 21 DSGVO).</p>
<p>Du kannst dich außerdem bei einer Datenschutz-Aufsichtsbehörde beschweren. Für uns zuständig ist die ${out('https://datenschutz.sachsen-anhalt.de', 'Landesbeauftragte für den Datenschutz Sachsen-Anhalt')}.</p>` },
            { id: 'aenderungen', title: '13. Änderungen', html: '<p>Ändert sich, wie wir mit Daten umgehen, passen wir diese Erklärung und das Datum oben an.</p>' },
        ],
    },
    en: {
        title: 'Privacy',
        lede: 'Which data Life In Wilderness processes, what for, how long, and what you can decide about it.',
        updated: 'Last updated',
        sections: [
            { id: 'verantwortlich', title: '1. Controller', html: `
<p>${ADDRESS.en}<br>Email: ${mail('datenschutz@playliw.com')}</p>
<p>This policy covers this website, the game server, the panel (panel.playliw.com), the voice chat and emails to our addresses. If the two language versions differ, the German one applies.</p>` },
            { id: 'kurz', title: '2. In short', html: `
<ul>
<li>The website sets no cookies and uses no advertising and no visitor statistics.</li>
<li>In the game we store your account, your animals and what is needed to protect the server.</li>
<li>Voice chat is not recorded.</li>
<li>We do not sell data.</li>
<li>You can download your data yourself at any time in the panel under "My account".</li>
</ul>` },
            { id: 'website', title: '3. This website', html: `
<p><strong>Delivery:</strong> The website is hosted by Vercel Inc. (USA). When you open it, Vercel processes the technically necessary access data: IP address, time, page requested and browser identification. This is needed to deliver the page and to fend off attacks.</p>
<p><strong>Pictures of the animals:</strong> They come from cdn.redm-forge.com and are delivered through Cloudflare, Inc. (USA). Cloudflare receives your IP address and browser identification.</p>
<p><strong>Server status:</strong> The status page loads its values from our own server in Germany (log.playliw.com). We keep no access log there.</p>
<p><strong>Language:</strong> If you choose German or English, your browser remembers it locally (entry "liw_lang"). It is not sent to us. It is needed to apply your choice (§ 25 (2) no. 2 TDDDG).</p>
<p><strong>Downloads:</strong> The links to the voice client and the Mumble plugin lead to GitHub (GitHub, Inc., USA), which then receives your IP address.</p>
<p>The legal basis is our legitimate interest in a secure and working website (Art. 6 (1)(f) GDPR).</p>` },
            { id: 'spielserver', title: '4. Game server', html: `
<p>When connecting, the game client (Cfx.re) sends your name, your IP address and identifiers: the Rockstar license identifier, device identifiers and, if linked, Discord, Steam, Xbox, Microsoft and Cfx.re. From this and from playing, the following data is created:</p>
<ul>
<li><strong>Account:</strong> license identifier, name, language, play time, first and last visit, linked accounts.</li>
<li><strong>Game progress:</strong> your animals and their development, packs, lineage, territories, quests, achievements, statistics, and texts or drawings you create in the game.</li>
<li><strong>Protection of the server:</strong> logins with IP range (never the full address), provider and country, identifiers, device identifiers and findings of the cheat detection. We derive provider and country from a list on our own server, without asking an outside service.</li>
<li><strong>Rules:</strong> warnings, bans, reports, requests, notes of the team and a combat log.</li>
<li><strong>Technology:</strong> errors and crashes with name and license identifier. The error tracking runs on our own server.</li>
</ul>
<p>We process account and progress so that you can play (Art. 6 (1)(b) GDPR). Protection, rules and technology are based on our legitimate interest in a fair and stable server (Art. 6 (1)(f) GDPR).</p>
<p>Playing is not possible without the identifiers of the game client, because we could not recognise your account. Pictures in the game menus are delivered through Cloudflare, as on the website.</p>` },
            { id: 'automatisch', title: '5. Automatic bans', html: `
<p>The cheat detection gives points for measurements that do not occur in normal play, for example too high a speed. Above a fixed limit an account is banned automatically and can no longer join the server. An account that evades an existing ban can also be turned away automatically.</p>
<p>You can have this reviewed by a person and give your view: with a request in the panel under "My account" or by email to ${mail('datenschutz@playliw.com')}.</p>` },
            { id: 'panel', title: '6. Panel', html: `
<p>You log in to the panel with Discord or from within the game. When you log in with Discord, we receive your Discord identifier and your name, not your email address.</p>
<p>The panel only sets technically necessary cookies: one for the login and, during the login with Discord, briefly a second one. We store your IP address with the login until the login expires. Your browser remembers your language locally. Map and animal pictures are delivered through Cloudflare.</p>
<p>The legal bases are Art. 6 (1)(b) and (f) GDPR, and § 25 (2) no. 2 TDDDG for the cookies.</p>` },
            { id: 'voice', title: '7. Voice chat', html: `
<p>The voice chat runs on our own Mumble server in Germany. Your voice is only transmitted to the players who are meant to hear you and is not recorded. Your name, your IP address and the identifier of your Mumble certificate are processed. Connections are noted with the IP address in the technical log.</p>
<p>LiW Voice asks GitHub for a new version when it starts and every six hours after that. GitHub receives your IP address. You can switch this off in the program.</p>
<p>The legal bases are Art. 6 (1)(b) and (f) GDPR.</p>` },
            { id: 'discord', title: '8. Discord', html: `
<p>Our Discord server is hosted on the Discord platform. Discord processes what you write there according to its ${out('https://discord.com/privacy', 'own privacy policy')}. The game server also sends notices to channels of the team, for example about reports and bans. They can contain player names and identifiers (Art. 6 (1)(f) GDPR).</p>` },
            { id: 'email', title: '9. Email', html: `
<p>If you write us an email, we store it with your address on our own mail server in Germany in order to answer you. We delete it once your request is settled and no legal duty to keep it applies. The legal basis is Art. 6 (1)(b) or (f) GDPR.</p>` },
            { id: 'empfaenger', title: '10. Who receives the data', html: `
<ul>
<li><strong>Team:</strong> moderators and administrators see data depending on their rights.</li>
<li><strong>Other players:</strong> what is visible in the game, for example names of your animals, packs and rankings.</li>
<li><strong>Hetzner Online GmbH (Germany):</strong> game server, database, panel, voice chat, email and backups are located there in German data centres.</li>
<li><strong>Vercel Inc. and Cloudflare, Inc. (USA):</strong> delivery of the website and the pictures.</li>
<li><strong>Discord and GitHub:</strong> as described above.</li>
</ul>
<p>With providers in the USA, data may be processed there. This is based on the adequacy decision of the EU Commission for the EU-US Data Privacy Framework where the provider is certified under it, and otherwise on the standard contractual clauses of the EU Commission.</p>
<p>Rockstar Games and Cfx.re are independently responsible for the game itself and the RedM platform.</p>` },
            { id: 'speicherdauer', title: '11. How long we store data', html: `
<table>
<thead><tr><th>Data</th><th>Period</th></tr></thead>
<tbody>
<tr><td>Account and game progress</td><td>until you ask for deletion</td></tr>
<tr><td>Chronicle of the animals</td><td>2 years</td></tr>
<tr><td>Logins to the game server, findings of the cheat detection</td><td>90 days</td></tr>
<tr><td>Identifiers and device identifiers</td><td>90 days, with a ban until it ends</td></tr>
<tr><td>Closed reports</td><td>90 days</td></tr>
<tr><td>Combat log, messages in the game, errors and crashes in the game database</td><td>30 days</td></tr>
<tr><td>Error tracking</td><td>90 days</td></tr>
<tr><td>Warnings, bans, requests and notes of the team</td><td>as long as they are needed to enforce the rules</td></tr>
<tr><td>Logins to the panel</td><td>until they expire</td></tr>
<tr><td>Technical logs of the servers</td><td>until they are overwritten on reaching a fixed size</td></tr>
<tr><td>Backups</td><td>30 days at most</td></tr>
</tbody>
</table>` },
            { id: 'rechte', title: '12. Your rights', html: `
<p>You have the right to access, rectification, erasure, restriction of processing and data portability. You get a copy of your data in the panel under "My account". For everything else, an email to ${mail('datenschutz@playliw.com')} is enough.</p>
<p class="legal-note"><strong>Objection:</strong> Where we process data on the basis of a legitimate interest, you can object at any time on grounds relating to your particular situation (Art. 21 GDPR).</p>
<p>You can also complain to a data protection authority. The one responsible for us is the ${out('https://datenschutz.sachsen-anhalt.de', 'data protection commissioner of Saxony-Anhalt')}.</p>` },
            { id: 'aenderungen', title: '13. Changes', html: '<p>If the way we handle data changes, we update this policy and the date above.</p>' },
        ],
    },
};
