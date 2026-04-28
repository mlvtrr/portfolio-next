import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)
const CONTACT_EMAIL = process.env.CONTACT_EMAIL || 'contact@maybe-agency.site'

function generateEmailHTML(name: string, email: string, subject: string | undefined, budget: string | undefined, message: string): string {
  const formattedMessage = message.replace(/\n/g, '<br>')
  const currentDate = new Date().toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })

  return `
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Nouveau message - Maybe Agency</title>
</head>
<body style="margin: 0; padding: 0; background-color: #f4f4f5; font-family: Arial, Helvetica, sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color: #f4f4f5; padding: 40px 20px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="max-width: 600px; width: 100%; background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">

          <!-- Header -->
          <tr>
            <td style="background: linear-gradient(135deg, #18181b 0%, #27272a 100%); padding: 32px 40px; text-align: center;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td style="text-align: center;">
                    <h1 style="margin: 0; font-size: 28px; font-weight: 700; color: #ffffff; letter-spacing: -0.5px;">
                      <span style="color: #f97316;">Maybe</span> Agency
                    </h1>
                    <p style="margin: 8px 0 0 0; font-size: 14px; color: #a1a1aa;">
                      Création de sites web professionnels
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Title -->
          <tr>
            <td style="padding: 32px 40px 24px 40px; text-align: center; border-bottom: 1px solid #e4e4e7;">
              <h2 style="margin: 0; font-size: 22px; font-weight: 600; color: #18181b;">
                📩 Nouveau message depuis le site
              </h2>
              <p style="margin: 8px 0 0 0; font-size: 14px; color: #71717a;">
                Reçu le ${currentDate}
              </p>
            </td>
          </tr>

          <!-- Client Info -->
          <tr>
            <td style="padding: 24px 40px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color: #fafafa; border-radius: 8px; border: 1px solid #e4e4e7;">
                <tr>
                  <td style="padding: 20px;">
                    <h3 style="margin: 0 0 16px 0; font-size: 14px; font-weight: 600; color: #71717a; text-transform: uppercase; letter-spacing: 0.5px;">
                      Informations client
                    </h3>

                    <!-- Nom -->
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-bottom: 12px;">
                      <tr>
                        <td width="100" style="font-size: 14px; color: #71717a; vertical-align: top;">Nom</td>
                        <td style="font-size: 14px; color: #18181b; font-weight: 500;">${name}</td>
                      </tr>
                    </table>

                    <!-- Email -->
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-bottom: 12px;">
                      <tr>
                        <td width="100" style="font-size: 14px; color: #71717a; vertical-align: top;">Email</td>
                        <td style="font-size: 14px; color: #18181b; font-weight: 500;">
                          <a href="mailto:${email}" style="color: #f97316; text-decoration: none;">${email}</a>
                        </td>
                      </tr>
                    </table>

                    ${subject ? `
                    <!-- Sujet -->
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-bottom: 12px;">
                      <tr>
                        <td width="100" style="font-size: 14px; color: #71717a; vertical-align: top;">Sujet</td>
                        <td style="font-size: 14px; color: #18181b; font-weight: 500;">${subject}</td>
                      </tr>
                    </table>
                    ` : ''}

                    ${budget ? `
                    <!-- Budget -->
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                      <tr>
                        <td width="100" style="font-size: 14px; color: #71717a; vertical-align: top;">Budget</td>
                        <td style="font-size: 14px; color: #18181b; font-weight: 500;">
                          <span style="display: inline-block; background-color: #fef3c7; color: #92400e; padding: 4px 10px; border-radius: 4px; font-size: 13px;">${budget}</span>
                        </td>
                      </tr>
                    </table>
                    ` : ''}
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Message -->
          <tr>
            <td style="padding: 0 40px 32px 40px;">
              <h3 style="margin: 0 0 12px 0; font-size: 14px; font-weight: 600; color: #71717a; text-transform: uppercase; letter-spacing: 0.5px;">
                Message
              </h3>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color: #ffffff; border-radius: 8px; border: 2px solid #f97316;">
                <tr>
                  <td style="padding: 20px;">
                    <p style="margin: 0; font-size: 15px; color: #27272a; line-height: 1.7;">
                      ${formattedMessage}
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- CTA Button -->
          <tr>
            <td style="padding: 0 40px 32px 40px; text-align: center;">
              <a href="mailto:${email}" style="display: inline-block; background-color: #f97316; color: #ffffff; font-size: 14px; font-weight: 600; text-decoration: none; padding: 14px 28px; border-radius: 8px;">
                Répondre à ${name}
              </a>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color: #fafafa; padding: 24px 40px; text-align: center; border-top: 1px solid #e4e4e7;">
              <p style="margin: 0 0 8px 0; font-size: 13px; color: #71717a;">
                Message envoyé depuis <a href="https://maybe-agency.site" style="color: #f97316; text-decoration: none;">maybe-agency.site</a>
              </p>
              <p style="margin: 0; font-size: 12px; color: #a1a1aa;">
                © ${new Date().getFullYear()} Maybe Agency. Tous droits réservés.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`
}

export async function POST(request: NextRequest) {
  try {
    const { name, email, subject, message, budget } = await request.json()

    // Validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Champs obligatoires manquants (name, email, message)' },
        { status: 400 }
      )
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: 'Email invalide' },
        { status: 400 }
      )
    }

    // Envoi email
    const { error } = await resend.emails.send({
      from: 'Maybe Agency <onboarding@resend.dev>',
      to: CONTACT_EMAIL,
      reply_to: email,
      subject: `📩 Nouveau message de ${name}${subject ? ` - ${subject}` : ''}`,
      html: generateEmailHTML(name, email, subject, budget, message),
    })

    if (error) {
      console.error('Resend error:', error)
      return NextResponse.json({ error: 'Erreur envoi email', details: error.message }, { status: 500 })
    }

    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}
