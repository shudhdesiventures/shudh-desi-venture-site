export type Product = { title: string; image: string; alt: string; description: string };
export type ProductCategory = {
  id: string;
  title: string;
  eyebrow: string;
  description: string;
  cover: string;
  coverAlt: string;
  // Product photo shown first in this collection's homepage carousel.
  homepageImage?: string;
  products: Product[];
};

const item = (title: string, image: string, description: string, alt = title): Product => ({
  title, image, alt, description,
});

export const categories: ProductCategory[] = [
  {
    id: 'gift-sets', title: 'Corporate gift sets', eyebrow: 'Ready to make an impression',
    description: 'Coordinated sets for employee welcome kits, client appreciation, events and festive gifting. Ask us about custom combinations and branded packaging.',
    cover: '/images/combo/onboarding-gift-set.webp', coverAlt: 'Black corporate onboarding gift set with coordinated accessories',
    homepageImage: '/images/combo/2-in-1-corporate-gift-set.webp',
    products: [
      item('Onboarding Gift Set', '/images/combo/onboarding-gift-set.webp', 'A coordinated welcome gift set for new team members.'),
      item('2 in 1 Corporate Gift Set', '/images/combo/2-in-1-corporate-gift-set.webp', 'A notebook and pen pairing for everyday work.'),
      item('2 in 1 Gift Set', '/images/combo/2-in-1-gift-set.webp', 'A compact notebook and pen set, ready to personalise.'),
      item('3 in 1 Gift Set with Bottle', '/images/combo/3-in-1-gift-set-diary-metal-pen-bottle.webp', 'A diary, metal pen and bottle in one coordinated set.'),
      item('3 in 1 Diary, Pen & Keychain Set', '/images/combo/3-in-1-gift-set-diary-pen-keychain-black.webp', 'A useful desk and everyday carry set.'),
      item('3 in 1 Diary, Pen & Keychain Set · Blue', '/images/combo/3-in-1-gift-set-diary-pen-keychain-blue.webp', 'A blue colourway of the diary, pen and keychain set.'),
      item('Corporate 4 in 1 Gift Set', '/images/combo/corporate-4in1-gift-set.webp', 'A multi-piece corporate gift set in a presentation box.'),
      item('5 in 1 Stylish Gift Set', '/images/combo/5-in-1-stylish-corporate-gift-set-collection.webp', 'A broad selection of coordinated gifting essentials.'),
      item('Exclusive 5 in 1 Gift Set', '/images/combo/exclusive-5in1-gift-set.webp', 'A five-piece gift set for a considered corporate gesture.'),
      item('Premium 2 in 1 Gift Set', '/images/combo/premium-2in1-gift-set.webp', 'A premium two-piece notebook and pen presentation set.'),
      item('Prime Executive 3 in 1 · Black', '/images/combo/prime-executive-3-in-1-gift-set-black.webp', 'A diary, drinkware and pen set in black.'),
      item('Prime Executive 3 in 1 · Orange', '/images/combo/prime-executive-3-in-1-gift-set-orange.webp', 'A warm colourway of the executive three-piece set.'),
      item('Diary, Bottle & Pen Set', '/images/combo/dairy-temperature-bottle-pen-set.webp', 'A diary, temperature bottle and pen presentation set.'),
    ],
  },
  {
    id: 'diaries', title: 'Diaries & notebooks', eyebrow: 'Everyday desk companions',
    description: 'Corporate diaries and notebooks for meetings, planning and welcome kits. Add a logo with suitable branding and finishing options.',
    cover: '/images/diary/corporate-executive-diary.webp', coverAlt: 'Corporate executive diary in several colours',
    products: [
      item('A5 PU Notebook', '/images/diary/a5-pu-notebook.webp', 'A5 format notebook for notes, plans and meetings.'),
      item('Brown Office Diary', '/images/diary/brown-office-diary.webp', 'A classic brown diary for daily work.'),
      item('Corporate Executive Diary', '/images/diary/corporate-executive-diary.webp', 'An executive diary available in multiple colours.'),
      item('Dark Brown Corporate Diary', '/images/diary/dark-brown-corporate-diary.webp', 'A dark brown diary with a refined cover.'),
      item('Navy Blue Corporate Diary', '/images/diary/navy-blue-corporate-diary.webp', 'A navy diary for desks and welcome kits.'),
      item('Nescafe Size Leather Diary', '/images/diary/nescafe-size-leather-diary.webp', 'A compact leather diary format.'),
    ],
  },
  {
    id: 'drinkware', title: 'Drinkware', eyebrow: 'Made for the daily routine',
    description: 'Tumblers, bottles, sippers, mugs and glassware for teams and clients. Product styles and colours can be discussed when you enquire.',
    cover: '/images/drinkware/highqualitytumbler.webp', coverAlt: 'Reusable tumblers in assorted colours',
    products: [
      item('750 ml Water Bottle', '/images/drinkware/750ml-waterbottle.webp', 'An insulated 750 ml bottle for everyday hydration.'),
      item('Beverage Mug', '/images/drinkware/bevaragemug.webp', 'A handled travel mug with a lid.'),
      item('Glass Jar Sipper', '/images/drinkware/glassjarsipper.webp', 'A reusable glass jar with a sipping lid.'),
      item('Glass Water Bottle', '/images/drinkware/glasswaterbottle.webp', 'A reusable glass water bottle.'),
      item('Gym Shaker', '/images/drinkware/gymshaker.webp', 'A shaker bottle suited to active routines.'),
      item('Reusable Tumbler', '/images/drinkware/highqualitytumbler.webp', 'Reusable tumblers shown in assorted colours.'),
      item('Insulated Coffee Tumblers', '/images/drinkware/insulated-coffee-tumblers.webp', 'Insulated tumblers for coffee and other hot drinks.'),
      item('Insulated Sipper', '/images/drinkware/insulatedsipper.webp', 'An insulated bottle with a convenient carry loop.'),
      item('Polo Cup', '/images/drinkware/polocup.webp', 'A handled cup for coffee, tea and desk use.'),
      item('Quench Tumbler 2.0', '/images/drinkware/quench-tumbler-2-0.webp', 'A handled tumbler with a straw lid.'),
      item('Reusable Glass Cups', '/images/drinkware/reusable-glass-cups.webp', 'Reusable glass cups shown in two styles.'),
      item('Small Tea Pot', '/images/drinkware/smallteapot.webp', 'A compact bottle for tea or other drinks.'),
      item('Coffee Mug Collection', '/images/drinkware/stanley-coffee-mug.webp', 'Handled coffee mugs in a range of colours.'),
      item('Test Tube Set', '/images/drinkware/test-tube-shot.webp', 'A presentation set of glass tubes with a bamboo stand.'),
    ],
  },
  {
    id: 'jute-folders', title: 'Jute folders & bags', eyebrow: 'Natural texture, useful design',
    description: 'Jute folders for conferences and work essentials, alongside a corporate carry bag. Branding can be tailored to your brief.',
    cover: '/images/file-folder/premium-jute-folder.webp', coverAlt: 'Premium jute folders for conferences and events',
    homepageImage: '/images/file-folder/jute-file-folders-naturally-styled.webp',
    products: [
      item('Corporate Jute Bag', '/images/file-folder/corporate-jute-bag.webp', 'A structured jute carry bag with a front pocket.'),
      item('Jute File Folders', '/images/file-folder/jute-file-folders-naturally-styled.webp', 'Jute folder styles for documents and conference materials.'),
      item('Premium Jute Folder', '/images/file-folder/premium-jute-folder.webp', 'Premium folders for conferences and events.'),
    ],
  },
  {
    id: 'keychains', title: 'Keychains', eyebrow: 'A small branded detail',
    description: 'Compact everyday accessories that can carry a logo and complement a gift set or welcome kit.',
    cover: '/images/key-chain/leather-keychain.webp', coverAlt: 'Black leather keychain',
    homepageImage: '/images/key-chain/metal-keychain.webp',
    products: [
      item('Leather Keychain', '/images/key-chain/leather-keychain.webp', 'A stitched leather keychain for everyday carry.'),
      item('Metal Keychain', '/images/key-chain/metal-keychain.webp', 'A metal keychain with a clean face for a logo.'),
    ],
  },
  {
    id: 'laptop-bags', title: 'Laptop bags', eyebrow: 'Carry work with you',
    description: 'Laptop bags in varied materials and styles for teams, events and employee kits. Ask about available colours and branding.',
    cover: '/images/laptop-bag/conference-laptop-bag.webp', coverAlt: 'Black conference laptop bag with brown handles',
    products: [
      item('Conference Laptop Bag', '/images/laptop-bag/conference-laptop-bag.webp', 'A structured laptop bag suited to conferences and work travel.'),
      item('Fabric Laptop Bag', '/images/laptop-bag/fabric-laptop-bag.webp', 'A fabric laptop bag with a clean office look.'),
      item('Jute Laptop Bag', '/images/laptop-bag/jute-laptop-bag.webp', 'A jute laptop bag with contrasting trim.'),
      item('PU & Woollen Laptop Bag', '/images/laptop-bag/pu-and-woolen-laptop-bag.webp', 'A two-tone laptop bag with a textured front panel.'),
      item('Stylish Laptop Bag', '/images/laptop-bag/stylish-laptop-bag.webp', 'A casual laptop bag with contrast detailing.'),
      item('Black Leather Laptop Bag', '/images/laptop-bag/true-black-leather-laptop-bag.webp', 'A black leather laptop bag with a slim profile.'),
    ],
  },
];

export const productCount = categories.reduce((sum, category) => sum + category.products.length, 0);
