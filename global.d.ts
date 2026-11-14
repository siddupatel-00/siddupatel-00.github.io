declare module "*.css"

declare global {
  interface Window {
    webAnalytics?: ((
      cmd: "goal" | "identify" | "pageview",
      a?: any,
      b?: any
    ) => void) & {
      attribution?: () => { ml_visitor_id?: string; ml_session_id?: string }
    }
  }
}
