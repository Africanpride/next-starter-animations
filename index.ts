export const links = [
  { name: "About", route: "/about" },
  { name: "Live", route: "/live" },
  { name: "Programme & Schedule", route: "/programme-schedule" },
  { name: "Gallery/Archives", route: "/gallery" },
  { name: "Partner", route: "/partner-us" },
];

export const sleep = () => {
  return new Promise((resolve) => {
    setTimeout(resolve, 5500);
  });
};
