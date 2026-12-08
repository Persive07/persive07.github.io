import type { Components } from "react-markdown";

/**
 * Links written inside text (bio, descriptions): open in a new tab, in teal,
 * filling with teal on hover.
 */
export const NEW_TAB_LINKS: Components = {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  a: ({ node, ...props }) => (
    <a
      {...props}
      target="_blank"
      rel="noopener noreferrer"
      className="link-fill font-medium text-primary"
    />
  ),
};
