const ALLOWED_DOMAINS = ['inspra.ai', 'automateaccelerator.com', 'genus.com'];

export const isAllowedDomain = (email) => {
  const domain = email.split('@')[1]?.toLowerCase();
  return ALLOWED_DOMAINS.includes(domain);
};

export default isAllowedDomain;
