import { T } from "./theme";
import { useLocale, useT } from "./i18n/locale";

const REPO = "https://github.com/jadexuan155229-dot/eight-thousand-miles-away-wiki";

const ZH = [
  ["權利歸屬","《八千里路》是一項共同寫作與研究計畫。本站自行撰作的小說、人物設定、研究札記、譯文、圖文及有獨到表達的資料選擇與編排，其著作權及相關權利由相應權利人保留。本站公開供人閱讀，不代表上述內容已進入公有領域或採用開放授權。"],
  ["閱讀與引用","本站供人閱讀、研究、評論和依法適當引用。引用時請註明作品、作者（依原文署名）及來源頁面，並建議附上章名、條目或訪問日期。","未經相應權利人許可，且不屬法律所允許的情形，不得將受保護內容轉載、鏡像複製、改編、大量提取、商用或用於人工智能模型的建立與調整（model training）。本聲明不限制合理使用等法定例外，亦不影響另有許可的使用。"],
  ["第三方資料","本站部分設定源於《剑网三》（JX Online 3）。遊戲角色、圖像、字體、史料圖版及其他第三方素材的權利歸各自權利人所有，適用各自的授權條款。本站僅對自身依法享有權利的部分主張權利，並不代表遊戲官方或第三方機構。歷史事實本身不屬本站專有。"],
  ["原作資料與程式","本站源碼公開可見不等於採用開源授權；GitHub 平台條款所允許的查看、分叉等操作及第三方授權不受本聲明影響。"],
  ["聯絡與許可","若有超出上述範圍的引用、轉載或合作需求，請先與相應權利人聯絡。可經本站 GitHub 項目提出聯絡請求；公開留言中請勿附上私人資料。"]
];
const EN = [
  ["Ownership","Eight Thousand Miles Away is a collaborative writing and research project. Copyright and related rights in the site's original fiction, character material, research notes, translations, images and text, and original selection and arrangement of material are reserved by the respective rights holders. Public access does not place these materials in the public domain or grant an open licence."],
  ["Reading and citation","Reading, research, criticism and quotation permitted by law are welcome. When citing the archive, please identify the work, the author or authors as credited, and the original page. Where useful, include the chapter or entry and the date of access.","Where not permitted by law or by the applicable rights holder, protected material may not be republished, mirrored, adapted, substantially extracted, commercially reused or used for AI model training. This notice does not restrict statutory exceptions, including applicable quotation and research exceptions, or uses otherwise authorised."],
  ["Third-party materials","Part of the fictional setting draws on JX Online 3. Rights in game characters and imagery, fonts, images of historical sources and other third-party materials remain with their respective rights holders and are governed by their applicable licences. We claim rights only in contributions in which we lawfully hold them. This is not an official site of the game or any third-party institution. No exclusive claim is made to historical facts as such."],
  ["Source code and data","Public visibility of the source repository does not grant an open-source licence. Viewing and forking as permitted by the GitHub Terms of Service, and existing third-party licences, are unaffected."],
  ["Contact and permissions","For uses beyond the scope described above, please contact the relevant rights holder. You may request contact through the project's GitHub repository; please do not post private information in public comments."]
];

export default function Copyright() {
  const en = useLocale() === "en";
  const t = useT();
  return (
    <article data-copyright lang={en ? "en" : "zh"} style={{ maxWidth: 720, margin: "0 auto", fontFamily: "HuiwenZhengKai", color: T.ink }}>
      <h1 style={{ fontFamily: "HuiwenMingChao", fontSize: 30, fontWeight: 400, margin: "4px 0 18px" }}>{t("版權與引用")}</h1>
      {(en ? EN : ZH).map(([title, ...paragraphs]) => (
        <section key={title}>
          <h2 style={{ fontFamily: "HuiwenMingChao", fontSize: 20, fontWeight: 400, color: T.ink, margin: "34px 0 12px", paddingBottom: 6, borderBottom: `1px solid ${T.line}` }}>{title}</h2>
          {paragraphs.map((p) => <p key={p} style={{ margin: "0 0 14px", fontSize: 15.5, lineHeight: 1.8, color: T.ink }}>{p}</p>)}
        </section>
      ))}
      <p style={{ display: "flex", flexWrap: "wrap", gap: "8px 20px", lineHeight: 1.8, fontSize: 14 }}>
        <a href={`${REPO}/issues`} style={{ color: T.accent, textUnderlineOffset: 3 }}>{en ? "Contact through GitHub" : "經 GitHub 聯絡"}</a>
        <a href={`${REPO}/blob/main/COPYRIGHT.md`} style={{ color: T.accent, textUnderlineOffset: 3 }}>{en ? "Repository copyright notice" : "GitHub 版權聲明"}</a>
      </p>
    </article>
  );
}

export function CopyrightFooter({ onOpen, current }) {
  const en = useLocale() === "en";
  const t = useT();
  return (
    <footer style={{ maxWidth: 1080, margin: "40px auto 0", padding: "0 24px", color: T.muted, fontFamily: "HuiwenZhengKai", fontSize: 12.5 }}>
      <div style={{ borderTop: `1px solid ${T.line}`, paddingTop: 16, display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "baseline", gap: "6px 16px", lineHeight: 1.6 }}>
        <span><span style={{ fontFamily: "system-ui" }}>&copy;</span>{" 2026 "}{en ? "Eight Thousand Miles Away" : "《八千里路》"}{" · "}{t("自有權利均予保留")}</span>
        <a href="#/copyright" aria-current={current ? "page" : undefined} onClick={(e) => {
          if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
          e.preventDefault();
          onOpen();
        }} style={{ color: T.muted, textDecoration: "underline", textUnderlineOffset: 3 }}>{t("版權與引用")}</a>
      </div>
    </footer>
  );
}
