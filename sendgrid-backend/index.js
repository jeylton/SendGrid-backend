const express = require('express');
const sgMail = require('@sendgrid/mail');
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

const app = express();
app.use(express.json());

app.post('/send-key', async (req, res) => {
  const { email, key } = req.body;
  if (!email || !key) {
    return res.status(400).send({ success: false, error: 'Email et clé requis.' });
  }
  try {
    await sgMail.send({
      to: email,
      from: 'semporejeriel@gmail.com',
      subject: 'Votre clé de sécurité',
      text: `Bonjour, voici votre clé : ${key}`,
    });
    res.send({ success: true });
  } catch (error) {
    res.status(500).send({ success: false, error: error.message });
  }
});

app.listen(process.env.PORT || 3000, () => console.log('Server running'));



