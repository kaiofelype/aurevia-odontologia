import { siteConfig } from "@/config/site";

type Window = { days: readonly number[]; open: string; close: string };

const toMin = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

const fmt = (hhmm: string) => {
  const [h, m] = hhmm.split(":");
  // Meia-noite sempre com dois dígitos: "00h30"
  const hh = Number(h) === 0 ? "00" : String(Number(h));
  return m === "00" ? `${hh}h` : `${hh}h${m}`;
};

/** Dia da semana e minutos do dia no fuso do restaurante. */
function localNow(date: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { day, minutes: Number(get("hour")) * 60 + Number(get("minute")) };
}

export type OpenStatus = { open: boolean; label: string };

/** Ex.: "Aberto agora · até 23h30", "Abre hoje às 19h", "Abre amanhã às 19h". */
export function openStatus(date = new Date()): OpenStatus {
  const schedule = siteConfig.schedule as readonly Window[];
  const { day, minutes } = localNow(date, siteConfig.timeZone);

  for (const w of schedule) {
    const open = toMin(w.open);
    const close = toMin(w.close);
    const overnight = close <= open;
    // Janela que começou hoje
    if (w.days.includes(day) && minutes >= open && (overnight || minutes < close))
      return { open: true, label: `Aberto agora · até ${fmt(w.close)}` };
    // Janela que começou ontem e passa da meia-noite
    const yesterday = (day + 6) % 7;
    if (overnight && w.days.includes(yesterday) && minutes < close)
      return { open: true, label: `Aberto agora · até ${fmt(w.close)}` };
  }

  // Próxima abertura nos próximos 7 dias
  for (let offset = 0; offset < 7; offset++) {
    const d = (day + offset) % 7;
    const opens = schedule
      .filter((w) => w.days.includes(d))
      .map((w) => w.open)
      .filter((o) => offset > 0 || toMin(o) > minutes)
      .sort((a, b) => toMin(a) - toMin(b));
    if (opens.length) {
      const when = offset === 0 ? "hoje" : offset === 1 ? "amanhã" : WEEKDAYS[d];
      return { open: false, label: `Abre ${when} às ${fmt(opens[0])}` };
    }
  }
  return { open: false, label: "Fechado" };
}

const WEEKDAYS = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
