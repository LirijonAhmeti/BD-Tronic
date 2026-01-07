/**
 * To learn more about Link Resolving check out the Prismic documentation
 * https://prismic.io/docs/vuejs/beyond-the-api/link-resolving
 */
import helpers from "../develop/helpers";
import defaultValues from "../develop/defaultValues";

export default function(doc) {
  if (doc?.isBroken) {
    return "/404/";
  }

  if (doc?.link_type == "Web") {
    return doc.url;
  }

  if (doc?.type === "homepage") {
    if (defaultValues.language == doc.lang) {
      return "/";
    }
    return `/${doc.lang}/`;
  }

  const postTypes = helpers.getPostType(null, doc?.lang);
  for (let index = 0; index < postTypes.length; index++) {
    const item = postTypes[index];
    if (doc?.type == item.type) {
      let slug = item.slug;
      // Post type with parent
      if (doc.data && doc.data.parent && doc.data.parent.uid) {
        return `/${doc.lang}/${doc.data.parent.uid}/${doc.uid}/`;
      }

      if (slug == null) {
        return `/${doc.lang}/${doc.uid}/`;
      }
      // Default URL
      return `/${doc.lang}/${slug}/${doc.uid}/`;
    }
  }
  return "/404/";
}
