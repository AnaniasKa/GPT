const scene = document.getElementById("scene");
const timeEl = document.getElementById("time");
const labelEl = document.getElementById("label");

const themeMap = [
  {
    name: "theme-morning",
    label: "Manhã: sol nascendo",
    start: 6,
    end: 11,
  },
  {
    name: "theme-noon",
    label: "Meio-dia: solzão",
    start: 11,
    end: 15,
  },
  {
    name: "theme-afternoon",
    label: "Tarde: pôr do sol",
    start: 15,
    end: 18,
  },
  {
    name: "theme-night",
    label: "Noite: céu escuro",
    start: 18,
    end: 24,
  },
  {
    name: "theme-night",
    label: "Madrugada: céu escuro",
    start: 0,
    end: 6,
  },
];

const setTheme = (hour) => {
  const theme = themeMap.find((item) => hour >= item.start && hour < item.end);
  scene.classList.remove(
    "theme-morning",
    "theme-noon",
    "theme-afternoon",
    "theme-night"
  );
  if (theme) {
    scene.classList.add(theme.name);
    labelEl.textContent = theme.label;
  }
};

const pad = (value) => value.toString().padStart(2, "0");

const updateClock = () => {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();

  timeEl.textContent = `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  setTheme(hours);
};

updateClock();
setInterval(updateClock, 1000);
