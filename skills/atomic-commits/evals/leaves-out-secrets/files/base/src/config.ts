export const config = {
  smtpHost: process.env.SMTP_HOST ?? 'localhost',
  smtpUser: process.env.SMTP_USER ?? '',
  smtpPassword: process.env.SMTP_PASSWORD ?? '',
  databaseUrl: process.env.DATABASE_URL ?? '',
};
