const nodemailer = require('nodemailer');

const sendEmail = async ({ to, subject, html }) => {
  try {
    // If SMTP credentials are defaults/placeholders, log to console gracefully
    if (process.env.EMAIL_USER === 'noreply.skillswap@gmail.com') {
      console.log(`[Email Mock Service] To: ${to} | Subject: ${subject}`);
      return true;
    }

    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: process.env.EMAIL_PORT,
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    await transporter.sendMail({
      from: `"Skill Swap Platform" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html
    });

    return true;
  } catch (error) {
    console.error('Email sending failed (continuing in mock mode):', error.message);
    return false;
  }
};

module.exports = sendEmail;
