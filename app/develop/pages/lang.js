import prismicQueries from "../prismicQueries";
import helpers from "../helpers";
import store from "~/store/index";

export default async function (locale) {
  const prismic = usePrismic();
  // Query to get the home page content
  let result = await prismic.client.getSingle("homepage", {
    lang: locale,
    fetchLinks: helpers.queryFetchLinks(),
  });

  // Slices related queries
  if (result && result.data && result.data.body) {
    result = await prismicQueries.querySlices(prismic, result, locale);
  }

  let menuContent;
  let globalSettings;
  try {
    menuContent = await prismicQueries.initMenu(prismic, locale);
    globalSettings = await prismicQueries.globalSettings(
      prismic,
      locale,
      result,
      store
    );
  } catch (error) {
    //fallback english menu and globalsettings
    try {
      menuContent = await prismicQueries.initMenu(prismic, "en-en");
      globalSettings = await prismicQueries.globalSettings(
        prismic,
        "en-en",
        result,
        store
      );
    } catch (errorFallback) {
      error(errorFallback);
    }
  }

  let metaLink = [];
  let metaData = [];
  let meta = {
    title: "",
    dec: "",
    shareDesc: "",
    shareImage: null,
    shareType: "summary",
  };
  metaLink = globalSettings.metaLink;
  metaData = globalSettings.metaData;
  meta = globalSettings.meta;

  return {
    // Page content, set slices as variable
    result,
    slices: result.data && result.data.body ? result.data.body : [],
    lang: locale,
    // Menu
    menuContent: menuContent.data,
    altLangs: result.alternate_languages,
    // SEO
    metaLink: metaLink,
    title: meta.title,
    metaData: metaData,
    logo: globalSettings.logo,
    general: globalSettings.general,
  };
}
