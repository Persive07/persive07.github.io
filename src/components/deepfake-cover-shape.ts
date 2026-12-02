// Shape of the Bachelor thesis cover, shared by the cover (a client
// component) and the project data (read on the server), so it lives in its
// own plain module.
//
// The drawing spans x 55–266 and y 20–175, so the view is cropped to
// 260 × 192 around it: no empty background on the sides. The project row
// uses the same shape for the cover's frame.
export const COVER_VIEWBOX = "30 0 260 192";
export const DEEPFAKE_COVER_ASPECT = 260 / 192;
