import { levels, type Level } from "./timetable";

/** Google Drive e-library for course materials. */
export const eLibraryUrl = "https://drive.google.com/drive/folders/1qaHJlpqzF_0MdR3kFoK_POb0aIAPy1lF";

/**
 * Online orientation recordings, one per level. Add a `url` (YouTube, Drive, etc.) when a recording is ready
 * and its card changes from "Coming soon" to "Watch".
 */
export const orientations: { level: Level; url?: string }[] = levels.map((level) => ({ level }));

/** University of Lagos approved academic calendar, 2026/2027 session (approved by Senate on 30 September 2026). */
export type CalendarEntry = { label: string; date: string };

export const calendarSource = "Approved at the Senate meeting of 30 September 2026";

export const academicCalendar: { first: CalendarEntry[]; second: CalendarEntry[] } = {
  first: [
    { label: "Payment of fees and online registration for returning students", date: "Monday, 5 October 2026" },
    { label: "Resumption and commencement of lectures", date: "Monday, 19 October 2026" },
    { label: "End of registration of courses for all students", date: "Friday, 4 December 2026" },
    { label: "Orientation programme for fresh students (1 week)", date: "To be determined" },
    { label: "Matriculation ceremony", date: "To be determined" },
    { label: "Editing of registered courses", date: "Monday, 7 to Sunday, 20 December 2026" },
    { label: "Christmas and New Year break", date: "Monday, 21 December 2026 to Sunday, 3 January 2027" },
    { label: "Resumption from Christmas and New Year break", date: "Monday, 4 January 2027" },
    { label: "Lectures end (13 weeks)", date: "Friday, 15 January 2027" },
    { label: "Lecture-free week and GST examinations", date: "Monday, 18 to Friday, 22 January 2027" },
    { label: "Undergraduate examinations in all faculties (3 weeks)", date: "Monday, 25 January to Friday, 12 February 2027" },
    { label: "Examinations in core courses, Faculty of Education", date: "Monday, 15 to Saturday, 20 February 2027" },
    { label: "End of first semester; second semester registration portal opens", date: "Saturday, 20 February 2027" },
    { label: "57th Convocation ceremonies", date: "Monday, 22 to Friday, 26 February 2027" },
    { label: "First semester break", date: "Monday, 22 February to Saturday, 6 March 2027" },
    { label: "Resumption for second semester", date: "Monday, 8 March 2027" },
    { label: "Consideration of first semester results by BCOS", date: "Tuesday, 23 March 2027" },
    { label: "Senate meeting on first semester results", date: "Wednesday, 31 March 2027" },
  ],
  second: [
    { label: "Online registration of courses begins", date: "Monday, 22 February 2027" },
    { label: "Resumption and commencement of lectures", date: "Monday, 8 March 2027" },
    { label: "End of registration of courses", date: "Sunday, 28 March 2027" },
    { label: "Hall and Faculty Week (lectures continue)", date: "Monday, 5 April to Sunday, 2 May 2027" },
    { label: "Editing of registered courses", date: "Monday, 12 to Sunday, 25 April 2027" },
    { label: "Lectures end (13 weeks)", date: "Friday, 4 June 2027" },
    { label: "Lecture-free week and GST examinations", date: "Monday, 7 to Friday, 11 June 2027" },
    { label: "Undergraduate examinations in all faculties (3 weeks)", date: "Monday, 14 June to Saturday, 3 July 2027" },
    { label: "Examinations in core courses, Faculty of Education", date: "Monday, 5 to Saturday, 10 July 2027" },
    { label: "End of second semester; students depart", date: "Saturday, 10 July 2027" },
    { label: "DLI residential programme (4 weeks)", date: "Monday, 12 July to Saturday, 7 August 2027" },
    { label: "Consideration of second semester results by BCOS", date: "Tuesday, 10 August 2027" },
    { label: "Senate meeting on second semester results", date: "Wednesday, 25 August 2027" },
    { label: "Proposed resumption, 2027/2028 session", date: "Monday, 13 September 2027" },
  ],
};

/** Official links students ask for most. */
export const importantLinks = [
  { label: "University of Lagos", text: "The university's official website and news.", url: "https://unilag.edu.ng" },
  { label: "UNILAG Student Portal", text: "Course registration, fees and results.", url: "https://unilag.edu.ng/student-portal/" },
  { label: "Faculty of Engineering", text: "Faculty news, departments and undergraduate programmes.", url: "https://engineering.unilag.edu.ng" },
  { label: "CESS E-Library", text: "Course materials and past questions on Google Drive.", url: eLibraryUrl },
] as const;

/** Things we are building next, shown so students know more is on the way. */
export const comingSoon = [
  { title: "Past questions", text: "Past exam questions, sorted by course." },
  { title: "CGPA calculator", text: "Work out your GPA and CGPA right in your browser." },
  { title: "Opportunities board", text: "Internships, scholarships and competitions." },
  { title: "Student accounts", text: "Sign in to track your results and save your materials." },
] as const;
