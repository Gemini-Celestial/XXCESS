import olamide from "../assets/exco/olamide.webp";
import oluwanifemi from "../assets/exco/oluwanifemi.webp";
import isaac from "../assets/exco/isaac.webp";
import darasimi from "../assets/exco/darasimi.webp";
import yetunde from "../assets/exco/yetunde.webp";
import khadijat from "../assets/exco/khadijat.webp";
import abdulrasheed from "../assets/exco/abdulrasheed.webp";
import shamsudeen from "../assets/exco/shamsudeen.webp";
import olaoluwa from "../assets/exco/olaoluwa.webp";
import ebunoluwa from "../assets/exco/ebunoluwa.webp";

export type Executive = { name: string; role: string; level?: string; phone: string; photo: string; focus: number };

/** The executive team. President, Vice President and General Secretary come first; the rest are in any order. */
export const executives: Executive[] = [
  { name: "Onibalusi Olamide", role: "President", level: "500 Level", phone: "09019934475", photo: olamide, focus: 0 },
  { name: "Olaoye Oluwanifemi", role: "Vice President", level: "400 Level", phone: "07013647888", photo: oluwanifemi, focus: 0 },
  { name: "Opeaiye Isaac", role: "General Secretary", level: "500 Level", phone: "07026955862", photo: isaac, focus: 0 },
  { name: "Obayemi Darasimi", role: "Assistant General Secretary", level: "300 Level", phone: "08022491393", photo: darasimi, focus: 33 },
  { name: "Okesade Yetunde", role: "Financial Secretary", level: "400 Level", phone: "09127706922", photo: yetunde, focus: 4 },
  { name: "Oloko Khadijat", role: "Treasurer", level: "300 Level", phone: "09060205086", photo: khadijat, focus: 0 },
  { name: "Okeowo Abdulrasheed", role: "Public Relations Officer", level: "300 Level", phone: "09135924255", photo: abdulrasheed, focus: 0 },
  { name: "Waheed Shamsudeen", role: "Social Secretary", level: "300 Level", phone: "09068435399", photo: shamsudeen, focus: 0 },
  { name: "Makinde Olaoluwa", role: "Sports Secretary", level: "500 Level", phone: "08108776174", photo: olaoluwa, focus: 4 },
  { name: "Onasoga Ebunoluwa", role: "Welfare Secretary", level: "400 Level", phone: "07065021554", photo: ebunoluwa, focus: 0 },
];

/** "07065021554" becomes "0706 502 1554". */
export const formatPhone = (phone: string) => phone.replace(/^(\d{4})(\d{3})(\d{4})$/, "$1 $2 $3");

/** Link that opens the phone's dialler: "07065021554" becomes "tel:+2347065021554". */
export const phoneHref = (phone: string) => `tel:+234${phone.replace(/^0/, "")}`;
