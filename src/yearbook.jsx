import { useEffect, useRef } from "react";
import { yearRecords } from "./year-records";
import { mountYearbook } from "./year-view";
import css from "./yearbook.css?inline";

// Isolate the annual view's typography and controls from the global site styles.
export default function Yearbook({locale, skin}) {
  const host = useRef(null);
  const view = useRef(null);
  useEffect(() => {
    const root = host.current.shadowRoot || host.current.attachShadow({mode: "open"});
    root.innerHTML = `<style>${css}</style>
      <div id="book">
        <div id="top"></div><section id="watch"></section>
        <div id="index"></div><div id="workspace"></div>
        <footer id="foot"></footer><dialog id="note"></dialog>
      </div>`;
    const controller = new AbortController();
    view.current = mountYearbook(root, controller.signal);
    return () => {
      controller.abort();
      root.replaceChildren();
      view.current = null;
    };
  }, []);
  useEffect(() => {
    view.current.update(yearRecords(), locale, skin);
  }, [locale, skin]);
  return <div ref={host} />;
}
