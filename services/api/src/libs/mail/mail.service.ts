import { MailerService } from '@nestjs-modules/mailer'
import { Injectable } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'

import { getConfirmationTemplate } from './templates/confirmation.template'
import { getRecoveryTemplate } from './templates/recovery.template'
import { getTwoFactorTemplate } from './templates/two-factor.template'

@Injectable()
export class MailService {
  constructor(
    private readonly mailerService: MailerService,
    private readonly configService: ConfigService
  ) {}

  public async sendConfirmationEmail(email: string, token: string) {
    const domain = this.configService.getOrThrow<string>('ALLOWED_ORIGIN')

    const html = getConfirmationTemplate({ token, domain })

    return this.sendEmail(email, 'Confirm your email', html)
  }

  public async sendRecoveryEmail(email: string, token: string) {
    const domain = this.configService.getOrThrow<string>('ALLOWED_ORIGIN')

    const html = getRecoveryTemplate({ token, domain })

    return this.sendEmail(email, 'Reset your password', html)
  }

  public async sendTwoFactorTokenEmail(email: string, token: string) {
    const domain = this.configService.getOrThrow<string>('ALLOWED_ORIGIN')

    const html = getTwoFactorTemplate({ token, domain })

    return this.sendEmail(email, 'Your verification code', html)
  }

  private sendEmail(to: string, subject: string, html: string) {
    const from = this.configService.getOrThrow<string>('MAIL_FROM')

    return this.mailerService.sendMail({
      to,
      from,
      subject,
      html
    })
  }
}
