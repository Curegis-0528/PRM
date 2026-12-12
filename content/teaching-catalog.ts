import type { Teaching } from "./types";

export const TELEGRAM_CHANNEL_URL = "https://t.me/pillarsofrighteousness";

/** Titles, order and post IDs supplied by PRM. Unverified metadata stays absent. */
const suppliedTeachings: Record<string, readonly (readonly [string, number])[]> = {
  "discipleship-manual-series": [
    ["Introduction to Biblical Discipleship", 2574],
    ["Introduction to Biblical Discipleship 2", 2575],
    ["The Goals of Discipleship", 2660],
    ["The Goals of Discipleship 2", 2661],
    ["The Goals of Discipleship 3", 2727],
    ["The Goals of Discipleship 4", 2728],
    ["The Goals of Discipleship 5", 2800],
    ["The Goals of Discipleship 6", 2801],
    ["The Goals of Discipleship 7", 2843],
    ["The Goals of Discipleship 8", 2844],
    ["The Goals of Discipleship 9", 2897],
    ["Principles of Effective Discipleship", 2898],
    ["Principles of Effective Discipleship 2", 2943],
    ["Principles of Effective Discipleship 3", 2944],
    ["Principles of Effective Discipleship 4", 3001],
    ["Principles of Effective Discipleship 5", 3070],
    ["Principles of Effective Discipleship 6", 3071],
    ["Principles of Effective Discipleship 7", 3072],
  ],
  "purpose-series": [
    ["Introduction", 1440],
    ["The Stages of Destiny", 1441],
    ["The Stages of Destiny (II)", 1445],
    ["Becoming like Christ", 1446],
    ["Becoming like Christ pt 2.", 1447],
    ["The Attributes of the Nature of Christ", 1467],
    ["Understanding Your Assignment", 1468],
  ],
  "priesthood-series": [
    ["Introduction to Priesthood", 1481],
    ["The Purpose of Man", 1482],
    ["The Vision of Priesthood", 1486],
    ["The Elements of Priesthood 1", 1500],
    ["The Elements of Priesthood 2", 1501],
    ["Features of a Stronger Priesthood", 1505],
    ["Features of a Stronger Priesthood 2", 1510],
    ["The Place of Sacrifice", 1511],
    ["The Place of Sacrifice 2", 1514],
    ["Living Sacrifice", 1515],
    ["Pillars of Priesthood", 1516],
    ["Responsibilities of a Priest", 1517],
  ],
  "financial-freedom-series": [
    ["The Journey to Financial Freedom 1 - How to earn an income 1", 1337],
    ["The Journey to Financial Freedom 1 - How to earn an income 2", 1338],
    ["The Journey to Financial Freedom 2 - Principles of Financial Management and Growth 1", 1343],
    ["The Journey to Financial Freedom 2 - Principles of Financial Management and Growth 2", 1344],
    ["The Journey to Financial Freedom 2 - Principles of Financial Management and Growth 3", 1351],
  ],
  "basic-doctrine-series": [
    ["Mastering the doctrines of Christianity", 574],
    ["Understanding Redemption part 1", 575],
    ["Understanding Redemption part 2", 576],
    ["Understanding Substitution part 1", 607],
    ["Understanding Substitution part 2", 609],
    ["Understanding Substitution (interactive session)", 614],
    ["Understanding Substitution part 3", 621],
    ["Understanding Forgiveness part 1", 622],
    ["Understanding Forgiveness part 2", 633],
    ["Understanding the Blood", 634],
    ["Understanding Justification", 635],
    ["Understanding Atonement", 645],
  ],
};

export function teachingsForSeries(seriesId: string): Teaching[] {
  return (suppliedTeachings[seriesId] ?? []).map(([title, messageId], index) => ({
    id: `${seriesId}-${messageId}`,
    seriesId,
    title,
    sequence: index + 1,
    state: "published",
    telegramUrl: `${TELEGRAM_CHANNEL_URL}/${messageId}`,
  }));
}
