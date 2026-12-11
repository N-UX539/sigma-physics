import {
  BarChartIcon,
  FileQuestionMark,
  Radio,
  UsersRound,
} from "lucide-react";

export const brandLogo = {
  label: "ওয়াসিম স্যার ফিজিক্স",
};

export const navLinks = [
  { id: "courses", label: "কোর্সসমূহ", href: "/courses" },
  { id: "q-bank", label: "প্রশ্নব্যাংক", href: "/q-bank" },
  { id: "exam", label: "পরীক্ষা", href: "/exam" },
  { id: "d-class", label: "ফ্রি ক্লাস", href: "/d-class" },
  { id: "contact", label: "যোগাযোগ", href: "/contact" },
];

export const Status = [
  {
    id: "total-examinees",
    value: "৪৫,০০০+",
    label: "মোট পরীক্ষার্থী",
    icon: UsersRound,
  },
  {
    id: "live-exams",
    value: "৩টি",
    label: "লাইভ এক্সাম চলমান",
    icon: Radio,
    isLive: true,
  },
  {
    id: "conceptual-mcqs",
    value: "২৫,০০০+",
    label: "কনসেপচুয়াল MCQ",
    icon: FileQuestionMark,
  },
  {
    id: "national-accuracy",
    value: "৭৮.৪%",
    label: "গড় জাতীয় নির্ভুলতা",
    icon: BarChartIcon,
  },
];
