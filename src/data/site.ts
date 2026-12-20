export const site = {
  name: 'Shudh Desi Venture',
  hindiName: 'शुद्ध देसी',
  phoneDisplay: '+91 96543 33056',
  phoneDigits: '919654333056',
  email: 'tusharmidha.05@gmail.com',
  location: 'M-25, Upper Ground Floor, Kalkaji, New Delhi – 110019',
  description:
    'Corporate gift sets, bags, drinkware and branded merchandise for teams, clients and festive occasions.',
};

export function sitePath(path: string) {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const relative = path.replace(/^\/+/, '');
  return relative ? `${base}/${relative}` : `${base}/`;
}

// Festival dates can move each year. Add the next year's date window here
// when planning a campaign; the preview can be forced with ?theme=diwali in dev.
export const seasonalCampaigns = [
  {
    id: 'christmas',
    label: 'The Christmas Edit',
    headline: 'A little more joy in every gesture.',
    description:
      'Thoughtful festive gifting for teams, clients and the people who make your work matter.',
    start: '2026-12-01',
    end: '2026-12-27',
  },
  {
    id: 'diwali',
    label: 'The Diwali Edit',
    headline: 'Let your appreciation shine.',
    description:
      'Celebrate the people behind your business with meaningful gifts for the Festival of Lights.',
    start: '2027-10-01',
    end: '2027-11-05',
  },
];

export const defaultCampaign = {
  id: 'everyday',
  label: 'Corporate gifting, considered',
  headline: 'Make every thank-you feel personal.',
  description:
    'Curated gifts and branded merchandise for the people who move your business forward.',
};

function dateKey(date: Date) {
  return [date.getFullYear(), `${date.getMonth() + 1}`.padStart(2, '0'), `${date.getDate()}`.padStart(2, '0')].join('-');
}

export function getCampaign(date = new Date(), previewId?: string) {
  if (previewId) {
    return seasonalCampaigns.find((campaign) => campaign.id === previewId) ?? defaultCampaign;
  }
  const today = dateKey(date);
  return seasonalCampaigns.find((campaign) => today >= campaign.start && today <= campaign.end)
    ?? defaultCampaign;
}
