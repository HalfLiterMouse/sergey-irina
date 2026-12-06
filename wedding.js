const registrationTime = "12:40";
const banquetTime = "17:00";

const wedding = {
  startsAt: `2027-02-05T${registrationTime}:00+03:00`,
  hero: {
    mobile: "./header-main-01.png",
    desktop: "./header-main-pc-01.png",
  },
  couplePhoto: "./sergey-irina.jpg",
  places: {
    registration: {
      name: "Дворец бракосочетания № 2",
      address: "Санкт-Петербург, Фурштатская улица, 52",
      time: registrationTime,
      photo: "./palace-2.png",
      mapUrl: "https://yandex.ru/maps/org/dvorets_brakosochetaniya_2/1063007010/",
    },
    banquet: {
      name: "Дом на воде",
      address: "Санкт-Петербург, улица Академика Павлова, 11А",
      time: banquetTime,
      photo: "./house-on-water.png",
      mapUrl: "https://yandex.ru/maps/-/CXDZ4OZc",
    },
  },
  schedule: [
    { time: "", title: "Сбор гостей", description: "Время для тёплых встреч и приветственного бокала." },
    { time: registrationTime, title: "Церемония", description: "Самый трогательный момент нашего праздника." },
    { time: banquetTime, title: "Банкет", description: "Праздничный ужин и весёлая программа." },
  ],
};
