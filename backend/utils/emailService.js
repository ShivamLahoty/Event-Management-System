const nodemailer = require('nodemailer');
require('dotenv').config();

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

const sendEventRegistrationEmail = async (email, name, event) => {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: `Registration Confirmed - ${event.title}`,
    html: `
        <h2>Event Registration Confirmed! 🎉</h2>
        <p>Dear <strong>${name}</strong>,</p>
        <p>You have successfully registered for <strong>${event.title}</strong>!</p>
        <p><strong>Event Details:</strong></p>
        <ul>
          <li>Date & Time: ${new Date(event.event_date).toLocaleString()}</li>
          <li>Location: ${event.location}</li>
        </ul>
        <p>Best regards,<br>Event Management Team</p>
      `
    };

  try {
    await transporter.sendMail(mailOptions);
    console.log('✓ Email sent successfully');
  } catch (error) {
    console.error('✗ Email sending failed:', error.message);
    throw error;
  }
};

module.exports = { sendEventRegistrationEmail };
