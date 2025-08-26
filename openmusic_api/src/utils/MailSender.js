const nodemailer = require("nodemailer");
const config = require("./config");

class MailSender {
  constructor() {
    this._transporter = nodemailer.createTransporter({
      host: config.smtp.host,
      port: config.smtp.port,
      secure: true, // true for 465, false for other ports
      auth: {
        user: config.smtp.user,
        pass: config.smtp.password,
      },
    });
  }

  sendEmail(targetEmail, subject, content) {
    const mailOptions = {
      from: config.smtp.user,
      to: targetEmail,
      subject: subject,
      text: content,
      attachments: [
        {
          filename: "playlist.json",
          content: content,
        },
      ],
    };

    return this._transporter.sendMail(mailOptions);
  }
}

module.exports = MailSender;
