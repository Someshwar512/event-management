const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const sendConfirmationEmail = async ({ to, event, ticketNumber, qrCodeDataUrl }) => {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto;">
      <h2>Registration Confirmed! 🎉</h2>
      <p>You're registered for <strong>${event.title}</strong>.</p>
      <ul>
        <li><strong>Date:</strong> ${new Date(event.date).toDateString()}</li>
        <li><strong>Time:</strong> ${event.time}</li>
        <li><strong>Location:</strong> ${event.location}, ${event.city}</li>
        <li><strong>Ticket Number:</strong> ${ticketNumber}</li>
      </ul>
      ${qrCodeDataUrl ? `<p>Show this QR code at the entrance:</p><img src="${qrCodeDataUrl}" width="180" />` : ''}
      <p>See you there!</p>
    </div>
  `;

  await transporter.sendMail({
    from: `"Event Management" <${process.env.EMAIL_USER}>`,
    to,
    subject: `Confirmation: ${event.title}`,
    html,
  });
};

module.exports = { sendConfirmationEmail };
