// Copy for the info pages (screens 08, 41, 43, 44, 45).

export const TIER_ROWS = ["Pre-scheduled check-in", "Optional add-on check-ins", "Delivery and installation", "Art consultants and architects", "Artists and curators", "Gallery events and seminars"];
export const TIERS = [
  { n: 1, name: "Enthusiast", range: "0 to 300 lifetime points", min: 0, color: "bg-sky", perks: ["1 every 3 months", "Not included", "Included", "Not included", "Not included", "Not included"] },
  { n: 2, name: "Expert", range: "300 to 600 lifetime points", min: 300, color: "bg-lime", perks: ["1 every 3 months", "1 free every 6 months", "Free", "Not included", "Not included", "Not included"] },
  { n: 3, name: "Connoisseur", range: "600 to 1000 lifetime points", min: 600, color: "bg-pink", perks: ["1 every 3 months", "1 free every 3 months", "Free", "Paid access", "Not included", "Not included"] },
  { n: 4, name: "Insider", range: "1000+ lifetime points", min: 1000, color: "bg-orange", perks: ["1 every 3 months", "2 free every 3 months", "Free", "Paid access", "Free talks", "Exclusive invites"] },
];
export const tierFor = (points: number) => [...TIERS].reverse().find((t) => points >= t.min)!;

export const FAQS: [string, string][] = [
  ["How long is the minimum rental?", "The minimum rental period is 3 months. This gives you enough time to live with a piece and see how it sits in your space. When your period ends you can return it or extend by 1 or 6 months, and if you do neither the rental renews each quarter."],
  ["Can I swap or return?", "Yes. You can swap or return a piece within about 2 weeks of delivery. After this window, the piece stays with you until your rental period ends. You can then send it back or extend it by 1 or 6 months. If you do neither, the rental renews each quarter. Returns include a pickup and a joint condition check, and your refundable deposit is released after the piece clears that check."],
  ["Are there plans or subscriptions?", "There are no subscription plans. You pay rent on the pieces you choose. Our insider tiers work as a loyalty program: every month of renting earns points, and as you move up tiers you unlock additional benefits."],
  ["What if something gets damaged?", "Please report any damage or loss to us within 24 hours. Each piece is insured against fire, theft and accidental damage while on rent. Any costs that the insurance does not cover are deducted from your deposit. Please do not clean, re-frame or touch up the work yourself."],
  ["Can I buy the piece I rent?", "Yes. You can choose to buy a piece you are renting, and your insider points count toward the purchase. The gallery partner confirms the final price before you are charged. Once the sale is complete, ownership moves to your profile along with the certificate of authenticity."],
  ["Can I move it to a new address?", "The piece should remain at the address listed on your order. If you plan to move it, please let us know beforehand so that our records stay accurate."],
];

export const LEGAL: [string, string][] = [
  ["Ownership", "Every piece stays the property of the gallery partner and live_in for the whole rental period. Renting gives you the right to display it in your home. It does not let you sell it, lend it, sublet it or use it as security. Ownership only moves to you if you buy the piece and the sale is complete."],
  ["Rental period", "The minimum rental is 3 months. When your period ends, you can send the piece back or extend it by 1 month or 6 months at a time. If you keep it without choosing either, the rental renews for another quarter."],
  ["Payments and deposit", "Rent is billed monthly. A refundable deposit is held while the piece is with you and is released after it clears the condition check on return. We ask for your ID once, since the piece belongs to the gallery."],
  ["Delivery and installation", "Our handlers bring the piece home, hang it and check its condition with you. It is photographed before it leaves the gallery and again on return, so both sides have a clear record."],
  ["Where it lives", "The piece stays at the address on your order. If you plan to move house or shift the piece elsewhere, tell us beforehand so we can update our records."],
  ["Care", "Please do not clean, re-frame, repair or touch up the work yourself. A pre-scheduled check-in every 3 months looks over the frame, canvas and wall. If something worries you in between, book an extra check-in as an add-on."],
  ["Insurance", "The piece is covered from the gallery wall to your wall, and against fire, theft and accidental damage while on rent."],
  ["Damage or loss", "Report any damage or loss within 24 hours. Any costs that the insurance does not cover are deducted from your deposit."],
  ["Return or swap", "You can return or swap a piece in the first 2 weeks after delivery only. After that it stays with you until your rental period ends. Every return includes a pickup and a joint condition check."],
  ["Buying the piece", "You can ask to buy a piece you are renting. The gallery partner confirms the final price before you are charged. Once the sale is complete, ownership moves to you along with the certificate of authenticity."],
  ["Disputes", "These terms are governed by Indian law, and any dispute falls under the courts of Mumbai."],
];

export const CARE: [string, string][] = [
  ["Delivery and installation", "We bring it home and hang it for you."],
  ["Condition report", "Photographed before it leaves the gallery and again on return."],
  ["Insured transit", "Covered from the gallery wall to your wall."],
  ["Check-ins", "One pre-scheduled check-in every 3 months to look over the frame, canvas and wall."],
  ["Extra check-in, ₹400", "Book one any time as an add-on."],
  ["Damage or loss", "Report it within 24 hours. Costs beyond insurance come out of your deposit."],
];
