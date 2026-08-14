/**
 * Real auction data from a season-long IPL auction league that has been run
 * manually in a spreadsheet. Player names, IPL franchise, base prices and the
 * IPL sale price are public. `leaguePaid` is what that league's owners actually
 * bid for the player, which is the interesting number: it shows a real market
 * pricing the same players differently to the real IPL.
 *
 * Owner identities from the source workbook are deliberately not included.
 */

export type AuctionPlayer = {
  name: string;
  role: "BAT" | "AR" | "BOWL";
  team: string;
  /** base price the bidding opens at */
  base: number;
  /** what an IPL franchise paid, in crore */
  ipl: number;
  /** what the league actually paid, in crore */
  leaguePaid: number;
  setNo: number;
};

export const AUCTION_POOL: AuctionPlayer[] = [
  { name: "Rishabh Pant", role: "BAT", team: "LSG", base: 2, ipl: 27.0, leaguePaid: 17.75, setNo: 1 },
  { name: "Shreyas Iyer", role: "BAT", team: "PBKS", base: 2, ipl: 26.75, leaguePaid: 19.0, setNo: 1 },
  { name: "Cameron Green", role: "BAT", team: "KKR", base: 2, ipl: 25.2, leaguePaid: 19.0, setNo: 1 },
  { name: "Heinrich Klaasen", role: "BAT", team: "SRH", base: 2, ipl: 23.0, leaguePaid: 17.0, setNo: 1 },
  { name: "Nicholas Pooran", role: "BAT", team: "LSG", base: 2, ipl: 21.0, leaguePaid: 16.0, setNo: 1 },
  { name: "Virat Kohli", role: "BAT", team: "RCB", base: 2, ipl: 21.0, leaguePaid: 22.5, setNo: 1 },
  { name: "Ruturaj Gaikwad", role: "BAT", team: "CSK", base: 2, ipl: 18.0, leaguePaid: 18.5, setNo: 1 },
  { name: "Sanju Samson", role: "BAT", team: "CSK", base: 2, ipl: 18.0, leaguePaid: 24.0, setNo: 1 },
  { name: "Shubman Gill", role: "BAT", team: "GT", base: 2, ipl: 16.5, leaguePaid: 24.0, setNo: 1 },
  { name: "Suryakumar Yadav", role: "BAT", team: "MI", base: 2, ipl: 16.35, leaguePaid: 15.0, setNo: 1 },
  { name: "Rashid Khan", role: "BOWL", team: "GT", base: 2, ipl: 18.0, leaguePaid: 17.25, setNo: 2 },
  { name: "Matheesha Pathirana", role: "BOWL", team: "KKR", base: 2, ipl: 18.0, leaguePaid: 5.5, setNo: 2 },
  { name: "Jasprit Bumrah", role: "BOWL", team: "MI", base: 2, ipl: 18.0, leaguePaid: 21.0, setNo: 2 },
  { name: "Arshdeep Singh", role: "BOWL", team: "PBKS", base: 2, ipl: 18.0, leaguePaid: 16.0, setNo: 2 },
  { name: "Yuzvendra Chahal", role: "BOWL", team: "PBKS", base: 2, ipl: 18.0, leaguePaid: 12.5, setNo: 2 },
  { name: "Kuldeep Yadav", role: "BOWL", team: "DC", base: 2, ipl: 13.25, leaguePaid: 14.25, setNo: 2 },
  { name: "Trent Boult", role: "BOWL", team: "MI", base: 2, ipl: 12.5, leaguePaid: 15.25, setNo: 2 },
  { name: "Jofra Archer", role: "BOWL", team: "RR", base: 2, ipl: 12.5, leaguePaid: 15.25, setNo: 2 },
  { name: "Josh Hazlewood", role: "BOWL", team: "RCB", base: 2, ipl: 12.5, leaguePaid: 7.75, setNo: 2 },
  { name: "Mohammed Siraj", role: "BOWL", team: "GT", base: 2, ipl: 12.25, leaguePaid: 14.5, setNo: 2 },
  { name: "Yashasvi Jaiswal", role: "AR", team: "RR", base: 2, ipl: 18.0, leaguePaid: 22.5, setNo: 3 },
  { name: "Pat Cummins", role: "AR", team: "SRH", base: 2, ipl: 18.0, leaguePaid: 7.0, setNo: 3 },
  { name: "Axar Patel", role: "AR", team: "DC", base: 2, ipl: 16.5, leaguePaid: 18.5, setNo: 3 },
  { name: "Hardik Pandya", role: "AR", team: "MI", base: 2, ipl: 16.35, leaguePaid: 21.25, setNo: 3 },
  { name: "Prashant Veer", role: "AR", team: "CSK", base: 2, ipl: 14.2, leaguePaid: 9.5, setNo: 3 },
  { name: "Riyan Parag", role: "AR", team: "RR", base: 2, ipl: 14.0, leaguePaid: 13.0, setNo: 3 },
  { name: "Ravindra Jadeja", role: "AR", team: "RR", base: 2, ipl: 14.0, leaguePaid: 10.75, setNo: 3 },
  { name: "Abhishek Sharma", role: "AR", team: "SRH", base: 2, ipl: 14.0, leaguePaid: 22.0, setNo: 3 },
  { name: "Liam Livingstone", role: "AR", team: "SRH", base: 2, ipl: 13.0, leaguePaid: 9.75, setNo: 3 },
  { name: "Shivam Dube", role: "AR", team: "CSK", base: 2, ipl: 12.0, leaguePaid: 12.5, setNo: 3 },
  { name: "Rohit Sharma", role: "BAT", team: "MI", base: 2, ipl: 16.3, leaguePaid: 20.25, setNo: 4 },
  { name: "Jos Buttler", role: "BAT", team: "GT", base: 2, ipl: 15.75, leaguePaid: 15.0, setNo: 4 },
  { name: "Kartik Sharma", role: "BAT", team: "CSK", base: 2, ipl: 14.2, leaguePaid: 5.0, setNo: 4 },
  { name: "KL Rahul", role: "BAT", team: "DC", base: 2, ipl: 14.0, leaguePaid: 20.0, setNo: 4 },
  { name: "Dhruv Jurel", role: "BAT", team: "RR", base: 2, ipl: 14.0, leaguePaid: 8.25, setNo: 4 },
  { name: "Travis Head", role: "BAT", team: "SRH", base: 2, ipl: 14.0, leaguePaid: 20.25, setNo: 4 },
  { name: "Rinku Singh", role: "BAT", team: "KKR", base: 2, ipl: 13.0, leaguePaid: 9.25, setNo: 4 },
  { name: "Phil Salt", role: "BAT", team: "RCB", base: 2, ipl: 11.5, leaguePaid: 15.0, setNo: 4 },
  { name: "Ishan Kishan", role: "BAT", team: "SRH", base: 2, ipl: 11.25, leaguePaid: 22.75, setNo: 4 },
  { name: "Shimron Hetmyer", role: "BAT", team: "RR", base: 2, ipl: 11.0, leaguePaid: 12.25, setNo: 4 },
  { name: "Varun Chakravarthy", role: "BOWL", team: "KKR", base: 2, ipl: 12.0, leaguePaid: 14.0, setNo: 5 },
  { name: "Sunil Narine", role: "BOWL", team: "KKR", base: 2, ipl: 12.0, leaguePaid: 8.0, setNo: 5 },
  { name: "Mitchell Starc", role: "BOWL", team: "DC", base: 2, ipl: 11.75, leaguePaid: 10.0, setNo: 5 },
  { name: "Mayank Yadav", role: "BOWL", team: "LSG", base: 2, ipl: 11.0, leaguePaid: 3.2, setNo: 5 },
  { name: "T Natarajan", role: "BOWL", team: "DC", base: 2, ipl: 10.75, leaguePaid: 3.5, setNo: 5 },
  { name: "Kagiso Rabada", role: "BOWL", team: "GT", base: 2, ipl: 10.75, leaguePaid: 7.0, setNo: 5 },
  { name: "Bhuvneshwar Kumar", role: "BOWL", team: "RCB", base: 2, ipl: 10.75, leaguePaid: 10.0, setNo: 5 },
  { name: "Noor Ahmad", role: "BOWL", team: "CSK", base: 2, ipl: 10.0, leaguePaid: 16.5, setNo: 5 },
  { name: "Mohammed Shami", role: "BOWL", team: "LSG", base: 2, ipl: 10.0, leaguePaid: 9.5, setNo: 5 },
  { name: "Avesh Khan", role: "BOWL", team: "LSG", base: 1, ipl: 9.75, leaguePaid: 8.75, setNo: 5 },
  { name: "Marcus Stoinis", role: "AR", team: "PBKS", base: 2, ipl: 11.0, leaguePaid: 8.0, setNo: 6 },
  { name: "Auqib Nabi", role: "AR", team: "DC", base: 1, ipl: 8.4, leaguePaid: 5.75, setNo: 6 },
  { name: "Tilak Varma", role: "AR", team: "MI", base: 1, ipl: 8.0, leaguePaid: 14.0, setNo: 6 },
  { name: "Harshal Patel", role: "AR", team: "SRH", base: 1, ipl: 8.0, leaguePaid: 7.25, setNo: 6 },
  { name: "Jason Holder", role: "AR", team: "GT", base: 1, ipl: 7.0, leaguePaid: 4.6, setNo: 6 },
  { name: "Marco Jansen", role: "AR", team: "PBKS", base: 1, ipl: 7.0, leaguePaid: 9.25, setNo: 6 },
  { name: "Venkatesh Iyer", role: "AR", team: "RCB", base: 1, ipl: 7.0, leaguePaid: 7.5, setNo: 6 },
  { name: "Nitish Kumar Reddy", role: "AR", team: "SRH", base: 1, ipl: 6.0, leaguePaid: 6.0, setNo: 6 },
  { name: "Krunal Pandya", role: "AR", team: "RCB", base: 1, ipl: 5.75, leaguePaid: 8.0, setNo: 6 },
  { name: "Shashank Singh", role: "AR", team: "PBKS", base: 1, ipl: 5.5, leaguePaid: 7.25, setNo: 6 },
];

export const LEAGUE_RULES = {
  purse: 120,
  squadSize: 18,
  minPerRole: 4,
  maxPerRole: 7,
  maxPerFranchise: 3,
} as const;

export const ROLE_LABEL: Record<AuctionPlayer["role"], string> = {
  BAT: "Batsman",
  AR: "All-rounder",
  BOWL: "Bowler",
};

/** bid increment tiers, from the league's own rules sheet */
export function bidIncrement(current: number): number {
  if (current < 1) return 0.1;
  if (current < 5) return 0.2;
  return 0.25;
}
