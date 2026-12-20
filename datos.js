const ANUNCIO_POR_DEFECTO = "https://ejemplo-anuncio-general.com";
const AVISO_INICIO = ""; // Opcional: pon un texto aquí para mostrarlo en index.html
const TELEGRAM_URL = "https://t.me/videosprohd";

const SECCIONES = {
  risa: {
    titulo: "Risa",
    descripcion: "Clips cortos y momentos graciosos",
    anuncioUrl: "https://anuncio-para-risa.com",
    telegramUrl: "https://t.me/tu_canal",
    videos: [
      {
        id: 1,
        titulo: "Compilado de caídas",
        fecha: "2026-12-19",
        miniatura: "", // opcional: URL JPG/PNG
        videyUrl: "https://videy.co/v?id=EJEMPLO1"
      },
      {
        id: 2,
        titulo: "Broma inesperada",
        fecha: "2026-12-15",
        miniatura: "",
        anuncioUrl: "https://anuncio-solo-este-video.com",
        videyUrl: "https://videy.co/v?id=EJEMPLO2"
      }
    ]
  },
  juegos: {
    titulo: "Videos Filtrados",
    descripcion: "Jugadas y clips de partidas",
    anuncioUrl: "https://anuncio-para-juegos.com",
    videos: [
      {
        id: 1,
        titulo: "Clutch final",
        fecha: "2026-12-18",
        miniatura: "",
        videyUrl: "https://videy.co/v?id=EJEMPLO3"
      }
    ]
  }
};