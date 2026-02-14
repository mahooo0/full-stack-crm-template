interface ConfirmationTemplateProps {
  domain: string
  token: string
}

export function getConfirmationTemplate({
  token,
  domain
}: ConfirmationTemplateProps): string {
  const confirmationUrl = `${domain}/auth/new-verification?token=${token}`

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 0; background-color: #f9fafb; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
  <div style="max-width: 448px; margin: 0 auto; padding: 32px 16px;">
    <div style="background-color: #ffffff; border-radius: 8px; border: 1px solid #e5e7eb; padding: 32px; margin-bottom: 16px; box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);">
      <div style="text-align: center; margin-bottom: 24px;">
        <div style="width: 64px; height: 64px; background-color: #6366f1; border-radius: 50%; margin: 0 auto 16px; line-height: 64px; text-align: center;">
          <span style="color: white; font-size: 24px;">&#9993;</span>
        </div>
        <h1 style="font-size: 24px; font-weight: bold; color: #111827; margin: 0 0 8px;">Confirm Your Email</h1>
        <p style="color: #6b7280; font-size: 16px; margin: 0;">We're excited to have you! Please confirm your email address to get started.</p>
      </div>
      <div style="margin-bottom: 24px;">
        <p style="color: #374151; font-size: 16px; margin: 0 0 16px;">Hello!</p>
        <p style="color: #374151; font-size: 16px; margin: 0 0 24px;">
          Thank you for signing up! To complete your registration and secure your account,
          please click the button below to verify your email address.
        </p>
        <div style="text-align: center; margin-bottom: 24px;">
          <a href="${confirmationUrl}" style="display: inline-block; background-color: #6366f1; color: #ffffff; text-decoration: none; font-weight: 600; padding: 12px 32px; border-radius: 8px; font-size: 16px;">
            Confirm Email Address
          </a>
        </div>
        <p style="font-size: 14px; color: #9ca3af; text-align: center; margin: 0 0 16px;">
          Button not working? Copy and paste this link into your browser:
        </p>
        <p style="font-size: 12px; color: #9ca3af; text-align: center; word-break: break-all; background-color: #f9fafb; padding: 12px; border-radius: 4px; border: 1px solid #e5e7eb;">
          ${confirmationUrl}
        </p>
      </div>
      <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 24px 0;">
      <div>
        <div style="background-color: #fefce8; border: 1px solid #fde047; border-radius: 8px; padding: 16px; margin-bottom: 16px;">
          <p style="font-size: 14px; color: #854d0e; font-weight: 500; margin: 0 0 4px;">Important:</p>
          <p style="font-size: 14px; color: #a16207; margin: 0;">
            This verification link will expire in 24 hours for security reasons.
          </p>
        </div>
        <p style="font-size: 14px; color: #9ca3af;">
          If you didn't create an account with us, you can safely ignore this email.
          Your email address will not be added to our system.
        </p>
      </div>
    </div>
    <div style="text-align: center;">
      <p style="font-size: 12px; color: #9ca3af; margin: 0 0 8px;">Thank you for choosing our service!</p>
      <p style="font-size: 12px; color: #9ca3af; margin: 0;">This is an automated message, please do not reply to this email.</p>
    </div>
  </div>
</body>
</html>
`
}
