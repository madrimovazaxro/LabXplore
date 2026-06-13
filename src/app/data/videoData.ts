export interface VideoData {
  id: string;
  title: string;
  videoUrl: string;
  subject: string;
  explanation: {
    eng: string;
    uzb: string;
    rus: string;
  };
  quiz: Array<{
    question: {
      eng: string;
      uzb: string;
      rus: string;
    };
    options: Array<{
      eng: string;
      uzb: string;
      rus: string;
    }>;
    correctAnswer: number;
  }>;
}

export const videoDatabase: Record<string, VideoData> = {
  volcano_experiment: {
    id: "volcano_experiment",
    title: "Pendulum Motion",
    videoUrl: "https://youtu.be/PTN0HFD7Utw",
    subject: "physics",
    explanation: {
      eng: `A pendulum is a weight suspended from a fixed point that swings back and forth under the force of gravity. When released, it moves from one side to the other in a regular, repeating motion called oscillation.

The time for one complete swing is called the period, which depends on the length of the pendulum and the gravitational acceleration, but not on its mass.

During motion, potential energy (at the highest points) continuously changes into kinetic energy (at the lowest point) and back again.

Pendulums are used in clocks, scientific instruments, and experiments to study motion and time.`,
      uzb: `Mayatnik qattiq nuqtadan osilgan og'irlik bo'lib, u tortishish kuchi ta'sirida oldinga va orqaga tebranadi. Qo'yib yuborilganda, u bir tomondan ikkinchi tomonga teng va takrorlanuvchi harakatda harakat qiladi, bu harakatga tebranish deyiladi.

Bir to'liq tebranish uchun ketgan vaqt davr deb ataladi, bu mayatnik uzunligi va tortishish tezlanishiga bog'liq, ammo uning massasiga bog'liq emas.

Harakat davomida potensial energiya (eng yuqori nuqtalarda) doimiy ravishda kinetik energiyaga (eng past nuqtada) aylanadi va qaytadan potensial energiyaga o'zgaradi.

Mayatniklar soatlarda, ilmiy asboblarda va harakatni hamda vaqtni o'rganish uchun tajribalarda ishlatiladi.`,
      rus: `Маятник - это груз, подвешенный к неподвижной точке, который качается вперед и назад под действием силы тяжести. При освобождении он движется от одной стороны к другой регулярным повторяющимся движением, называемым колебанием.

Время одного полного качания называется периодом, который зависит от длины маятника и ускорения свободного падения, но не зависит от его массы.

Во время движения потенциальная энергия (в самых высоких точках) непрерывно превращается в кинетическую энергию (в самой низкой точке) и обратно.

Маятники используются в часах, научных приборах и экспериментах для изучения движения и времени.`,
    },
    quiz: [
      {
        question: {
          eng: "What is the regular back-and-forth movement of a pendulum called?",
          uzb: "Mayatnikning muntazam oldinga-orqaga harakati nima deb ataladi?",
          rus: "Как называется регулярное движение маятника вперед-назад?",
        },
        options: [
          { eng: "Revolution", uzb: "Aylanish", rus: "Вращение" },
          { eng: "Oscillation", uzb: "Tebranish", rus: "Колебание" },
          { eng: "Rotation", uzb: "Rotatsiya", rus: "Ротация" },
          { eng: "Vibration", uzb: "Vibratsiya", rus: "Вибрация" },
        ],
        correctAnswer: 1,
      },
      {
        question: {
          eng: "What determines the time for one complete swing of a pendulum?",
          uzb: "Mayatnikning bir to'liq tebranishi uchun vaqtni nima belgilaydi?",
          rus: "Что определяет время одного полного качания маятника?",
        },
        options: [
          { eng: "The mass of the bob", uzb: "Og'irlikning massasi", rus: "Масса груза" },
          { eng: "The length of the pendulum", uzb: "Mayatnik uzunligi", rus: "Длина маятника" },
          { eng: "The size of the swing", uzb: "Tebranish hajmi", rus: "Размер качания" },
          { eng: "The color of the string", uzb: "Ipning rangi", rus: "Цвет нити" },
        ],
        correctAnswer: 1,
      },
      {
        question: {
          eng: "What is the period of a pendulum?",
          uzb: "Mayatnikning davri nima?",
          rus: "Что такое период маятника?",
        },
        options: [
          { eng: "The distance it moves", uzb: "U harakat qiladigan masofa", rus: "Расстояние, которое он проходит" },
          { eng: "The time for one full swing", uzb: "Bir to'liq tebranish vaqti", rus: "Время одного полного качания" },
          { eng: "The force of gravity", uzb: "Tortishish kuchi", rus: "Сила тяжести" },
          { eng: "The energy at the lowest point", uzb: "Eng past nuqtadagi energiya", rus: "Энергия в самой низкой точке" },
        ],
        correctAnswer: 1,
      },
      {
        question: {
          eng: "At the highest point of the swing, the pendulum has mostly:",
          uzb: "Tebranishning eng yuqori nuqtasida mayatnik asosan qanday energiyaga ega?",
          rus: "В самой высокой точке качания маятник имеет в основном:",
        },
        options: [
          { eng: "Kinetic energy", uzb: "Kinetik energiya", rus: "Кинетическая энергия" },
          { eng: "Potential energy", uzb: "Potensial energiya", rus: "Потенциальная энергия" },
          { eng: "No energy", uzb: "Energiya yo'q", rus: "Нет энергии" },
          { eng: "Heat energy", uzb: "Issiqlik energiyasi", rus: "Тепловая энергия" },
        ],
        correctAnswer: 1,
      },
      {
        question: {
          eng: "Where is the pendulum's speed the greatest?",
          uzb: "Mayatnikning tezligi qayerda eng katta?",
          rus: "Где скорость маятника наибольшая?",
        },
        options: [
          { eng: "At the top", uzb: "Tepada", rus: "Наверху" },
          { eng: "At the middle (lowest point)", uzb: "O'rtada (eng past nuqtada)", rus: "В середине (самая низкая точка)" },
          { eng: "At both ends", uzb: "Ikkala uchida", rus: "На обоих концах" },
          { eng: "It's always constant", uzb: "U doimo o'zgarmas", rus: "Она всегда постоянна" },
        ],
        correctAnswer: 1,
      },
      {
        question: {
          eng: "Pendulums are commonly used in:",
          uzb: "Mayatniklar odatda qayerda ishlatiladi?",
          rus: "Маятники обычно используются в:",
        },
        options: [
          { eng: "Clocks", uzb: "Soatlarda", rus: "Часах" },
          { eng: "Cameras", uzb: "Kameralarda", rus: "Камерах" },
          { eng: "Airplanes", uzb: "Samolyotlarda", rus: "Самолетах" },
          { eng: "Batteries", uzb: "Batareyalarda", rus: "Батареях" },
        ],
        correctAnswer: 0,
      },
    ],
  },
};
