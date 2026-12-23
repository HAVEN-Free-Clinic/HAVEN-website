/** A person on the leadership board. */
export interface Person {
  name: string;
  title?: string;
  photo?: string;
  email?: string;
}

export interface Department {
  code: string;
  label: string;
  members: Person[];
}

/**
 * The student directors as last typed in by hand.
 *
 * NOT the source of truth: the page shows the live board from HAVEN Hub (see
 * StudentDirectors.tsx) and uses this only when the Hub cannot be reached. To
 * change who is listed, change the roster in the Hub, not this file.
 */
export const FALLBACK_DEPARTMENTS: Department[] = [
  {
    code: "EXEC",
    label: "Executive Directors",
    members: [
      {
        name: "Antigone Antonakakis",
        email: "antigone.antonakakis@yale.edu",
      },
      { name: "Wilton Sun", email: "wilton.sun@yale.edu" },
      { name: "Andy Gu", email: "andy.gu@yale.edu" },
    ],
  },
  {
    code: "SRR",
    label: "Student Recruitment & Relations",
    members: [
      {
        name: "Fareed Salmon",
        email: "fareed.salmon@yale.edu",
      },
      { name: "Sharna Saha", email: "sharna.saha@yale.edu" },
      { name: "William Liu", email: "william.liu@yale.edu" },
      { name: "Phil Xu", email: "phil.xu@yale.edu" },
    ],
  },
  {
    code: "ITCM",
    label: "IT & Communications",
    members: [
      { name: "Alex Nelson", email: "a.nelson@yale.edu" },
      { name: "Jack Carney", email: "j.carney@yale.edu", photo: "/images/jack-carney.jpg" },
      {
        name: "Madison Williams",
        email: "madison.williams@yale.edu",
      },
      { name: "Zach Minter", email: "zachary.minter@yale.edu" },
    ],
  },
  {
    code: "BVHD",
    label: "Behavioral Health",
    members: [
      { name: "Goeun Lee", email: "goeun.g.lee@yale.edu" },
      { name: "Samuel Suh", email: "sam.suh@yale.edu" },
      {
        name: "Yash Wadwekar",
        email: "yash.wadwekar@yale.edu",
      },
    ],
  },
  {
    code: "EDUC",
    label: "Education",
    members: [
      { name: "Harsh Patel", email: "harsh.patel@yale.edu" },
      { name: "Johnny Yue", email: "johnny.yue@yale.edu" },
      {
        name: "Nikkita Khattar",
        email: "nikkita.khattar@yale.edu",
      },
    ],
  },
  {
    code: "MDIC",
    label: "Insurance Counseling",
    members: [
      { name: "Allison Cho", email: "a.cho@yale.edu" },
      {
        name: "Blake Maulsby",
        email: "blake.maulsby@yale.edu",
      },
      { name: "Brandon Ngo", email: "brandon.ngo@yale.edu" },
      { name: "Sourav Roy", email: "sourav.roy@yale.edu" },
    ],
  },
  {
    code: "FIND",
    label: "Finance & Development",
    members: [
      {
        name: "Adam Lombroso",
        email: "adam.lombroso@yale.edu",
      },
      { name: "Kate Yang", email: "kate.yang@yale.edu" },
      {
        name: "Pete Hatzelamprou",
        email: "pete.hatzelamprou@yale.edu",
      },
    ],
  },
  {
    code: "FOOD",
    label: "Food Pharmacy",
    members: [
      {
        name: "Jason Weinstein",
        email: "j.weinstein@yale.edu",
      },
      {
        name: "Katrina Dietsche",
        email: "katrina.dietsche@yale.edu",
      },
    ],
  },
  {
    code: "ICDD",
    label: "Infectious and Chronic Disease",
    members: [
      {
        name: "Ifunanya Okeke",
        email: "ifunanya.okeke@yale.edu",
      },
      { name: "Laura Evans", email: "laura.evans@yale.edu" },
      {
        name: "Sadde Mohamed",
        email: "sadde.mohamed@yale.edu",
      },
    ],
  },
  {
    code: "INTP",
    label: "Interpreting",
    members: [
      { name: "Edis Mesic", email: "edis.mesic@yale.edu" },
      {
        name: "Lupe Hernandez Zavala",
        email: "guadalupe.hernandezzavala@yale.edu",
      },
      {
        name: "Joaquin Caceres Melgarejo",
        email: "joaquin.caceresmelgarejo@yale.edu",
      },
    ],
  },
  {
    code: "PHLO",
    label: "Phlebotomy",
    members: [
      { name: "Amanda Girod", email: "amanda.girod@yale.edu" },
      {
        name: "Danielle Lee",
        email: "danielle.s.lee@yale.edu",
      },
      {
        name: "Jovan Stanisavic",
        email: "jovan.stanisavic@yale.edu",
      },
      {
        name: "Rohan Lokanadham",
        email: "rohan.lokanadham@yale.edu",
      },
      {
        name: "Surabhi Kumar",
        email: "surabhi.kumar@yale.edu",
      },
    ],
  },
  {
    code: "ORHI",
    label: "Oral Health",
    members: [
      { name: "Justin Fan", email: "justin.fan@yale.edu" },
      {
        name: "Laurie Jimenez",
        email: "laurie.jimenez@yale.edu",
      },
      {
        name: "Sofia Arbelaez",
        email: "sofia.arbelaez@yale.edu",
      },
    ],
  },
  {
    code: "PATS",
    label: "Patient Services",
    members: [
      {
        name: "Anthony Vazquez",
        email: "anthony.vazquez@yale.edu",
      },
      {
        name: "Ashley Raffaeli",
        email: "ashley.raffaeli@yale.edu",
      },
      {
        name: "Catalina Ossmann",
        email: "catalina.ossmann@yale.edu",
      },
      {
        name: "Katherine Pena",
        email: "katherine.pena@yale.edu",
      },
      {
        name: "Madison Kesler",
        email: "madison.kesler@yale.edu",
      },
      { name: "Paola Corral", email: "paola.corral@yale.edu" },
      {
        name: "Selena Reyes-Flores",
        email: "selena.reyes-flores@yale.edu",
      },
    ],
  },
  {
    code: "PHAM",
    label: "Medication Access",
    members: [
      { name: "Matthew Liu", email: "matt.liu@yale.edu" },
      {
        name: "Meridith Hoover",
        email: "meridith.hoover@yale.edu",
      },
      { name: "Nick Bhasin", email: "nick.bhasin@yale.edu" },
      {
        name: "Parker Jarman",
        email: "parker.jarman@yale.edu",
      },
      { name: "Sarah Li", email: "sarah.li.sl2969@yale.edu" },
    ],
  },
  {
    code: "PNLC",
    label: "Care Coordination",
    members: [
      {
        name: "Anthony Wilson",
        email: "anthony.wilson@yale.edu",
      },
      {
        name: "Betty Duran-Becerra",
        email: "beatriz.duran-becerra@yale.edu",
      },
      {
        name: "Frentzen Pakpahan",
        email: "frentzen.pakpahan@yale.edu",
      },
      {
        name: "Gretchen Long",
        email: "gretchen.long@yale.edu",
      },
      { name: "Hannah Qin", email: "hannah.qin@yale.edu" },
      { name: "Ju Hyun Lee", email: "j.lee@yale.edu" },
      { name: "Lucy Kim", email: "lucy.kim@yale.edu" },
      { name: "Sean Liu", email: "sean.liu@yale.edu" },
    ],
  },
  {
    code: "QAQI",
    label: "Quality Assurance & Improvement",
    members: [
      { name: "Emily Gu", email: "emily.gu@yale.edu" },
      {
        name: "Oghenetefike Okotete",
        email: "oghenetefike.okotete@yale.edu",
      },
      {
        name: "Theodore Koob",
        email: "theodore.koob@yale.edu",
      },
    ],
  },
  {
    code: "REFF",
    label: "Referrals",
    members: [
      { name: "Erin Hu", email: "erin.hu@yale.edu" },
      { name: "Lamia Ayaz", email: "lamia.ayaz@yale.edu" },
      {
        name: "Tenzin Dhondup",
        email: "tenzin.dhondup@yale.edu",
      },
    ],
  },
  {
    code: "SOSE",
    label: "Social Services",
    members: [
      { name: "Elle Stearns", email: "elle.stearns@yale.edu" },
      {
        name: "Lilia Potter-Schwartz",
        email: "lilia.potter-schwartz@yale.edu",
      },
      {
        name: "Theresa Marciano",
        email: "theresa.marciano@yale.edu",
      },
    ],
  },
  {
    code: "VADC",
    label: "Vaccine Coordination",
    members: [
      {
        name: "Georgio Maroun",
        email: "georgio.maroun@yale.edu",
      },
      {
        name: "Joe Abou-Khalil",
        email: "Joe.abou-khalil@yale.edu",
      },
      {
        name: "Ritvik Senjalia",
        email: "ritvik.senjalia@yale.edu",
      },
    ],
  },
  {
    code: "PCAR",
    label: "Clinical Advisors",
    members: [
      {
        name: "Andrew Craver",
        email: "andrew.craver@yale.edu",
      },
      {
        name: "Carlos Hernandez Castillo",
        email: "carlos.hernandezcastillo@yale.edu",
      },
      { name: "Daniel Wang", email: "daniel.wang@yale.edu" },
      {
        name: "Hye Young Choi",
        email: "hyeyoung.choi@yale.edu",
      },
      {
        name: "Matthew Andersen",
        email: "matthew.andersen@yale.edu",
      },
      { name: "Tyger Lin", email: "tyger.lin@yale.edu" },
      {
        name: "Victoria Kong",
        email: "victoria.kong@yale.edu",
      },
    ],
  },
  {
    code: "FCRL",
    label: "Faculty Relations",
    members: [
      {
        name: "Haley Xiaohe Zhang",
        email: "haleyxiaohe.zhang@yale.edu",
      },
      {
        name: "Jaspreet Kandola",
        email: "jaspreet.kandola@yale.edu",
      },
    ],
  },
  {
    code: "SRHD",
    label: "Sexual & Reproductive Health",
    members: [
      {
        name: "Jasmine Jiang",
        email: "jasmine.jiang@yale.edu",
      },
      { name: "Kexin Meng", email: "kexin.meng@yale.edu" },
      { name: "Kyra Seiger", email: "kyra.seiger@yale.edu" },
    ],
  },
  {
    code: "PBRL",
    label: "Public Relations",
    members: [
      { name: "Shriya Kunam", email: "shriya.kunam@yale.edu" },
    ],
  },
  {
    code: "MDLP",
    label: "Medical Legal Partnership",
    members: [
      {
        name: "Rachel Lerman",
        email: "rachel.lerman@yale.edu",
      },
    ],
  },
  {
    code: "CRAD",
    label: "Community Relations and Development",
    members: [
      {
        name: "Kyle Brennan Feliciano",
        email: "kylebrennan.feliciano@yale.edu",
      },
    ],
  },
];
