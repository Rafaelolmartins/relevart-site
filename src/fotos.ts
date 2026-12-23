/** Local thumbnail map. Photos live in /images/<id>.jpg. Never hotlink sourceImageUrl. */

export interface FotoProduto {
  id: number;
  hasImage: boolean;
  src: string | null;
  wide: boolean;
}

export const FOTOS: Record<number, FotoProduto> = {
  1: { id: 1, hasImage: true, src: '/images/1.jpg', wide: false },
  2: { id: 2, hasImage: true, src: '/images/2.jpg', wide: false },
  3: { id: 3, hasImage: true, src: '/images/3.jpg', wide: false },
  4: { id: 4, hasImage: true, src: '/images/4.jpg', wide: false },
  5: { id: 5, hasImage: true, src: '/images/5.jpg', wide: false },
  6: { id: 6, hasImage: true, src: '/images/6.jpg', wide: false },
  7: { id: 7, hasImage: true, src: '/images/7.jpg', wide: false },
  8: { id: 8, hasImage: true, src: '/images/8.jpg', wide: false },
  9: { id: 9, hasImage: true, src: '/images/9.jpg', wide: false },
  10: { id: 10, hasImage: true, src: '/images/10.jpg', wide: false },
  11: { id: 11, hasImage: true, src: '/images/11.jpg', wide: false },
  12: { id: 12, hasImage: true, src: '/images/12.jpg', wide: false },
  13: { id: 13, hasImage: true, src: '/images/13.jpg', wide: false },
  14: { id: 14, hasImage: true, src: '/images/14.jpg', wide: false },
  15: { id: 15, hasImage: true, src: '/images/15.jpg', wide: false },
  16: { id: 16, hasImage: true, src: '/images/16.jpg', wide: false },
  17: { id: 17, hasImage: true, src: '/images/17.jpg', wide: false },
  18: { id: 18, hasImage: true, src: '/images/18.jpg', wide: false },
  19: { id: 19, hasImage: true, src: '/images/19.jpg', wide: false },
  20: { id: 20, hasImage: true, src: '/images/20.jpg', wide: false },
  21: { id: 21, hasImage: true, src: '/images/21.jpg', wide: false },
  22: { id: 22, hasImage: true, src: '/images/22.jpg', wide: false },
  23: { id: 23, hasImage: true, src: '/images/23.jpg', wide: false },
  24: { id: 24, hasImage: true, src: '/images/24.jpg', wide: false },
  25: { id: 25, hasImage: false, src: null, wide: false },
  26: { id: 26, hasImage: false, src: null, wide: false },
  27: { id: 27, hasImage: true, src: '/images/27.jpg', wide: false },
  28: { id: 28, hasImage: true, src: '/images/28.jpg', wide: false },
  29: { id: 29, hasImage: true, src: '/images/29.jpg', wide: false },
  30: { id: 30, hasImage: true, src: '/images/30.jpg', wide: false },
  31: { id: 31, hasImage: true, src: '/images/31.jpg', wide: true },
  32: { id: 32, hasImage: true, src: '/images/32.jpg', wide: true },
  33: { id: 33, hasImage: true, src: '/images/33.jpg', wide: true },
  34: { id: 34, hasImage: true, src: '/images/34.jpg', wide: true },
  35: { id: 35, hasImage: true, src: '/images/35.jpg', wide: true },
  36: { id: 36, hasImage: true, src: '/images/36.jpg', wide: false },
  37: { id: 37, hasImage: false, src: null, wide: false },
  38: { id: 38, hasImage: true, src: '/images/38.jpg', wide: false },
  39: { id: 39, hasImage: true, src: '/images/39.jpg', wide: false },
  40: { id: 40, hasImage: true, src: '/images/40.jpg', wide: false },
  41: { id: 41, hasImage: true, src: '/images/41.jpg', wide: false },
  42: { id: 42, hasImage: true, src: '/images/42.jpg', wide: false },
  43: { id: 43, hasImage: true, src: '/images/43.jpg', wide: false },
  44: { id: 44, hasImage: false, src: null, wide: false },
  45: { id: 45, hasImage: true, src: '/images/45.jpg', wide: false },
  46: { id: 46, hasImage: false, src: null, wide: false },
  47: { id: 47, hasImage: true, src: '/images/47.jpg', wide: false },
  48: { id: 48, hasImage: true, src: '/images/48.jpg', wide: false },
  49: { id: 49, hasImage: true, src: '/images/49.jpg', wide: false },
  50: { id: 50, hasImage: true, src: '/images/50.jpg', wide: false },
};

