# nui-todo progress (nui-todo-for-aibox-css-0.56.3.md)
Baseline v0.56.3 (main 1929d84). Harness: cmp.mjs (aibox-css dist vs aibox-ui-0.1.12.css, same markup, computed styles) on ng-zorro 22.1.2; N1-N6 also on 18/19/20/21 (same result).

- [x] N1 · Select disabled placeholder text/disable (--_ph) · matches aibox-ui; ring technique differs only (inset box-shadow vs border)
- [x] N2 · affix wrapper hover boosted selector, focused+hover keeps focus colour · error colour kept #F25C5A (master), aibox-ui uses Ant red there
- [x] N3 · .ant-btn > .anticon 16x16 / glyph 12 · widths differ ~1px until N42 (body font)
- [x] N4 · aibox-btn-nopad padding 4/0 (lg 8/0), radius 0, disabled no fill
- [~] N5 · arrow colours done (blue / hover #0644E0 / disabled #BBBEC4); FA glyph arrow deferred to the Font Awesome batch (N17)
- [x] N6 · shadow = raise-bg-none-sm on items/prev/next incl. disabled; token pagination.item-shadow removed
- [x] N7 · .ant-tag.aibox-tag-disabled for every tag (light+solid, disabled wins over solid)
- [x] N8 · generic solid grey removed (only status colours have solid)
- [ ] N9-N12 · deferred: need Font Awesome glyphs (batch N17)
- [x] N13 · compact confirm modal (title 18/26, gaps 0/16, icon margin 8) matches
- [x] N14 · date picker header 40 incl. line
- [ ] N15-N17 · deferred: Font Awesome batch
- [x] N18 · aibox-tag-signer (+ solid)
- [x] N19 · aibox-btn-white (+ subsidiary, danger)
- [x] N20 · aibox-modal-cta-vertical / -checkbox / -combine
- [x] N21 · tab hover removed
- [x] N22 · Select hover = border only, outer ring on focus/open
- [x] N23 · focus-visible rings: .ant-btn, pagination item/link (alert close, icon btn, form label action wait for their items)
- [x] N24 · body -webkit-font-smoothing + .ant-btn font-feature-settings (FA ::before smoothing waits for N17)
- [ ] N25 · SKIPPED: Figma 1:5516 knob shadow is 0 0 0 0 rgba(0,0,0,.04) (spread 0) = current token; aibox-ui's 1px spread differs from master
