import cssjanus from "cssjanus";
import {
  COMMENT,
  compile,
  DECLARATION,
  IMPORT,
  RULESET,
  serialize,
  strlen,
  KEYFRAMES,
  MEDIA,
  SUPPORTS,
  Element,
} from "stylis";

function stringifyPreserveComments(element: Element): string {
  switch (element.type) {
    case IMPORT:
    case DECLARATION:
    case COMMENT:
      return (element.return = element.return || element.value);
    case RULESET: {
      element.value = Array.isArray(element.props)
        ? element.props.join(",")
        : element.props;

      if (Array.isArray(element.children)) {
        element.children.forEach((x) => {
          if (x.type === COMMENT) x.children = x.value;
        });
      }
    }
  }

  const serializedChildren = serialize(
    Array.prototype.concat(element.children),
    stringifyPreserveComments
  );

  return strlen(serializedChildren)
    ? (element.return = element.value + "{" + serializedChildren + "}")
    : "";
}

function stylisRTLPlugin(element: Element): string | void {
  if (
    element.type === KEYFRAMES ||
    element.type === SUPPORTS ||
    (element.type === RULESET &&
      (!element.parent ||
        element.parent.type === MEDIA ||
        element.parent.type === RULESET))
  ) {
    const stringified = cssjanus.transform(stringifyPreserveComments(element));

    element.children = stringified ? compile(stringified)[0].children : [];

    element.return = "";
  }
}

// stable identifier that will not be dropped by minification unless the whole module
// is unused
Object.defineProperty(stylisRTLPlugin, "name", { value: "stylisRTLPlugin" });

export default stylisRTLPlugin;
