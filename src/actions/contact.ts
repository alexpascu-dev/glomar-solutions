'use server';

export type ContactState = {
  status: 'idle' | 'success' | 'error';
  message?: string;
};

export async function submitContact(
  _prev: ContactState,
  formData: FormData
): Promise<ContactState> {
  const name = formData.get('name') as string;
  const email = formData.get('email') as string;
  const phone = formData.get('phone') as string;
  const message = formData.get('message') as string;

  if (!name || !email || !message) {
    return { status: 'error', message: 'Please fill in all required fields.' };
  }

  const smtpPassword = process.env.SMTP_PASSWORD;

  if (smtpPassword) {
    try {
      const nodemailer = await import('nodemailer');
      const transporter = nodemailer.default.createTransport({
        host: 'mail.glomarsolutions.ro',
        port: 465,
        secure: true,
        auth: {
          user: 'office@glomarsolutions.ro',
          pass: smtpPassword,
        },
      });

      await transporter.sendMail({
        from: '"Glomar Website" <office@glomarsolutions.ro>',
        to: 'office@glomarsolutions.ro',
        subject: `Mesaj nou de la ${name}`,
        text: `Nume: ${name}\nEmail: ${email}\nTelefon: ${phone || '-'}\n\nMesaj:\n${message}`,
        replyTo: email,
      });
    } catch {
      return { status: 'error' };
    }
  } else {
    // Development fallback — no SMTP_PASSWORD set
    console.log('[Contact form]', { name, email, phone, message });
  }

  return { status: 'success' };
}
