import type { Components } from "react-markdown";

/** Makes links written inside text (bio, descriptions) open in a new tab. */
export const NEW_TAB_LINKS: Components = {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  a: ({ node, ...props }) => (
    <a {...props} target="_blank" rel="noopener noreferrer" />
  ),
};
