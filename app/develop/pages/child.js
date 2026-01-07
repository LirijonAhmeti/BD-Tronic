import prismicQueries from "../prismicQueries";
import helpers from "../helpers";
import store from "~/store/index";

export default async function (locale, parent, child) {
  const prismic = usePrismic();
  let result = null;
  let archive = null;
  let postType = await helpers.getPostType(parent, locale);
  let type = postType.length > 0 ? postType[0].type : "base";
  let defaultSlug = Array.isArray(postType) ? postType[0].slug : postType.slug;
  if (type == "base" || type == "posts" || type == "event") {
    result = (
      await prismic.client.get({
        filters: [prismic.filter.at("my." + type + ".uid", child)],
        lang: locale,
        fetchLinks: helpers.queryFetchLinks(),
      })
    ).results[0];
    if (type == "base") {
      if (
        parent !== defaultSlug &&
        (!result.data.parent || parent !== result.data.parent.uid)
      ) {
        error({ statusCode: 404, message: "Page not found" });
      }
      if (
        result.data.parent &&
        result.data.parent.uid &&
        result.data.parent.uid !== parent
      ) {
        error({ statusCode: 404, message: "Page not found" });
      }
    } else if (type == "posts" || type == "event") {
      if (parent !== defaultSlug) {
        error({ statusCode: 404, message: "Page not found" });
      }
    }

    // Slices related queries
    if (result && result.data && result.data.body) {
      result = await prismicQueries.querySlices(prismic, result, locale);
    }
  }

  let altLinks = [];
  for (let index = 0; index < result.alternate_languages?.length; index++) {
    const element = result.alternate_languages[index];
    const newLang = await prismicQueries.customAltLang(prismic, element);
    altLinks.push(newLang);
  }
  result.alternate_languages = altLinks;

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
    result: result,
    // Page content, set slices as variable
    slices: result.data.body ? result.data.body : [],
    archive: archive,
    archiveResults: archive ? archive.results : [],
    lang: result.lang,
    // Menu
    menuContent: menuContent.data,
    altLangs: result.alternate_languages,
    //   SEO
    metaLink: metaLink,
    title: meta.title,
    metaData: metaData,
    logo: globalSettings.logo,
    general: globalSettings.general,
  };
}
