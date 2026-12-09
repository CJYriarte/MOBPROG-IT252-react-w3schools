import { useEffect } from "react";

// Higher-order component: wraps a page so it sets the tab title and starts at the top.
// Used by every page, so the behavior lives in one place instead of six.
export default function withPageTitle(WrappedPage, title) {
  function WithPageTitle(props) {
    useEffect(() => {
      document.title = `Sage | ${title}`;
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }, []);

    return <WrappedPage {...props} />;
  }

  WithPageTitle.displayName = `withPageTitle(${WrappedPage.displayName || WrappedPage.name || "Page"})`;
  return WithPageTitle;
}
