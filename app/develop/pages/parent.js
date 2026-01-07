import prismicQueries from "../prismicQueries";
import helpers from "../helpers";
import store from "~/store/index";
import linkResolver from "~/app/prismic/linkResolver";

export default async function (locale, parent) {
  const prismic = usePrismic();
  let result = null;
  let archive = null;
  let type = "base";
  let redirection = null;
  result = (
    await prismic.client.get({
      filters: [prismic.filter.at("my." + type + ".uid", parent)],
      lang: locale,
      fetchLinks: helpers.queryFetchLinks(),
    })
  ).results[0];

  // Slices related queries
  if (result && result.data) {
    if (result.data.redirect_to_homepage) {
      return redirect("/" + locale);
    }
    if (result.data.parent && result.data.parent.uid) {
      redirection = linkResolver(result);
      return error({ statusCode: 404, message: "Page not found" });
    }
    if (result.data.body) {
      result = await prismicQueries.querySlices(prismic, result, locale);
    }
    let altLinks = [];
    for (let index = 0; index < result.alternate_languages.length; index++) {
      const element = result.alternate_languages[index];
      const newLang = await prismicQueries.customAltLang(prismic, element);
      altLinks.push(newLang);
    }
    result.alternate_languages = altLinks;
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
    console.log(error);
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
    redirection,
    result: result,
    // Page content, set slices as variable
    slices: result.data.body ? result.data.body : [],
    archive: archive,
    archiveResults: archive ? archive.results : [],
    lang: result.lang,
    // Menu
    menuContent: menuContent && menuContent.data,
    altLangs: result.alternate_languages,
    //   SEO
    metaLink: metaLink,
    title: meta.title,
    metaData: metaData,
    logo: globalSettings.logo,
    general: globalSettings.general,
  };
}
