export const movies = [
  {
    title: "The Batman",
    id: "the-batman",
    time: "18:30",
    posterSrc: "/posters/the-batman.jpg",
    meta: "Action · 2022",
  },
  {
    title: "Interstellar",
    id: "interstellar",
    time: "21:30",
    posterSrc: "/posters/interstellar.jpg",
    meta: "Sci-Fi · 2014",
  },
  {
    title: "Paddington 2",
    id: "paddington-2",
    time: "12:15",
    posterSrc: "/posters/paddington-2.jpg",
    meta: "Comedy · 2017",
  },
  {
    title: "Ramayana: Part 1",
    id: "ramayana",
    time: "15:00",
    posterSrc: "/posters/ramayana-part-1.jpg",
    meta: "Adventure · 2026",
  },
];
const date = "12 Jan 2027";
// Nepal venues use Asia/Kathmandu (UTC+05:45, no DST).
const dateISO = "2027-01-12";
const timeZone = "Asia/Kathmandu";
export const shows = movies.map((m, i) => ({
  ...m,
  venue: "CineBook Kathmandu",
  hall: "Hall 2",
  date,
  dateISO,
  timeZone,
  startsAt: `${dateISO}T${m.time}:00+05:45`,
  price: 500 + i * 50,
  seed: i,
}));
export type Show = (typeof shows)[number];
