import { createTransport } from 'nodemailer'
import { createServer } from 'vite'

// Temporary, build-only check. No browser route or form submission can invoke it.
const { NETLIFY, CONTEXT, HEAD, REVIEW_ID, SITE_NAME } = process.env
const testBranch = 'codex/gmail-versandtest-mxuo1kee'
const approvedReview = '50'
const sendBefore = Date.parse('2026-12-19T17:14:31.199Z')

async function run() {
  const renderer = await createServer({
    configFile: false,
    server: { middlewareMode: true, hmr: false, watch: null },
    appType: 'custom',
  })
  let message
  try {
    const { receipt } = await renderer.ssrLoadModule('/netlify/mail/receipt.ts')
    message = receipt('contact')
  } finally {
    await renderer.close()
  }
  const sender = 'pfotenpfadfinder@gmail.com'
  const recipient = 'pfotenpfadfinder+test@gmail.com'
  if (message.from.address !== sender || message.attachments.length !== 1) {
    throw new Error('Unexpected receipt configuration')
  }
  const mail = {
    ...message,
    messageId: '<pfoten-test-pr50-mxuo1kee@pfotenpfadfinder-hundebetreuung.de>',
    to: { name: '', address: recipient },
    subject: '[Test] ' + message.subject,
  }
  if (
    NETLIFY !== 'true' ||
    SITE_NAME !== 'pfotenpfadfinder' ||
    CONTEXT !== 'deploy-preview' ||
    HEAD !== testBranch ||
    !approvedReview ||
    REVIEW_ID !== approvedReview ||
    Date.now() >= sendBefore
  ) {
    const local = createTransport({ streamTransport: true, buffer: true })
    await local.sendMail(mail)
    console.log('Receipt rendered. SMTP disabled.')
    console.log('Test guards', {
      netlify: NETLIFY === 'true',
      project: SITE_NAME === 'pfotenpfadfinder',
      preview: CONTEXT === 'deploy-preview',
      branch: HEAD === testBranch,
      review: REVIEW_ID === approvedReview,
      inTime: Date.now() < sendBefore,
    })
    return
  }

  const pass = process.env.PFOTEN_GMAIL_TEST_ONLY?.replaceAll(' ', '')
  if (!pass) throw new Error('Branch-only test credential is missing.')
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
  try {
    const result = await smtp.sendMail(mail)
    if (result.accepted.length !== 1 || result.rejected.length) throw new Error()
    console.log('Gmail accepted the single test receipt.')
  } catch (error) {
    const code = ['EAUTH', 'ECONNECTION', 'ETIMEDOUT', 'EENVELOPE', 'EMESSAGE'].includes(
      error?.code,
    )
      ? error.code
      : 'unknown'
    console.error('Gmail test failed: ' + code)
    process.exitCode = 1
  }
}

await run()
