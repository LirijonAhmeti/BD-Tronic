import defaultValues from "./defaultValues";

export default {
  getPostType(slug = null, lang = defaultValues.language) {
    const postTypes = {
      "de-de": [
        { type: "base", slug: null, default: true },
        //   { type: "category", slug: null, default: true },
        { type: "posts", slug: "news", default: false },
        { type: "event", slug: "events", default: false }
      ],
      "en-eu": [
        { type: "base", slug: null, default: true },
        //   { type: "category", slug: null, default: true },
        { type: "posts", slug: "posts", default: false },
        { type: "event", slug: "events", default: false }
      ],
      "en-gb": [
        { type: "base", slug: null, default: true },
        //   { type: "category", slug: null, default: true },
        { type: "posts", slug: "posts", default: false },
        { type: "event", slug: "events", default: false }
      ],
      "en-en": [
        { type: "base", slug: null, default: true },
        //   { type: "category", slug: null, default: true },
        { type: "posts", slug: "posts", default: false },
        { type: "event", slug: "events", default: false }
      ],
      "en-it": [
        { type: "base", slug: null, default: true },
        //   { type: "category", slug: null, default: true },
        { type: "posts", slug: "posts", default: false },
        { type: "event", slug: "events", default: false }
      ],
      "en-us": [
        { type: "base", slug: null, default: true },
        //   { type: "category", slug: null, default: true },
        { type: "posts", slug: "posts", default: false },
        { type: "event", slug: "events", default: false }
      ],
      "it-it": [
        { type: "base", slug: null, default: true },
        //   { type: "category", slug: null, default: true },
        { type: "posts", slug: "news", default: false },
        { type: "event", slug: "events", default: false }
      ],
      "ko-kr": [
        { type: "base", slug: null, default: true },
        //   { type: "category", slug: null, default: true },
        { type: "posts", slug: "news", default: false },
        { type: "event", slug: "events", default: false }
      ],
      "es-mx": [
        { type: "base", slug: null, default: true },
        //   { type: "category", slug: null, default: true },
        { type: "posts", slug: "news", default: false },
        { type: "event", slug: "events", default: false }
      ],
      "zh-cn": [
        { type: "base", slug: null, default: true },
        //   { type: "category", slug: null, default: true },
        { type: "posts", slug: "news", default: false },
        { type: "event", slug: "events", default: false }
      ]
    };
    let returnType = postTypes[lang]
      ? postTypes[lang]
      : postTypes[defaultValues.language];
    if (slug) {
      let findeType = false;
      returnType = returnType.filter(function(data, index) {
        let slugs = Array.isArray(data.slug) ? data.slug : [data.slug];
        if (slugs.includes(slug)) {
          data.currentSlug = slug;
          findeType = true;
          return data;
        }
      });
      if (!findeType) return postTypes[lang][0];
    }
    return returnType;
  },
  queryFetchLinks(type = null) {
    let fetchLinks = [
      "contact_person.name",
      "contact_person.avatar",
      "contact_person.e-mail",
      "contact_person.phone_number",
      "contact_person.linkedin",
      "contact_person.description",
      "base.title",
      "base.hero_image",
      "base.uid",
      "homepage.title",
      "homepage.hero_image",
      "base.parent",
      "base.category_type",
      "category.title",
      "category.uid",
      "posts.uid",
      "posts.title",
      "posts.featured_image",
      "posts.hero_image",
      "event.uid",
      "event.title",
      "event.featured_image",
      "event.hero_image",
      "form.title",
      "form.hubspot_form_id",
      "form.hubspot_portal_id",
      "form.uid"
    ];
    if (type == "menu") {
      fetchLinks = [
        "homepage.title",
        "base.title",
        "base.uid",
        "base.parent",
        "base.category_type",
        "event.uid",
        "event.title",
        "posts.uid",
        "posts.title",
        "contact_person.name",
        "contact_person.avatar",
        "contact_person.e-mail",
        "contact_person.phone_number",
        "contact_person.linkedin",
        "contact_person.description"
      ];
    }
    if (type == "event" || type == "posts") {
      let fetchLinks = [
        "contact_person.name",
        "contact_person.avatar",
        "contact_person.e-mail",
        "contact_person.phone_number",
        "contact_person.linkedin",
        "contact_person.description",
        "base.title",
        "base.hero_image",
        "base.uid",
        "homepage.title",
        "homepage.hero_image",
        "base.parent",
        "base.category_type",
        "category.title",
        "category.uid",
        "posts.uid",
        "posts.title",
        "posts.featured_image",
        "event.uid",
        "event.title",
        "event.featured_image",
        "form.title",
        "form.hubspot_form_id",
        "form.hubspot_portal_id",
        "form.uid"
      ];
    }
    return fetchLinks;
  }
};
