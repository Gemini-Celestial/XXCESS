/**
 * First semester lecture timetable, 2026/2027 session, Department of Civil and Environmental Engineering.
 * Copied from the department's spreadsheet. Hours are 24-hour (8 = 8am, 14 = 2pm); `end` is when the class finishes.
 * To update for a new semester: replace the rows below and the `timetableTitle`.
 */
export type TimetableEntry = { day: "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday"; start: number; end: number; code: string; venue: string };

export const timetableTitle = "First Semester, 2026/2027 Session";

export const timetable: TimetableEntry[] = [
  { day: "Monday", start: 8, end: 10, code: "GET 307", venue: "JB" },
  { day: "Monday", start: 9, end: 10, code: "CHM 101", venue: "DLI" },
  { day: "Monday", start: 10, end: 12, code: "CEE 303", venue: "Room 269" },
  { day: "Monday", start: 10, end: 12, code: "CEG 419", venue: "Room 270" },
  { day: "Monday", start: 10, end: 12, code: "GET 101", venue: "ELT" },
  { day: "Monday", start: 11, end: 12, code: "MTH 101", venue: "DLI" },
  { day: "Monday", start: 12, end: 14, code: "CEG 412", venue: "Room 269" },
  { day: "Monday", start: 12, end: 14, code: "GET 301", venue: "JB" },
  { day: "Monday", start: 12, end: 13, code: "PHY-CM 101", venue: "DLI" },
  { day: "Monday", start: 14, end: 16, code: "CEG 414", venue: "Room 269" },
  { day: "Monday", start: 14, end: 16, code: "GEG 412", venue: "ELT" },
  { day: "Monday", start: 14, end: 16, code: "GET 205", venue: "JB" },
  { day: "Monday", start: 16, end: 18, code: "CEE 301", venue: "Room 270" },
  { day: "Monday", start: 16, end: 18, code: "GEG 413", venue: "JB" },
  { day: "Tuesday", start: 8, end: 10, code: "CEG 531", venue: "Room 270" },
  { day: "Tuesday", start: 8, end: 10, code: "LAG-GET 103", venue: "JB" },
  { day: "Tuesday", start: 10, end: 11, code: "CEG 412", venue: "Room 269" },
  { day: "Tuesday", start: 10, end: 12, code: "CEG 533", venue: "Room 270" },
  { day: "Tuesday", start: 10, end: 12, code: "GET 201", venue: "JB" },
  { day: "Tuesday", start: 10, end: 16, code: "PHY-CM 107", venue: "LAB 107/8" },
  { day: "Tuesday", start: 11, end: 12, code: "CEG 414", venue: "Room 269" },
  { day: "Tuesday", start: 11, end: 12, code: "GEG 413", venue: "ELT" },
  { day: "Tuesday", start: 12, end: 14, code: "CEG 314", venue: "Room 269" },
  { day: "Tuesday", start: 12, end: 14, code: "CEG 514", venue: "Room 270" },
  { day: "Tuesday", start: 12, end: 14, code: "LAG-GET 351", venue: "JB" },
  { day: "Tuesday", start: 14, end: 15, code: "CEG 419", venue: "Room 269" },
  { day: "Tuesday", start: 14, end: 16, code: "GET 211", venue: "JB" },
  { day: "Tuesday", start: 14, end: 16, code: "MTH-CM 101", venue: "DLI" },
  { day: "Tuesday", start: 16, end: 18, code: "CEE 301", venue: "Room 269" },
  { day: "Tuesday", start: 16, end: 18, code: "CEG 516", venue: "Room 270" },
  { day: "Tuesday", start: 16, end: 17, code: "GEG 412", venue: "ELT" },
  { day: "Wednesday", start: 8, end: 10, code: "CEE 307", venue: "Room 269" },
  { day: "Wednesday", start: 8, end: 16, code: "CHM-CM 107", venue: "LAB 101/5" },
  { day: "Wednesday", start: 8, end: 10, code: "GEG 534", venue: "Room 270" },
  { day: "Wednesday", start: 8, end: 10, code: "GET 201", venue: "RB" },
  { day: "Wednesday", start: 10, end: 11, code: "GEG 411", venue: "Room 269" },
  { day: "Wednesday", start: 10, end: 12, code: "LAG-GET 207", venue: "JB" },
  { day: "Wednesday", start: 10, end: 11, code: "PHY-CM 103", venue: "DLI" },
  { day: "Wednesday", start: 12, end: 14, code: "CEG 438", venue: "Room 269" },
  { day: "Wednesday", start: 12, end: 14, code: "ECN 471", venue: "ELT" },
  { day: "Wednesday", start: 14, end: 16, code: "CEG 415", venue: "Room 269" },
  { day: "Wednesday", start: 14, end: 16, code: "GET 305", venue: "JB" },
  { day: "Thursday", start: 8, end: 10, code: "CEG 335", venue: "Room 269" },
  { day: "Thursday", start: 8, end: 9, code: "GET 301", venue: "JB" },
  { day: "Thursday", start: 8, end: 14, code: "PHY-CM 107", venue: "LAB 107/8" },
  { day: "Thursday", start: 10, end: 12, code: "CEE 305", venue: "Room 269" },
  { day: "Thursday", start: 10, end: 12, code: "CEG 530", venue: "Room 270" },
  { day: "Thursday", start: 11, end: 12, code: "GET 201", venue: "RB" },
  { day: "Thursday", start: 12, end: 14, code: "CEE 201", venue: "Room 269" },
  { day: "Thursday", start: 12, end: 14, code: "CEG 517", venue: "Room 270" },
  { day: "Thursday", start: 13, end: 15, code: "LAG-GET 207", venue: "JB" },
  { day: "Thursday", start: 14, end: 16, code: "CEE 101", venue: "Room 269" },
  { day: "Thursday", start: 14, end: 16, code: "CEG 513", venue: "Room 270" },
  { day: "Thursday", start: 15, end: 16, code: "GET 305", venue: "JB" },
  { day: "Thursday", start: 15, end: 16, code: "LAG-GET 305", venue: "ELT" },
  { day: "Thursday", start: 16, end: 17, code: "GET 209", venue: "JB" },
  { day: "Thursday", start: 17, end: 18, code: "GET 211", venue: "JB" },
  { day: "Friday", start: 8, end: 10, code: "CEG 410", venue: "Room 269" },
  { day: "Friday", start: 8, end: 10, code: "GET 209", venue: "JB" },
  { day: "Friday", start: 9, end: 10, code: "CHM-CM 101", venue: "DLI" },
  { day: "Friday", start: 10, end: 11, code: "LAG-GET 351", venue: "ELT" },
  { day: "Friday", start: 11, end: 12, code: "LAG-GET 207", venue: "JB" },
  { day: "Friday", start: 12, end: 13, code: "PHY-CM 103", venue: "DLI" },
];

/** Classes held online, outside the weekly grid. */
export const onlineClasses = [{ code: "GST 111", time: "3pm - 5pm" }];

export const levels = ["100", "200", "300", "400", "500"] as const;
export type Level = (typeof levels)[number];

/** The level of a course is the first digit of its number (CEG 412 is a 400 level course). */
export const levelOf = (code: string): Level => `${code.match(/(\d)\d\d$/)?.[1] ?? "1"}00` as Level;
