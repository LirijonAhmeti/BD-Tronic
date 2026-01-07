import helpers from "./helpers";
import defaultValues from "./defaultValues";
import linkResolver from "../prismic/linkResolver";

// Query for Latest Events slice (section)
async function queryLatestEvents(prismic, element, lang) {
  let tag = element.primary.filter_by_tag;
  let query = [prismic.filter.at("document.type", "event")];
  if (tag) {
    query.push(prismic.filter.at("document.tags", [tag]));
  }
  const current = new Date();
  const day =
    current.getDate() >= 10 ? current.getDate() : `0${current.getDate()}`;
  const month =
    current.getMonth() + 1 >= 10
      ? current.getMonth() + 1
      : `0${current.getMonth() + 1}`;
  query.push(
    prismic.filter.dateAfter(
      "my.event.date",
      `${current.getFullYear()}-${month}-${day}`
    )
  );
  let events = await prismic.client.get({
    filters: query,
    lang: lang,
    pageSize: element.primary.number_of_events
      ? element.primary.number_of_events
      : 3,
    page: 1,
    orderings: [{ field: "my.event.date" }],
  });
  return events;
}
// Query for Latest News slice (section)
async function queryLatestNews(prismic, element, lang) {
  let tag = element.primary.filter_by_tag;
  let query = [prismic.filter.at("document.type", "posts")];
  if (tag) {
    query.push(prismic.filter.at("document.tags", [tag]));
  }
  let latestNews = await prismic.client.get({
    filters: query,
    lang: lang,
    pageSize: 3,
    page: 1,
    orderings: [{ field: "my.posts.created_at", direction: "desc" }],
  });
  return latestNews;
}
// Query for Tabs slice (section)
async function queryTabs(prismic, element, lang) {
  let primaryTag = element.primary.main_tag,
    categories = element.items,
    tabs = {};
  for (let index = 0; index < categories.length; index++) {
    const category = categories[index];
    let categoryObj = category.related_tag;
    if (categoryObj && categoryObj !== "") {
      let tab = await prismic.client.get({
        filters: prismic.filter.at("document.tags", [primaryTag, categoryObj]),
        fetchLinks: helpers.queryFetchLinks(),
        lang: lang,
        pageSize: 50,
        page: 1,
      });
      tabs[categoryObj] = tab;
    }
  }
  return tabs;
}
// Query for List products slice (section)
async function queryListProducts(prismic, element, lang) {
  let primaryTag = element.primary.main_tag,
    categories = element.items,
    products = {};
  for (let index = 0; index < categories.length; index++) {
    const category = categories[index];
    let categoryObj = category.product_tag;
    if (categoryObj && categoryObj !== "") {
      let tagProducts = await prismic.client.get({
        filters: [prismic.filter.at("document.tags", [categoryObj])],
        fetchLinks: helpers.queryFetchLinks(),
        lang: lang,
        pageSize: 50,
        page: 1,
      });
      products[categoryObj] = tagProducts;
    }
  }
  return products;
}
// Query for archive pages
async function queryNewsEvents(prismic, element, lang) {
  const type = element.primary.type === "News" ? "posts" : "event";
  const order =
    element.primary.type === "News"
      ? [{ field: "my.posts.created_at", direction: "desc" }]
      : [{ field: "my.event.date" }];
  let predicates = [prismic.filter.at("document.type", type)];

  if (type == "event") {
    const current = new Date();
    const day =
      current.getDate() >= 10 ? current.getDate() : `0${current.getDate()}`;
    const month =
      current.getMonth() + 1 >= 10
        ? current.getMonth() + 1
        : `0${current.getMonth() + 1}`;
    predicates.push(
      prismic.filter.dateAfter(
        "my.event.date",
        `${current.getFullYear()}-${month}-${day}`
      )
    );
  }
  try {
    let archive = await prismic.client.get({
      filters: predicates,
      lang: lang,
      pageSize: 6,
      page: 1,
      orderings: order,
    });
    return archive;
  } catch (error) {
    return null;
  }
}
// Additional queries for slices (sections)

export default {
  // Initial menu data
  initMenu: async function (prismic, lang) {
    const menu = await prismic.client.getSingle("menu", {
      fetchLinks: helpers.queryFetchLinks("menu"),
      lang: lang,
    });
    return menu;
  },
  detectHrefLang(lang) {
    let newLang = lang;
    if (lang == "de-de") newLang = "de";
    if (lang == "en-en") newLang = "en";
    return newLang;
  },
  // Initial global settings
  async globalSettings(prismic, lang, resultDataBase, store) {
    const altLangs = resultDataBase?.alternate_languages;
    let resultData = resultDataBase?.data;

    const globalSlices = await prismic.client.getSingle("global_sices", {
      fetchLinks: helpers.queryFetchLinks(),
      lang,
    });

    const global = await prismic.client.getSingle("global_settings", {
      fetchLinks: [
        "contact_person.name",
        "contact_person.avatar",
        "contact_person.e-mail",
        "contact_person.phone_number",
        "contact_person.linkedin",
        "contact_person.description",
        "form.hubspot_form_id",
        "form.hubspot_portal_id",
        "form.uid",
      ],
      lang,
    });

    let globalData = {};
    globalData = global?.data;
    globalData.slices = globalSlices;

    let metaLink = [],
      metaData = [],
      meta = {
        title: "",
        dec: "",
        shareDesc: "",
        shareImage: null,
        shareType: "summary",
      };
    // Setup global site settings
    if (globalData.favicon && globalData.favicon.length != 0) {
      metaLink[0] = {
        rel: "icon",
        type: "image/x-icon",
        href: globalData.favicon.Favicon.url,
      };
    }

    let defaultaHreflang = false;

    for (let index = 0; index < altLangs?.length; index++) {
      const element = altLangs[index];
      if (defaultValues.defaultHrefLang == element.lang) {
        metaLink.push({
          rel: "alternate",
          hreflang: "x-default",
          href: defaultValues.baseURL + linkResolver(element),
        });

        defaultaHreflang = true;
      }
      if (lang != element.lang) {
        metaLink.push({
          rel: "alternate",
          hreflang: this.detectHrefLang(element.lang),
          href: defaultValues.baseURL + linkResolver(element),
        });
      }
    }
    metaLink.push({
      rel: "alternate",
      hreflang: this.detectHrefLang(lang),
      href: defaultValues.baseURL + linkResolver(resultDataBase),
    });
    if (!defaultaHreflang) {
      metaLink.push({
        rel: "alternate",
        hreflang: "x-default",
        href: defaultValues.baseURL + linkResolver(resultDataBase),
      });
    }
    if (
      resultData?.canonical_type &&
      resultData?.canonical_type != "No Canonical"
    ) {
      let link = defaultValues.baseURL + linkResolver(resultDataBase);
      if (
        resultData?.canonical_type == "External" &&
        resultData?.canonical_link &&
        (resultData?.canonical_link.url || resultData?.canonical_link.id)
      ) {
        link =
          resultData.canonical_link.link_type == "Web"
            ? linkResolver(resultData.canonical_link)
            : defaultValues.baseURL + linkResolver(resultData.canonical_link);
      }
      metaLink.push({
        rel: "canonical",
        href: link,
      });
    }

    if (resultData == null || prismic.asText(resultData?.meta_title) == "") {
      let suffix =
        globalData && globalData.title_suffix
          ? prismic.asText(globalData.title_suffix)
          : "bdtronic";
      let title = prismic.asText(globalData.fallback_title) + " | " + suffix;
      if (resultData?.title && prismic.asText(resultData?.title) != "") {
        title = prismic.asText(resultData?.title) + " | " + suffix;
      }
      meta.title = title;
    } else {
      let suffix =
        globalData && globalData.title_suffix
          ? prismic.asText(globalData.title_suffix)
          : "bdtronic";

      let title = prismic.asText(resultData.meta_title) + " | " + suffix;
      meta.title = title;
    }

    if (
      resultData == null ||
      resultData.meta_description == null ||
      resultData.meta_description.length == 0
    ) {
      let desc = prismic.asText(globalData.fallback_description);
      if (
        resultData?.intro_copy &&
        prismic.asText(resultData?.intro_copy) != ""
      ) {
        desc = prismic.asText(resultData?.intro_copy);
      }
      meta.description = desc;
    } else {
      meta.description =
        typeof resultData.meta_description == "string"
          ? resultData.meta_description
          : prismic.asText(resultData.meta_description);
    }

    metaData[0] = {
      hid: "description",
      name: "description",
      content: meta.description,
    };

    // Share page settings
    if (
      resultData == null ||
      !resultData.share_description ||
      resultData.share_description.length == 0
    ) {
      let desc = prismic.asText(globalData.share_description);
      if (
        resultData?.intro_copy &&
        prismic.asText(resultData?.intro_copy) != ""
      ) {
        desc = prismic.asText(resultData?.intro_copy);
      }
      meta.shareDesc = desc;
    } else {
      meta.shareDesc = prismic.asText(resultData.share_description);
    }

    if (
      resultData == null ||
      !resultData.share_image ||
      Object.keys(resultData.share_image).length == 0
    ) {
      let img = globalData.sharing_image.url;
      if (resultData?.hero_image && resultData?.hero_image.url) {
        img = resultData.hero_image.url;
      }
      meta.shareImage = img;
    } else {
      meta.shareImage = resultData.share_image.url;
    }

    if (
      resultData == null ||
      !resultData.twitter_card_type ||
      resultData.twitter_card_type == null ||
      resultData.twitter_card_type == ""
    ) {
      meta.shareType = globalData.twitter_card_type
        ? "summary_large_image"
        : "summary";
    } else {
      meta.shareType = resultData.twitter_card_type
        ? "summary_large_image"
        : "summary";
    }

    metaData[1] = {
      name: "og:card",
      content: meta.shareType,
    };
    metaData[2] = {
      property: "og:url",
      content: `/${lang}/`,
    };

    metaData[3] = {
      property: "og:title",
      content: meta.title,
    };

    metaData[4] = {
      property: "og:description",
      content: meta.shareDesc,
    };

    if (meta.shareImage) {
      metaData[5] = {
        property: "og:image",
        content: meta.shareImage,
      };
    }
    if (resultData?.no_index) {
      metaData[6] = { name: "robots", content: "noindex" };
      metaData[7] = { name: "googlebot", content: "noindex" };
    }
    if (store) {
      store.commit("SET_GLOBAL_SETTINGS", globalData);
    }
    //  Unset meta data
    if (globalData.favicon) delete globalData.favicon;
    if (globalData.meta_title) delete globalData.meta_title;
    if (globalData.meta_description) delete globalData.meta_description;
    if (globalData.share_description) delete globalData.share_description;
    if (globalData.sharing_image) delete globalData.sharing_image;
    if (globalData.twitter_card_type) delete globalData.twitter_card_type;
    if (globalData.fallback_description) delete globalData.fallback_description;
    if (globalData.fallback_title) delete globalData.fallback_title;
    if (globalData.site_name) delete globalData.site_name;
    if (globalData.title_suffix) delete globalData.title_suffix;

    return {
      logo: globalData.logo ? globalData.logo : null,
      metaLink,
      metaData,
      meta,
      general: globalData,
    };
  },
  // Changing languages for string translations on loading pages
  initLanguage: function (appData, defaultLang = defaultValues.language) {
    let { app, params, $prismic } = appData;
    let languages = $prismic.data.languages;
    let currentTransLang = params.lang ? params.lang : defaultLang;
    let langParams = params["lang"];
    let correctLevel = false;
    if (langParams) {
      for (const [key, value] of Object.entries(languages)) {
        if (langParams == value.id) {
          correctLevel = true;
        }
      }
    }
    if (languages && languages.length > 0) {
      let languageExists = false;
      languages.filter(function (lng) {
        if (lng.id && lng.id == currentTransLang) {
          languageExists = true;
        }
      });
      currentTransLang = languageExists ? currentTransLang : defaultLang;
    }
    app.i18n.setLocale(currentTransLang);
    return { lang: currentTransLang, correctLevel };
  },
  querySlices: async function (prismic, result, lang) {
    if (result && result.data && result.data.body) {
      for (let index = 0; index < result.data.body.length; index++) {
        const element = result.data.body[index];
        if (element.slice_type === "event_list") {
          result.data.body[index].related_events = await queryLatestEvents(
            prismic,
            element,
            lang
          );
        }
        if (element.slice_type === "latest_news") {
          result.data.body[index].latest_news = await queryLatestNews(
            prismic,
            element,
            lang
          );
        }
        if (element.slice_type === "tabs_related_content") {
          if (
            element.primary &&
            element.primary.main_tag &&
            element.items &&
            element.items.length > 0
          ) {
            let tabs = await queryTabs(prismic, element, lang);
            result.data.body[index].tabs = tabs;
          }
        }
        if (element.slice_type === "news___events") {
          if (element.primary) {
            let blog = await queryNewsEvents(prismic, element, lang);
            result.data.body[index].archive = blog;
          }
        }
        if (element.slice_type === "list_products") {
          if (element.primary && element.items && element.items.length > 0) {
            let products = await queryListProducts(prismic, element, lang);
            result.data.body[index].products = products;
          }
        }
      }
    }
    return result;
  },
  customAltLang: async function (prismic, altLangDoc) {
    let query = [
      prismic.filter.at("document.type", altLangDoc.type),
      prismic.filter.at(`my.${altLangDoc.type}.uid`, altLangDoc.uid),
    ];
    let { results } = await prismic.client.get({
      filters: query,
      lang: altLangDoc.lang,
    });
    return results[0];
  },
};
