export class NotificationHelper {
  mailer: Transporter;
  constructor(mailer: Transporter) {
    this.mailer = mailer;
  }

  async sendUserMail(to: string, subject: string, message: string, from = "") {
    const info = await this.mailer.sendMail({
      to,
      from,
      subject,
      text: message,
    });

    return info;
  }
}
