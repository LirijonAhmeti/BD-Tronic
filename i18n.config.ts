import en from "~/assets/locales/en.json";
import us from "~/assets/locales/us.json";
import de from "~/assets/locales/de.json";
import it from "~/assets/locales/it.json";
import mx from "~/assets/locales/mx.json";
import kr from "~/assets/locales/kr.json";
import gb from "~/assets/locales/gb.json";
import cn from "~/assets/locales/cn.json";

export default defineI18nConfig(() => ({
  legacy: false,
  messages: {
    "en-us": us,
    "en-en": en,
    "de-de": de,
    "it-it": it,
    "en-it": en,
    "ex-mx": mx,
    "ko-kr": kr,
    "zh-cn": cn,
    "en-gb": gb,
  },
}));
