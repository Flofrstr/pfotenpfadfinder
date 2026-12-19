import { createServer } from 'vite'
import { createTransport } from 'nodemailer'
const examples = [
  {
    id: 'Betreuung',
    form: 'contact',
    title: 'Hundebetreuung',
    data: {
      name: 'Lena Becker',
      email: 'lena.becker@example.invalid',
      phone: '0151 0000 0000',
      zeitraum: '21. April 2027, 8 bis 17 Uhr',
      message:
        'Hallo Michelle,\n\nich suche für meine Hündin Lotte eine Tagesbetreuung. Sie ist vier Jahre alt, verträgt sich gut mit anderen Hunden und war noch nie bei euch. Hättest du vorher Zeit für ein Kennenlernen?\n\nLiebe Grüße\nLena',
    },
  },
  {
    id: 'Maulkorbberatung',
    form: 'maulkorbberatung',
    title: 'Maulkorbberatung',
    data: {
      name: 'Jonas Weber',
      email: 'jonas.weber@example.invalid',
      phone: '0170 0000 0000',
      anlass: 'Bahnfahrten mit Hund',
      message:
        'Hallo Michelle,\n\nwir fahren im Mai mit Bruno zum ersten Mal im Zug in den Urlaub. Sein jetziger Maulkorb drückt an der Nase. Könnten wir vor der Reise verschiedene Modelle bei dir anprobieren?\n\nViele Grüße\nJonas',
      schnauzenlaenge: '8,5',
      schnauzenbreite: '6',
      kopfbreite: '12',
      schnauzenumfang: '22,5',
      foto_vorne: 'foto_vorne.jpg',
      foto_oben: 'foto_oben.jpg',
      foto_seite: 'foto_seite.jpg',
    },
  },
]
const sender = 'pfotenpfadfinder@gmail.com'
const recipient = 'pfotenpfadfinder+test@gmail.com'
const imageBase = 'https://deploy-preview-49--pfotenpfadfinder.netlify.app/messanleitung/'
const demoImages = {
  foto_vorne: 'schnauzenbreite',
  foto_oben: 'kopfbreite',
  foto_seite: 'schnauzenlaenge',
}
const sampleHost = 'https://d33wubrfki0l68.cloudfront.net/'
async function render() {
  const server = await createServer({
    configFile: false,
    server: { middlewareMode: true, hmr: false, watch: null },
    appType: 'custom',
  })
  try {
    const { notification } = await server.ssrLoadModule('/netlify/mail/notification.tsx')
    return examples.map(({ form, data }) => {
      const example = { ...data }
      if (form === 'maulkorbberatung')
        for (const key of Object.keys(demoImages)) example[key] = sampleHost + key + '.jpg'
      const msg = notification({ form, email: data.email, data: example })
      if (
        msg.to.address !== sender ||
        msg.from.address !== sender ||
        msg.attachments.length !== 1 ||
        msg.bcc ||
        msg.cc
      )
        throw new Error('Unexpected recipient or attachment')
      if (form === 'maulkorbberatung') {
        for (const [key, asset] of Object.entries(demoImages)) {
          const marker = sampleHost + key + '.jpg'
          if (!msg.html.includes(marker)) throw new Error('Missing photo link')
          const sample = imageBase + asset + '.png'
          msg.html = msg.html.replace(marker, sample)
          msg.text = msg.text.replace(marker, sample)
        }
        msg.html = msg.html.replace('>Fotos</h2>', '>Fotos · Beispiele aus der Messanleitung</h2>')
      }
      return {
        ...msg,
        subject: '[Test] ' + msg.subject,
        to: { name: 'Michelle', address: recipient },
        messageId: '<pfoten-intern-' + form + '-mxuo1kee@pfotenpfadfinder-hundebetreuung.de>',
      }
    })
  } finally {
    await server.close()
  }
}

const approvedReview = '50'
const sendBefore = Date.parse('2026-12-19T17:32:09.757Z')
const { NETLIFY, CONTEXT, HEAD, REVIEW_ID, SITE_NAME } = process.env
const messages = await render()

if (
  NETLIFY !== 'true' ||
  SITE_NAME !== 'pfotenpfadfinder' ||
  CONTEXT !== 'deploy-preview' ||
  HEAD !== 'codex/gmail-versandtest-mxuo1kee' ||
  !approvedReview ||
  REVIEW_ID !== approvedReview ||
  Date.now() >= sendBefore
) {
  const local = createTransport({ streamTransport: true, buffer: true })
  for (const mail of messages) await local.sendMail(mail)
  console.log('Both owner notifications rendered. SMTP disabled.')
} else {
  const pass = process.env.PFOTEN_GMAIL_TEST_ONLY?.replaceAll(' ', '')
  if (!pass) throw new Error('Missing isolated test access')
  const smtp = createTransport({
    service: 'Gmail',
    auth: { user: sender, pass },
    maxRecipients: 1,
    disableFileAccess: true,
    disableUrlAccess: true,
    connectionTimeout: 8000,
    greetingTimeout: 5000,
    socketTimeout: 15000,
  })
  for (const [i, mail] of messages.entries()) {
    const form = examples[i].form
    try {
      const result = await smtp.sendMail(mail)
      if (result.accepted.length !== 1 || result.rejected.length) throw new Error()
      console.log('Gmail accepted test mail for ' + form)
    } catch (error) {
      const code = ['EAUTH', 'ECONNECTION', 'ETIMEDOUT', 'EENVELOPE', 'EMESSAGE'].includes(
        error?.code,
      )
        ? error.code
        : 'unknown'
      console.error('Gmail test failed for ' + form + ' ' + code)
      process.exitCode = 1
      break
    }
  }
}
