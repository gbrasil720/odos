// Ported 1:1 from the "B · O que a planilha não responde" artboard.
import { Component } from 'react';
import './original.css';

export default class Original extends Component {
  state = {};


  componentDidMount() {
    var self = this;
    var DOCS = ['nota', 'boleto', 'cupom'];
    this._last = Date.now();
    this._lastDoc = Date.now();
    this._timer = setInterval(function () {
      var s = self.state || {};
      var now = Date.now();
      if (!s.manual && !self._hover && now - self._last > 7000) self._advance();
      if (!s.docManual && now - self._lastDoc > 5200) {
        self._lastDoc = now;
        self.setState({ doc: DOCS[(DOCS.indexOf(s.doc || DOCS[0]) + 1) % DOCS.length] });
      }
    }, 500);
  }
  componentWillUnmount() { clearInterval(this._timer); }
  _advance() {
    var ORDER = ["artha", "squadra", "merks", "odos", "pin", "promotor"];
    var s = this.state || {};
    if (s.manual) return;
    var cur = s.pick || ORDER[0];
    this._last = Date.now();
    this.setState({ pick: ORDER[(ORDER.indexOf(cur) + 1) % ORDER.length], prev: cur });
  }
  renderVals() {
    var self = this;
    var s = this.state || {};
    var pick = s.pick || 'artha';
    var prev = s.prev || '';
    var manual = !!s.manual;
    var SYS = {"artha": {"name": "Artha", "href": "https://www.artha.tec.br/", "dom": "artha.tec.br"}, "squadra": {"name": "Squadra", "href": "https://squadra.tec.br/", "dom": "squadra.tec.br"}, "merks": {"name": "Merks", "href": "https://site-merks.web.app/", "dom": "merks.tec.br"}, "odos": {"name": "Odos", "href": "https://site-odos.web.app/", "dom": "odos.tec.br"}, "pin": {"name": "PIN", "href": "https://pin.tec.br/", "dom": "pin.tec.br"}, "promotor": {"name": "promotor.tec", "href": "https://promotor.tec.br/", "dom": "promotor.tec.br"}};
    var out = {
      pickName: SYS[pick].name, pickHref: SYS[pick].href, pickDom: SYS[pick].dom,
      next: function () { self._advance(); },
      hoverIn: function () { self._hover = true; },
      hoverOut: function () { self._hover = false; self._last = Date.now(); }
    };
    Object.keys(SYS).forEach(function (id) {
      var on = id === pick;
      var was = id === prev && !on;
      out[id] = {
        on: on,
        on1: on ? '1' : '0',
        timing: on && !manual,
        still: on && manual,
        pressed: on ? 'true' : 'false',
        fg: on ? '#F3F2ED' : '#ABAAA3',
        qbg: on ? '#18181B' : 'rgba(0,0,0,0)',
        glow: on ? '1' : '0',
        op: on ? '1' : '0',
        vis: on ? 'visible' : 'hidden',
        tf: on ? 'none' : (was ? 'translateY(-14px) scale(.985)' : 'translateY(18px) scale(.985)'),
        fl: on ? 'blur(0px)' : 'blur(8px)',
        pe: on ? 'auto' : 'none',
        dl: on ? '.16s' : '0s',
        vdl: on ? '0s' : '.5s',
        pick: function () { if (id === pick) return; self._last = Date.now(); self.setState({ pick: id, prev: pick, manual: true }); }
      };
    });
    var doc = s.doc || 'nota';
    var dman = !!s.docManual;
    ['nota', 'boleto', 'cupom'].forEach(function (d) {
      var on = d === doc;
      out['d' + d.charAt(0).toUpperCase() + d.slice(1)] = {
        on: on,
        timing: on && !dman,
        pressed: on ? 'true' : 'false',
        bg: on ? '#202024' : 'rgba(0,0,0,0)',
        fg: on ? '#F3F2ED' : '#ABAAA3',
        pick: function () { self.setState({ doc: d, docManual: true }); }
      };
    });
    return out;
  }

  render() {
    const v = this.renderVals();
    return (
      <div style={{ background: "#0A0A0B", color: "#F3F2ED", fontFamily: "'Manrope', 'Helvetica Neue', Helvetica, Arial, system-ui, sans-serif", fontSize: "1rem", lineHeight: "1.5", WebkitFontSmoothing: "antialiased", overflowX: "clip" }}>
        {" "}
        <header style={{ position: "relative", zIndex: "5", borderBottom: "1px solid #232327" }}>
          {" "}
          <div style={{ maxWidth: "1200px", margin: "0 auto", paddingInline: "clamp(20px, 4vw, 40px)", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px 32px", paddingBlock: "12px" }}>
            {" "}
            <a href="#topo" style={{ display: "flex", alignItems: "center", minHeight: "44px", color: "#F3F2ED", textDecoration: "none", fontSize: "1.1875rem", fontWeight: "800", letterSpacing: "-0.03em" }}>
              LP Gestão
            </a>
            {" "}
            <nav aria-label="Seções" style={{ display: "flex", alignItems: "center", gap: "28px" }}>
              {" "}
              <a className="nav hide-s" href="#ia" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", color: "#ABAAA3", fontSize: ".9375rem", fontWeight: "500", textDecoration: "none" }}>
                IA
              </a>
              {" "}
              <a className="nav hide-s" href="#sistemas" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", color: "#ABAAA3", fontSize: ".9375rem", fontWeight: "500", textDecoration: "none" }}>
                Sistemas
              </a>
              {" "}
              <a className="nav hide-s" href="#sob-medida" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", color: "#ABAAA3", fontSize: ".9375rem", fontWeight: "500", textDecoration: "none" }}>
                Sob medida
              </a>
              {" "}
              <a className="nav hide-s" href="#duvidas" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", color: "#ABAAA3", fontSize: ".9375rem", fontWeight: "500", textDecoration: "none" }}>
                Dúvidas
              </a>
              {" "}
              <a className="bg" href="https://wa.me/5524992911174?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20LP%20Gest%C3%A3o." target="_blank" rel="noopener" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "10px", minHeight: "48px", padding: "0 20px", boxSizing: "border-box", fontSize: "1rem", fontWeight: "600", textDecoration: "none", borderRadius: "10px", whiteSpace: "nowrap", background: "#F5B93A", color: "#0A0A0B", minHeight: "44px", padding: "0 16px", fontSize: ".9375rem" }}>
                Fale conosco
              </a>
              {" "}
            </nav>
            {" "}
          </div>
          {" "}
        </header>
        {" "}
        <main id="topo">
          {" "}
          <section aria-label="Apresentação" style={{ position: "relative", overflow: "hidden", paddingBottom: "clamp(56px, 6vw, 88px)" }}>
            {" "}
            <div aria-hidden="true" style={{ position: "absolute", inset: "0", backgroundImage: "radial-gradient(circle, rgba(245,185,58,0.5) 1px, rgba(0,0,0,0) 1.6px)", backgroundSize: "26px 26px", WebkitMaskImage: "radial-gradient(ellipse 75% 85% at 50% 30%, #000 10%, rgba(0,0,0,0) 78%)", maskImage: "radial-gradient(ellipse 75% 85% at 50% 30%, #000 10%, rgba(0,0,0,0) 78%)" }} />
            {" "}
            <div className="tw" aria-hidden="true" style={{ position: "absolute", inset: "0", backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.45) 1.1px, rgba(0,0,0,0) 1.8px)", backgroundSize: "130px 104px", backgroundPosition: "40px 22px", WebkitMaskImage: "radial-gradient(ellipse 75% 85% at 50% 30%, #000 10%, rgba(0,0,0,0) 78%)", maskImage: "radial-gradient(ellipse 75% 85% at 50% 30%, #000 10%, rgba(0,0,0,0) 78%)" }} />
            {" "}
            <div aria-hidden="true" style={{ position: "absolute", left: "50%", top: "150px", width: "1400px", height: "640px", marginLeft: "-700px" }}>
              <div className="drift" style={{ position: "absolute", inset: "0", filter: "blur(30px)" }}>
                <div aria-hidden="true" style={{ position: "absolute", inset: "0", opacity: v.artha.glow, transition: "opacity 1.4s ease", background: "radial-gradient(closest-side, rgba(94,224,160,0.6), rgba(94,224,160,0.16) 50%, rgba(94,224,160,0) 100%)" }} />
                <div aria-hidden="true" style={{ position: "absolute", inset: "0", opacity: v.squadra.glow, transition: "opacity 1.4s ease", background: "radial-gradient(closest-side, rgba(255,143,177,0.6), rgba(255,143,177,0.16) 50%, rgba(255,143,177,0) 100%)" }} />
                <div aria-hidden="true" style={{ position: "absolute", inset: "0", opacity: v.merks.glow, transition: "opacity 1.4s ease", background: "radial-gradient(closest-side, rgba(245,185,58,0.6), rgba(245,185,58,0.16) 50%, rgba(245,185,58,0) 100%)" }} />
                <div aria-hidden="true" style={{ position: "absolute", inset: "0", opacity: v.odos.glow, transition: "opacity 1.4s ease", background: "radial-gradient(closest-side, rgba(255,154,77,0.6), rgba(255,154,77,0.16) 50%, rgba(255,154,77,0) 100%)" }} />
                <div aria-hidden="true" style={{ position: "absolute", inset: "0", opacity: v.pin.glow, transition: "opacity 1.4s ease", background: "radial-gradient(closest-side, rgba(111,184,255,0.6), rgba(111,184,255,0.16) 50%, rgba(111,184,255,0) 100%)" }} />
                <div aria-hidden="true" style={{ position: "absolute", inset: "0", opacity: v.promotor.glow, transition: "opacity 1.4s ease", background: "radial-gradient(closest-side, rgba(183,156,255,0.6), rgba(183,156,255,0.16) 50%, rgba(183,156,255,0) 100%)" }} />
              </div>
            </div>
            {" "}
            <div style={{ maxWidth: "1200px", margin: "0 auto", paddingInline: "clamp(20px, 4vw, 40px)", boxSizing: "border-box", position: "relative", zIndex: "1", paddingTop: "clamp(44px, 5.6vw, 80px)" }}>
              {" "}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(400px, 100%), 1fr))", gap: "24px clamp(32px, 5vw, 72px)", alignItems: "end" }}>
                {" "}
                <h1 className="in" style={{ "--i": "0", margin: "0", fontSize: "clamp(2.625rem, 5.5vw, 4.5rem)", fontWeight: "800", lineHeight: ".98", letterSpacing: "-0.04em", textWrap: "balance" }}>
                  Pare de tocar a empresa no escuro
                  <span className="blink" style={{ color: "#F5B93A" }}>
                    .
                  </span>
                </h1>
                {" "}
                <div style={{ display: "flex", flexDirection: "column", gap: "20px", paddingBottom: "6px" }}>
                  {" "}
                  <p className="in" style={{ "--i": "2", margin: "0", fontSize: "clamp(1.0625rem, 1.25vw, 1.1875rem)", lineHeight: "1.55", color: "#ABAAA3", maxWidth: "58ch", textWrap: "pretty", color: "#C4C3BC", maxWidth: "50ch" }}>
                    Sistemas de gestão para loja, transportadora, distribuidora e equipe de rua. O lucro do mês, a venda do dia, o custo de cada caminhão: o número na tela, na hora em que você pergunta. E sem digitação: você fotografa a nota e a IA lança.
                  </p>
                  {" "}
                  <div className="in" style={{ "--i": "4", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px" }}>
                    {" "}
                    <a className="bg" href="#sistemas" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "10px", minHeight: "48px", padding: "0 20px", boxSizing: "border-box", fontSize: "1rem", fontWeight: "600", textDecoration: "none", borderRadius: "10px", whiteSpace: "nowrap", background: "#F5B93A", color: "#0A0A0B", minHeight: "52px", padding: "0 22px" }}>
                      {"Ver o sistema funcionando "}
                      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 10h12M11 5l5 5-5 5" />
                      </svg>
                    </a>
                    {" "}
                    <a className="gh" href="https://wa.me/5524992911174?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20LP%20Gest%C3%A3o." target="_blank" rel="noopener" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "10px", minHeight: "48px", padding: "0 20px", boxSizing: "border-box", fontSize: "1rem", fontWeight: "600", textDecoration: "none", borderRadius: "10px", whiteSpace: "nowrap", background: "#18181B", color: "#F3F2ED", boxShadow: "inset 0 0 0 1px #303036", minHeight: "52px" }}>
                      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3.5 15.5l1-3.2A6.5 6.5 0 1 1 7.6 15l-4.1.5z" />
                      </svg>
                      {" Falar no WhatsApp"}
                    </a>
                    {" "}
                  </div>
                  {" "}
                  <p className="in" style={{ "--i": "5", margin: "0", fontSize: ".875rem", color: "#ABAAA3" }}>
                    Demonstração aberta: sem cadastro e sem vendedor te ligando.
                  </p>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              <div className="in" style={{ "--i": "6", position: "relative", marginTop: "clamp(40px, 4.8vw, 68px)" }}>
                {" "}
                <div className="hide-s" aria-hidden="true" style={{ position: "absolute", right: "-34px", top: "-60px", zIndex: "3", pointerEvents: "none" }}>
                  <div className="bob" style={{ animationDelay: "0s", display: "flex", alignItems: "center", gap: "12px", padding: "12px 16px 12px 12px", background: "rgba(26,26,30,.86)", WebkitBackdropFilter: "blur(14px)", backdropFilter: "blur(14px)", borderRadius: "14px", boxShadow: "inset 0 0 0 1px #303036, 0 24px 48px -16px rgba(0,0,0,.85)" }}>
                    <span aria-hidden="true" style={{ flex: "none", width: "38px", height: "38px", borderRadius: "11px", background: "rgba(111,184,255,0.13)", boxShadow: "inset 0 0 0 1px rgba(111,184,255,0.26)", display: "flex", alignItems: "center", justifyContent: "center", color: "#6FB8FF" }}>
                      <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" style={{ flex: "none", display: "block" }}>
                        <ellipse cx="12" cy="19.8" rx="7.5" ry="2.2" fill="currentColor" opacity=".4" />
                        <path d="M12 2a7.5 7.5 0 0 1 7.5 7.5c0 4.6-4.8 8.7-6.6 10a1.5 1.5 0 0 1-1.8 0c-1.8-1.3-6.6-5.4-6.6-10A7.5 7.5 0 0 1 12 2zM12 6.5a3 3 0 1 0 0 6a3 3 0 1 0 0-6z" fill="currentColor" fillRule="evenodd" />
                      </svg>
                    </span>
                    <span style={{ display: "flex", flexDirection: "column", gap: "1px" }}>
                      <span style={{ fontSize: ".875rem", fontWeight: "700", color: "#F3F2ED", whiteSpace: "nowrap" }}>
                        XYZ9K87 saiu da cerca virtual
                      </span>
                      <span style={{ fontSize: ".8125rem", color: "#ABAAA3", whiteSpace: "nowrap" }}>
                        PIN, agora
                      </span>
                    </span>
                  </div>
                </div>
                <div className="hide-s" aria-hidden="true" style={{ position: "absolute", left: "-40px", bottom: "-46px", zIndex: "3", pointerEvents: "none" }}>
                  <div className="bob" style={{ animationDelay: "-2s", display: "flex", alignItems: "center", gap: "12px", padding: "12px 16px 12px 12px", background: "rgba(26,26,30,.86)", WebkitBackdropFilter: "blur(14px)", backdropFilter: "blur(14px)", borderRadius: "14px", boxShadow: "inset 0 0 0 1px #303036, 0 24px 48px -16px rgba(0,0,0,.85)" }}>
                    <span aria-hidden="true" style={{ flex: "none", width: "38px", height: "38px", borderRadius: "11px", background: "rgba(255,143,177,0.13)", boxShadow: "inset 0 0 0 1px rgba(255,143,177,0.26)", display: "flex", alignItems: "center", justifyContent: "center", color: "#FF8FB1" }}>
                      <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" style={{ flex: "none", display: "block" }}>
                        <path d="M4 21v-1.5A6.5 6.5 0 0 1 10.5 13h3a6.5 6.5 0 0 1 6.5 6.5V21a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z" fill="currentColor" opacity=".4" />
                        <circle cx="12" cy="7" r="4.6" fill="currentColor" />
                        <rect x="10" y="16" width="4" height="3.6" rx="1.2" fill="currentColor" />
                      </svg>
                    </span>
                    <span style={{ display: "flex", flexDirection: "column", gap: "1px" }}>
                      <span style={{ fontSize: ".875rem", fontWeight: "700", color: "#F3F2ED", whiteSpace: "nowrap" }}>
                        João P. bateu ponto
                      </span>
                      <span style={{ fontSize: ".8125rem", color: "#ABAAA3", whiteSpace: "nowrap" }}>
                        Squadra, 08:41, rosto conferido
                      </span>
                    </span>
                  </div>
                </div>
                <div className="hide-s" aria-hidden="true" style={{ position: "absolute", right: "-26px", bottom: "-44px", zIndex: "3", pointerEvents: "none" }}>
                  <div className="bob" style={{ animationDelay: "-4s", display: "flex", alignItems: "center", gap: "12px", padding: "12px 16px 12px 12px", background: "rgba(26,26,30,.86)", WebkitBackdropFilter: "blur(14px)", backdropFilter: "blur(14px)", borderRadius: "14px", boxShadow: "inset 0 0 0 1px #303036, 0 24px 48px -16px rgba(0,0,0,.85)" }}>
                    <span aria-hidden="true" style={{ flex: "none", width: "38px", height: "38px", borderRadius: "11px", background: "rgba(245,185,58,0.13)", boxShadow: "inset 0 0 0 1px rgba(245,185,58,0.26)", display: "flex", alignItems: "center", justifyContent: "center", color: "#F5B93A" }}>
                      <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" style={{ flex: "none", display: "block" }}>
                        <rect x="4" y="10" width="16" height="12" rx="2.5" fill="currentColor" opacity=".4" />
                        <path d="M4.7 3h14.6a1.5 1.5 0 0 1 1.45 1.1l1.05 3.9a3 3 0 0 1-2.9 3.8H5.1a3 3 0 0 1-2.9-3.8l1.05-3.9A1.5 1.5 0 0 1 4.7 3z" fill="currentColor" />
                        <rect x="10" y="15.5" width="4" height="6.5" rx="1.2" fill="currentColor" />
                      </svg>
                    </span>
                    <span style={{ display: "flex", flexDirection: "column", gap: "1px" }}>
                      <span style={{ fontSize: ".875rem", fontWeight: "700", color: "#F3F2ED", whiteSpace: "nowrap" }}>
                        Nota de compra lida
                      </span>
                      <span style={{ fontSize: ".8125rem", color: "#ABAAA3", whiteSpace: "nowrap" }}>
                        Merks, 38 itens no estoque
                      </span>
                    </span>
                  </div>
                </div>
                {" "}
                <div className="cons" onMouseEnter={v.hoverIn} onMouseLeave={v.hoverOut} style={{ position: "relative", zIndex: "2", borderRadius: "18px", overflow: "hidden", boxShadow: "0 0 0 1px #303036, 0 60px 120px -50px rgba(0,0,0,.95)", display: "flex", flexWrap: "wrap", gap: "1px", background: "#232327" }}>
                  {" "}
                  <div role="group" aria-label="Escolha uma pergunta" style={{ flex: "1 1 300px", background: "#111113", display: "flex", flexDirection: "column" }}>
                    <button type="button" className="q" aria-pressed={v.artha.pressed} onClick={v.artha.pick} style={{ position: "relative", display: "flex", alignItems: "center", gap: "14px", width: "100%", minHeight: "78px", padding: "12px clamp(16px, 2vw, 22px)", boxSizing: "border-box", background: v.artha.qbg, color: v.artha.fg, border: "0", borderBottom: "1px solid #232327", textAlign: "left", font: "inherit", cursor: "pointer" }}>
                      {" "}
                      <span aria-hidden="true" style={{ flex: "none", width: "36px", height: "36px", borderRadius: "11px", background: "rgba(94,224,160,0.13)", boxShadow: "inset 0 0 0 1px rgba(94,224,160,0.26)", display: "flex", alignItems: "center", justifyContent: "center", color: "#5EE0A0" }}>
                        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" style={{ flex: "none", display: "block" }}>
                          <rect x="3" y="3" width="18" height="18" rx="3.5" fill="currentColor" opacity=".4" />
                          <path d="M6.8 15.6l3.4-3.6 3 2.4 4-5.2" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M14.4 8.4h3.4v3.4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                      {" "}
                      <span style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                        <span style={{ fontSize: "clamp(1rem, 1.35vw, 1.125rem)", fontWeight: "700", letterSpacing: "-0.02em", lineHeight: "1.2" }}>
                          Deu lucro este mês ou só girou dinheiro?
                        </span>
                        <span style={{ fontSize: ".8125rem", fontWeight: "500", color: "#8C8B85" }}>
                          Artha responde
                        </span>
                      </span>
                      {" "}
                      {v.artha.timing && (
                        <>
                          <span className="timer" aria-hidden="true" onAnimationEnd={v.next} style={{ position: "absolute", left: "0", right: "0", bottom: "-1px", height: "2px", background: "#5EE0A0" }} />
                        </>
                      )}
                      {" "}
                      {v.artha.still && (
                        <>
                          <span aria-hidden="true" style={{ position: "absolute", left: "0", right: "0", bottom: "-1px", height: "2px", background: "#5EE0A0" }} />
                        </>
                      )}
                      {" "}
                    </button>
                    <button type="button" className="q" aria-pressed={v.squadra.pressed} onClick={v.squadra.pick} style={{ position: "relative", display: "flex", alignItems: "center", gap: "14px", width: "100%", minHeight: "78px", padding: "12px clamp(16px, 2vw, 22px)", boxSizing: "border-box", background: v.squadra.qbg, color: v.squadra.fg, border: "0", borderBottom: "1px solid #232327", textAlign: "left", font: "inherit", cursor: "pointer" }}>
                      {" "}
                      <span aria-hidden="true" style={{ flex: "none", width: "36px", height: "36px", borderRadius: "11px", background: "rgba(255,143,177,0.13)", boxShadow: "inset 0 0 0 1px rgba(255,143,177,0.26)", display: "flex", alignItems: "center", justifyContent: "center", color: "#FF8FB1" }}>
                        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" style={{ flex: "none", display: "block" }}>
                          <path d="M4 21v-1.5A6.5 6.5 0 0 1 10.5 13h3a6.5 6.5 0 0 1 6.5 6.5V21a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z" fill="currentColor" opacity=".4" />
                          <circle cx="12" cy="7" r="4.6" fill="currentColor" />
                          <rect x="10" y="16" width="4" height="3.6" rx="1.2" fill="currentColor" />
                        </svg>
                      </span>
                      {" "}
                      <span style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                        <span style={{ fontSize: "clamp(1rem, 1.35vw, 1.125rem)", fontWeight: "700", letterSpacing: "-0.02em", lineHeight: "1.2" }}>
                          Quem ainda não assinou o contracheque?
                        </span>
                        <span style={{ fontSize: ".8125rem", fontWeight: "500", color: "#8C8B85" }}>
                          Squadra responde
                        </span>
                      </span>
                      {" "}
                      {v.squadra.timing && (
                        <>
                          <span className="timer" aria-hidden="true" onAnimationEnd={v.next} style={{ position: "absolute", left: "0", right: "0", bottom: "-1px", height: "2px", background: "#FF8FB1" }} />
                        </>
                      )}
                      {" "}
                      {v.squadra.still && (
                        <>
                          <span aria-hidden="true" style={{ position: "absolute", left: "0", right: "0", bottom: "-1px", height: "2px", background: "#FF8FB1" }} />
                        </>
                      )}
                      {" "}
                    </button>
                    <button type="button" className="q" aria-pressed={v.merks.pressed} onClick={v.merks.pick} style={{ position: "relative", display: "flex", alignItems: "center", gap: "14px", width: "100%", minHeight: "78px", padding: "12px clamp(16px, 2vw, 22px)", boxSizing: "border-box", background: v.merks.qbg, color: v.merks.fg, border: "0", borderBottom: "1px solid #232327", textAlign: "left", font: "inherit", cursor: "pointer" }}>
                      {" "}
                      <span aria-hidden="true" style={{ flex: "none", width: "36px", height: "36px", borderRadius: "11px", background: "rgba(245,185,58,0.13)", boxShadow: "inset 0 0 0 1px rgba(245,185,58,0.26)", display: "flex", alignItems: "center", justifyContent: "center", color: "#F5B93A" }}>
                        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" style={{ flex: "none", display: "block" }}>
                          <rect x="4" y="10" width="16" height="12" rx="2.5" fill="currentColor" opacity=".4" />
                          <path d="M4.7 3h14.6a1.5 1.5 0 0 1 1.45 1.1l1.05 3.9a3 3 0 0 1-2.9 3.8H5.1a3 3 0 0 1-2.9-3.8l1.05-3.9A1.5 1.5 0 0 1 4.7 3z" fill="currentColor" />
                          <rect x="10" y="15.5" width="4" height="6.5" rx="1.2" fill="currentColor" />
                        </svg>
                      </span>
                      {" "}
                      <span style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                        <span style={{ fontSize: "clamp(1rem, 1.35vw, 1.125rem)", fontWeight: "700", letterSpacing: "-0.02em", lineHeight: "1.2" }}>
                          Quanto a loja vendeu hoje, e com que margem?
                        </span>
                        <span style={{ fontSize: ".8125rem", fontWeight: "500", color: "#8C8B85" }}>
                          Merks responde
                        </span>
                      </span>
                      {" "}
                      {v.merks.timing && (
                        <>
                          <span className="timer" aria-hidden="true" onAnimationEnd={v.next} style={{ position: "absolute", left: "0", right: "0", bottom: "-1px", height: "2px", background: "#F5B93A" }} />
                        </>
                      )}
                      {" "}
                      {v.merks.still && (
                        <>
                          <span aria-hidden="true" style={{ position: "absolute", left: "0", right: "0", bottom: "-1px", height: "2px", background: "#F5B93A" }} />
                        </>
                      )}
                      {" "}
                    </button>
                    <button type="button" className="q" aria-pressed={v.odos.pressed} onClick={v.odos.pick} style={{ position: "relative", display: "flex", alignItems: "center", gap: "14px", width: "100%", minHeight: "78px", padding: "12px clamp(16px, 2vw, 22px)", boxSizing: "border-box", background: v.odos.qbg, color: v.odos.fg, border: "0", borderBottom: "1px solid #232327", textAlign: "left", font: "inherit", cursor: "pointer" }}>
                      {" "}
                      <span aria-hidden="true" style={{ flex: "none", width: "36px", height: "36px", borderRadius: "11px", background: "rgba(255,154,77,0.13)", boxShadow: "inset 0 0 0 1px rgba(255,154,77,0.26)", display: "flex", alignItems: "center", justifyContent: "center", color: "#FF9A4D" }}>
                        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" style={{ flex: "none", display: "block" }}>
                          <rect x="2" y="5" width="12.5" height="11.5" rx="2.5" fill="currentColor" opacity=".4" />
                          <path d="M14.5 8.5h3.4a2 2 0 0 1 1.7.95l2.1 3.4a2 2 0 0 1 .3 1.05v1.6a1 1 0 0 1-1 1h-6.5z" fill="currentColor" />
                          <circle cx="7" cy="17.4" r="2.7" fill="currentColor" />
                          <circle cx="17.2" cy="17.4" r="2.7" fill="currentColor" />
                        </svg>
                      </span>
                      {" "}
                      <span style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                        <span style={{ fontSize: "clamp(1rem, 1.35vw, 1.125rem)", fontWeight: "700", letterSpacing: "-0.02em", lineHeight: "1.2" }}>
                          Qual caminhão está dando prejuízo?
                        </span>
                        <span style={{ fontSize: ".8125rem", fontWeight: "500", color: "#8C8B85" }}>
                          Odos responde
                        </span>
                      </span>
                      {" "}
                      {v.odos.timing && (
                        <>
                          <span className="timer" aria-hidden="true" onAnimationEnd={v.next} style={{ position: "absolute", left: "0", right: "0", bottom: "-1px", height: "2px", background: "#FF9A4D" }} />
                        </>
                      )}
                      {" "}
                      {v.odos.still && (
                        <>
                          <span aria-hidden="true" style={{ position: "absolute", left: "0", right: "0", bottom: "-1px", height: "2px", background: "#FF9A4D" }} />
                        </>
                      )}
                      {" "}
                    </button>
                    <button type="button" className="q" aria-pressed={v.pin.pressed} onClick={v.pin.pick} style={{ position: "relative", display: "flex", alignItems: "center", gap: "14px", width: "100%", minHeight: "78px", padding: "12px clamp(16px, 2vw, 22px)", boxSizing: "border-box", background: v.pin.qbg, color: v.pin.fg, border: "0", borderBottom: "1px solid #232327", textAlign: "left", font: "inherit", cursor: "pointer" }}>
                      {" "}
                      <span aria-hidden="true" style={{ flex: "none", width: "36px", height: "36px", borderRadius: "11px", background: "rgba(111,184,255,0.13)", boxShadow: "inset 0 0 0 1px rgba(111,184,255,0.26)", display: "flex", alignItems: "center", justifyContent: "center", color: "#6FB8FF" }}>
                        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" style={{ flex: "none", display: "block" }}>
                          <ellipse cx="12" cy="19.8" rx="7.5" ry="2.2" fill="currentColor" opacity=".4" />
                          <path d="M12 2a7.5 7.5 0 0 1 7.5 7.5c0 4.6-4.8 8.7-6.6 10a1.5 1.5 0 0 1-1.8 0c-1.8-1.3-6.6-5.4-6.6-10A7.5 7.5 0 0 1 12 2zM12 6.5a3 3 0 1 0 0 6a3 3 0 1 0 0-6z" fill="currentColor" fillRule="evenodd" />
                        </svg>
                      </span>
                      {" "}
                      <span style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                        <span style={{ fontSize: "clamp(1rem, 1.35vw, 1.125rem)", fontWeight: "700", letterSpacing: "-0.02em", lineHeight: "1.2" }}>
                          Onde está cada veículo agora?
                        </span>
                        <span style={{ fontSize: ".8125rem", fontWeight: "500", color: "#8C8B85" }}>
                          PIN responde
                        </span>
                      </span>
                      {" "}
                      {v.pin.timing && (
                        <>
                          <span className="timer" aria-hidden="true" onAnimationEnd={v.next} style={{ position: "absolute", left: "0", right: "0", bottom: "-1px", height: "2px", background: "#6FB8FF" }} />
                        </>
                      )}
                      {" "}
                      {v.pin.still && (
                        <>
                          <span aria-hidden="true" style={{ position: "absolute", left: "0", right: "0", bottom: "-1px", height: "2px", background: "#6FB8FF" }} />
                        </>
                      )}
                      {" "}
                    </button>
                    <button type="button" className="q" aria-pressed={v.promotor.pressed} onClick={v.promotor.pick} style={{ position: "relative", display: "flex", alignItems: "center", gap: "14px", width: "100%", minHeight: "78px", padding: "12px clamp(16px, 2vw, 22px)", boxSizing: "border-box", background: v.promotor.qbg, color: v.promotor.fg, border: "0", borderBottom: "1px solid #232327", textAlign: "left", font: "inherit", cursor: "pointer" }}>
                      {" "}
                      <span aria-hidden="true" style={{ flex: "none", width: "36px", height: "36px", borderRadius: "11px", background: "rgba(183,156,255,0.13)", boxShadow: "inset 0 0 0 1px rgba(183,156,255,0.26)", display: "flex", alignItems: "center", justifyContent: "center", color: "#B79CFF" }}>
                        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" style={{ flex: "none", display: "block" }}>
                          <rect x="4" y="4" width="16" height="18" rx="3" fill="currentColor" opacity=".4" />
                          <rect x="8" y="2" width="8" height="4.6" rx="1.8" fill="currentColor" />
                          <path d="M8.4 13.6l2.6 2.6 4.8-5.2" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                      {" "}
                      <span style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                        <span style={{ fontSize: "clamp(1rem, 1.35vw, 1.125rem)", fontWeight: "700", letterSpacing: "-0.02em", lineHeight: "1.2" }}>
                          O promotor passou mesmo na loja?
                        </span>
                        <span style={{ fontSize: ".8125rem", fontWeight: "500", color: "#8C8B85" }}>
                          promotor.tec responde
                        </span>
                      </span>
                      {" "}
                      {v.promotor.timing && (
                        <>
                          <span className="timer" aria-hidden="true" onAnimationEnd={v.next} style={{ position: "absolute", left: "0", right: "0", bottom: "-1px", height: "2px", background: "#B79CFF" }} />
                        </>
                      )}
                      {" "}
                      {v.promotor.still && (
                        <>
                          <span aria-hidden="true" style={{ position: "absolute", left: "0", right: "0", bottom: "-1px", height: "2px", background: "#B79CFF" }} />
                        </>
                      )}
                      {" "}
                    </button>
                  </div>
                  {" "}
                  <div style={{ flex: "2.8 1 560px", minWidth: "0", background: "#111113", display: "flex", flexDirection: "column" }}>
                    {" "}
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", padding: "10px clamp(18px, 2.4vw, 28px)", borderBottom: "1px solid #232327", background: "#0A0A0B" }}>
                      {" "}
                      <span style={{ fontSize: ".875rem", color: "#8C8B85" }}>
                        {v.pickDom}
                      </span>
                      {" "}
                      <a className="gl" href={v.pickHref} target="_blank" rel="noopener" style={{ display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "44px", fontSize: ".9375rem", fontWeight: "700", color: "#F5B93A", textDecoration: "none" }}>
                        {"Abrir demonstração "}
                        <span className="go" style={{ display: "flex" }}>
                          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M7 5h8v8M15 5L5 15" />
                          </svg>
                        </span>
                      </a>
                      {" "}
                    </div>
                    {" "}
                    <div style={{ flex: "1", minHeight: "400px", display: "grid" }}>
                      {" "}
                      <div className="pn" data-k="artha" data-on={v.artha.on1} style={{ gridArea: "1 / 1", minWidth: "0", display: "flex", flexDirection: "column", opacity: v.artha.op, visibility: v.artha.vis, transform: v.artha.tf, filter: v.artha.fl, pointerEvents: v.artha.pe, transition: `opacity .45s ease ${v.artha.dl}, transform .65s cubic-bezier(.16,1,.3,1) ${v.artha.dl}, filter .5s ease ${v.artha.dl}, visibility 0s ${v.artha.vdl}` }}>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: "1px", background: "#232327", flex: "1" }}>
                          <div style={{ flex: "1.8 1 400px", minWidth: "0", background: "#111113", padding: "clamp(18px, 2.4vw, 28px)", display: "flex", flexDirection: "column", gap: "18px", boxSizing: "border-box" }}>
                            <div className="in" style={{ "--i": "1", display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px" }}>
                              <span style={{ fontSize: ".9375rem", fontWeight: "700", color: "#F3F2ED" }}>
                                DRE de março
                              </span>
                              <span style={{ fontSize: ".8125rem", color: "#8C8B85", whiteSpace: "nowrap" }}>
                                por competência
                              </span>
                            </div>
                            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px 0", paddingBottom: "4px" }}>
                              <div className="in" style={{ "--i": "2", flex: "1 1 84px", display: "flex", flexDirection: "column", gap: "4px", padding: "2px 18px 2px 0", marginRight: "18px", borderRight: "1px solid #232327" }}>
                                <span style={{ fontSize: ".8125rem", color: "#8C8B85" }}>
                                  Receita
                                </span>
                                <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: "1.375rem", fontWeight: "700", letterSpacing: "-0.03em", whiteSpace: "nowrap", color: "#F3F2ED" }}>
                                  R$ 96.300
                                </span>
                              </div>
                              <div className="in" style={{ "--i": "3", flex: "1 1 84px", display: "flex", flexDirection: "column", gap: "4px", padding: "2px 18px 2px 0", marginRight: "18px", borderRight: "1px solid #232327" }}>
                                <span style={{ fontSize: ".8125rem", color: "#8C8B85" }}>
                                  Despesas
                                </span>
                                <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: "1.375rem", fontWeight: "700", letterSpacing: "-0.03em", whiteSpace: "nowrap", color: "#F3F2ED" }}>
                                  R$ 77.880
                                </span>
                              </div>
                              <div className="in" style={{ "--i": "4", flex: "1 1 84px", display: "flex", flexDirection: "column", gap: "4px", padding: "2px 18px 2px 0", marginRight: "18px", borderRight: "1px solid transparent" }}>
                                <span style={{ fontSize: ".8125rem", color: "#8C8B85" }}>
                                  Lucro
                                </span>
                                <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: "1.375rem", fontWeight: "700", letterSpacing: "-0.03em", whiteSpace: "nowrap", color: "#5EE0A0" }}>
                                  R$ 18.420
                                </span>
                              </div>
                            </div>
                            <div style={{ display: "flex", alignItems: "flex-end", gap: "clamp(6px, 1.2vw, 14px)", height: "150px", paddingTop: "8px" }}>
                              <div style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", height: "100%", justifyContent: "flex-end" }}>
                                <div className="grow" style={{ width: "100%", height: "61%", background: "#303036", borderRadius: "4px 4px 0 0", "--i": "0", animationDelay: "200ms" }} />
                                <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".6875rem", color: "#8C8B85" }}>
                                  out
                                </span>
                              </div>
                              <div style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", height: "100%", justifyContent: "flex-end" }}>
                                <div className="grow" style={{ width: "100%", height: "53%", background: "#303036", borderRadius: "4px 4px 0 0", "--i": "1", animationDelay: "270ms" }} />
                                <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".6875rem", color: "#8C8B85" }}>
                                  nov
                                </span>
                              </div>
                              <div style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", height: "100%", justifyContent: "flex-end" }}>
                                <div className="grow" style={{ width: "100%", height: "77%", background: "#303036", borderRadius: "4px 4px 0 0", "--i": "2", animationDelay: "340ms" }} />
                                <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".6875rem", color: "#8C8B85" }}>
                                  dez
                                </span>
                              </div>
                              <div style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", height: "100%", justifyContent: "flex-end" }}>
                                <div className="grow" style={{ width: "100%", height: "68%", background: "#303036", borderRadius: "4px 4px 0 0", "--i": "3", animationDelay: "410ms" }} />
                                <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".6875rem", color: "#8C8B85" }}>
                                  jan
                                </span>
                              </div>
                              <div style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", height: "100%", justifyContent: "flex-end" }}>
                                <div className="grow" style={{ width: "100%", height: "86%", background: "#303036", borderRadius: "4px 4px 0 0", "--i": "4", animationDelay: "480ms" }} />
                                <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".6875rem", color: "#8C8B85" }}>
                                  fev
                                </span>
                              </div>
                              <div style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", height: "100%", justifyContent: "flex-end" }}>
                                <div className="grow" style={{ width: "100%", height: "100%", background: "#5EE0A0", borderRadius: "4px 4px 0 0", "--i": "5", animationDelay: "550ms" }} />
                                <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".6875rem", color: "#8C8B85" }}>
                                  mar
                                </span>
                              </div>
                            </div>
                          </div>
                          <div style={{ flex: "1 1 270px", minWidth: "0", background: "#111113", padding: "clamp(18px, 2.4vw, 28px)", display: "flex", flexDirection: "column", gap: "10px", boxSizing: "border-box" }}>
                            <div className="in" style={{ "--i": "5", display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px" }}>
                              <span style={{ fontSize: ".9375rem", fontWeight: "700", color: "#F3F2ED" }}>
                                Extrato importado
                              </span>
                              <span style={{ fontSize: ".8125rem", color: "#8C8B85", whiteSpace: "nowrap" }}>
                                212 conciliados
                              </span>
                            </div>
                            <div style={{ display: "flex", flexDirection: "column" }}>
                              <div className="in" style={{ "--i": "6", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "14px", padding: "11px 0", borderBottom: "1px solid #232327" }}>
                                <span style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                                  <span style={{ fontSize: ".9375rem", color: "#F3F2ED" }}>
                                    PIX recebido
                                  </span>
                                  <span style={{ fontSize: ".8125rem", color: "#8C8B85" }}>
                                    Vendas
                                  </span>
                                </span>
                                <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".875rem", color: "#6FD99A", textAlign: "right", whiteSpace: "nowrap" }}>
                                  + 2.350,00
                                </span>
                              </div>
                              <div className="in" style={{ "--i": "7", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "14px", padding: "11px 0", borderBottom: "1px solid #232327" }}>
                                <span style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                                  <span style={{ fontSize: ".9375rem", color: "#F3F2ED" }}>
                                    Conta de energia
                                  </span>
                                  <span style={{ fontSize: ".8125rem", color: "#8C8B85" }}>
                                    <span style={{ fontSize: ".75rem", color: "#F5B93A", background: "rgba(245,185,58,0.12)", padding: "2px 8px", borderRadius: "999px", whiteSpace: "nowrap" }}>
                                      sugerido pela IA
                                    </span>
                                  </span>
                                </span>
                                <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".875rem", color: "#ABAAA3", textAlign: "right", whiteSpace: "nowrap" }}>
                                  − 1.284,10
                                </span>
                              </div>
                              <div className="in" style={{ "--i": "8", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "14px", padding: "11px 0", borderBottom: "1px solid #232327" }}>
                                <span style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                                  <span style={{ fontSize: ".9375rem", color: "#F3F2ED" }}>
                                    Posto de combustível
                                  </span>
                                  <span style={{ fontSize: ".8125rem", color: "#8C8B85" }}>
                                    <span style={{ fontSize: ".75rem", color: "#F5B93A", background: "rgba(245,185,58,0.12)", padding: "2px 8px", borderRadius: "999px", whiteSpace: "nowrap" }}>
                                      sugerido pela IA
                                    </span>
                                  </span>
                                </span>
                                <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".875rem", color: "#ABAAA3", textAlign: "right", whiteSpace: "nowrap" }}>
                                  − 420,00
                                </span>
                              </div>
                              <div className="in" style={{ "--i": "9", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "14px", padding: "11px 0", borderBottom: "1px solid #232327" }}>
                                <span style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                                  <span style={{ fontSize: ".9375rem", color: "#F3F2ED" }}>
                                    Folha de pagamento
                                  </span>
                                  <span style={{ fontSize: ".8125rem", color: "#8C8B85" }}>
                                    Salários
                                  </span>
                                </span>
                                <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".875rem", color: "#ABAAA3", textAlign: "right", whiteSpace: "nowrap" }}>
                                  − 18.900,00
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      {" "}
                      <div className="pn" data-k="squadra" data-on={v.squadra.on1} style={{ gridArea: "1 / 1", minWidth: "0", display: "flex", flexDirection: "column", opacity: v.squadra.op, visibility: v.squadra.vis, transform: v.squadra.tf, filter: v.squadra.fl, pointerEvents: v.squadra.pe, transition: `opacity .45s ease ${v.squadra.dl}, transform .65s cubic-bezier(.16,1,.3,1) ${v.squadra.dl}, filter .5s ease ${v.squadra.dl}, visibility 0s ${v.squadra.vdl}` }}>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: "1px", background: "#232327", flex: "1" }}>
                          <div style={{ flex: "1.8 1 400px", minWidth: "0", background: "#111113", padding: "clamp(18px, 2.4vw, 28px)", display: "flex", flexDirection: "column", gap: "18px", boxSizing: "border-box" }}>
                            <div className="in" style={{ "--i": "1", display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px" }}>
                              <span style={{ fontSize: ".9375rem", fontWeight: "700", color: "#F3F2ED" }}>
                                Pendências do RH
                              </span>
                              <span style={{ fontSize: ".8125rem", color: "#8C8B85", whiteSpace: "nowrap" }}>
                                48 colaboradores
                              </span>
                            </div>
                            <div style={{ display: "flex", flexDirection: "column" }}>
                              <div className="in" style={{ "--i": "2", display: "flex", flexDirection: "column", gap: "8px", padding: "12px 0", borderBottom: "1px solid #232327" }}>
                                <div style={{ display: "flex", justifyContent: "space-between", gap: "12px", alignItems: "baseline" }}>
                                  <span style={{ fontSize: ".9375rem", color: "#F3F2ED" }}>
                                    Contracheque de março assinado
                                  </span>
                                  <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".875rem", color: "#ABAAA3", whiteSpace: "nowrap" }}>
                                    36 de 48
                                  </span>
                                </div>
                                <div style={{ height: "6px", background: "#202024", borderRadius: "3px", overflow: "hidden" }}>
                                  <div className="fill" style={{ width: "75%", height: "100%", background: "#FF8FB1", borderRadius: "3px" }} />
                                </div>
                                <span style={{ fontSize: ".8125rem", color: "#8C8B85" }}>
                                  12 colaboradores ainda não assinaram pelo celular
                                </span>
                              </div>
                              <div className="in" style={{ "--i": "3", display: "flex", flexDirection: "column", gap: "8px", padding: "12px 0", borderBottom: "1px solid #232327" }}>
                                <div style={{ display: "flex", justifyContent: "space-between", gap: "12px", alignItems: "baseline" }}>
                                  <span style={{ fontSize: ".9375rem", color: "#F3F2ED" }}>
                                    Admissão de Carla M.
                                  </span>
                                  <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".875rem", color: "#ABAAA3", whiteSpace: "nowrap" }}>
                                    4 de 5
                                  </span>
                                </div>
                                <div style={{ height: "6px", background: "#202024", borderRadius: "3px", overflow: "hidden" }}>
                                  <div className="fill" style={{ width: "80%", height: "100%", background: "#FF8FB1", borderRadius: "3px" }} />
                                </div>
                                <span style={{ fontSize: ".8125rem", color: "#8C8B85" }}>
                                  Falta o comprovante de residência
                                </span>
                              </div>
                              <div className="in" style={{ "--i": "4", display: "flex", flexDirection: "column", gap: "8px", padding: "12px 0", borderBottom: "1px solid #232327" }}>
                                <div style={{ display: "flex", justifyContent: "space-between", gap: "12px", alignItems: "baseline" }}>
                                  <span style={{ fontSize: ".9375rem", color: "#F3F2ED" }}>
                                    Ponto batido hoje
                                  </span>
                                  <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".875rem", color: "#ABAAA3", whiteSpace: "nowrap" }}>
                                    46 de 48
                                  </span>
                                </div>
                                <div style={{ height: "6px", background: "#202024", borderRadius: "3px", overflow: "hidden" }}>
                                  <div className="fill" style={{ width: "96%", height: "100%", background: "#FF8FB1", borderRadius: "3px" }} />
                                </div>
                              </div>
                            </div>
                          </div>
                          <div style={{ flex: "1 1 270px", minWidth: "0", background: "#111113", padding: "clamp(18px, 2.4vw, 28px)", display: "flex", flexDirection: "column", gap: "10px", boxSizing: "border-box" }}>
                            <div className="in" style={{ "--i": "5", display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px" }}>
                              <span style={{ fontSize: ".9375rem", fontWeight: "700", color: "#F3F2ED" }}>
                                Ponto de hoje
                              </span>
                              <span style={{ fontSize: ".8125rem", color: "#8C8B85", whiteSpace: "nowrap" }}>
                                reconhecimento facial
                              </span>
                            </div>
                            <div style={{ display: "flex", flexDirection: "column" }}>
                              <div className="in" style={{ "--i": "6", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "14px", padding: "11px 0", borderBottom: "1px solid #232327" }}>
                                <span style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                                  <span style={{ fontSize: ".9375rem", color: "#F3F2ED" }}>
                                    Rafael S.
                                  </span>
                                  <span style={{ fontSize: ".8125rem", color: "#8C8B85" }}>
                                    Entrada, rosto conferido
                                  </span>
                                </span>
                                <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".875rem", color: "#ABAAA3", textAlign: "right", whiteSpace: "nowrap" }}>
                                  07:58
                                </span>
                              </div>
                              <div className="in" style={{ "--i": "7", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "14px", padding: "11px 0", borderBottom: "1px solid #232327" }}>
                                <span style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                                  <span style={{ fontSize: ".9375rem", color: "#F3F2ED" }}>
                                    Bianca T.
                                  </span>
                                  <span style={{ fontSize: ".8125rem", color: "#8C8B85" }}>
                                    Entrada, rosto conferido
                                  </span>
                                </span>
                                <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".875rem", color: "#ABAAA3", textAlign: "right", whiteSpace: "nowrap" }}>
                                  08:02
                                </span>
                              </div>
                              <div className="in" style={{ "--i": "8", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "14px", padding: "11px 0", borderBottom: "1px solid #232327" }}>
                                <span style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                                  <span style={{ fontSize: ".9375rem", color: "#F3F2ED" }}>
                                    João P.
                                  </span>
                                  <span style={{ fontSize: ".8125rem", color: "#8C8B85" }}>
                                    Fora da jornada, RH avisado
                                  </span>
                                </span>
                                <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".875rem", color: "#F5B93A", textAlign: "right", whiteSpace: "nowrap" }}>
                                  08:41
                                </span>
                              </div>
                              <div className="in" style={{ "--i": "9", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "14px", padding: "11px 0", borderBottom: "1px solid #232327" }}>
                                <span style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                                  <span style={{ fontSize: ".9375rem", color: "#F3F2ED" }}>
                                    Marina L.
                                  </span>
                                  <span style={{ fontSize: ".8125rem", color: "#8C8B85" }}>
                                    Entrada, rosto conferido
                                  </span>
                                </span>
                                <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".875rem", color: "#ABAAA3", textAlign: "right", whiteSpace: "nowrap" }}>
                                  08:59
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      {" "}
                      <div className="pn" data-k="merks" data-on={v.merks.on1} style={{ gridArea: "1 / 1", minWidth: "0", display: "flex", flexDirection: "column", opacity: v.merks.op, visibility: v.merks.vis, transform: v.merks.tf, filter: v.merks.fl, pointerEvents: v.merks.pe, transition: `opacity .45s ease ${v.merks.dl}, transform .65s cubic-bezier(.16,1,.3,1) ${v.merks.dl}, filter .5s ease ${v.merks.dl}, visibility 0s ${v.merks.vdl}` }}>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: "1px", background: "#232327", flex: "1" }}>
                          <div style={{ flex: "1.8 1 400px", minWidth: "0", background: "#111113", padding: "clamp(18px, 2.4vw, 28px)", display: "flex", flexDirection: "column", gap: "18px", boxSizing: "border-box" }}>
                            <div className="in" style={{ "--i": "1", display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px" }}>
                              <span style={{ fontSize: ".9375rem", fontWeight: "700", color: "#F3F2ED" }}>
                                Vendas de hoje
                              </span>
                              <span style={{ fontSize: ".8125rem", color: "#8C8B85", whiteSpace: "nowrap" }}>
                                até as 15h
                              </span>
                            </div>
                            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px 0", paddingBottom: "4px" }}>
                              <div className="in" style={{ "--i": "2", flex: "1 1 84px", display: "flex", flexDirection: "column", gap: "4px", padding: "2px 18px 2px 0", marginRight: "18px", borderRight: "1px solid #232327" }}>
                                <span style={{ fontSize: ".8125rem", color: "#8C8B85" }}>
                                  Vendas
                                </span>
                                <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: "1.375rem", fontWeight: "700", letterSpacing: "-0.03em", whiteSpace: "nowrap", color: "#F3F2ED" }}>
                                  R$ 6.310
                                </span>
                              </div>
                              <div className="in" style={{ "--i": "3", flex: "1 1 84px", display: "flex", flexDirection: "column", gap: "4px", padding: "2px 18px 2px 0", marginRight: "18px", borderRight: "1px solid #232327" }}>
                                <span style={{ fontSize: ".8125rem", color: "#8C8B85" }}>
                                  Margem do dia
                                </span>
                                <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: "1.375rem", fontWeight: "700", letterSpacing: "-0.03em", whiteSpace: "nowrap", color: "#6FD99A" }}>
                                  31%
                                </span>
                              </div>
                              <div className="in" style={{ "--i": "4", flex: "1 1 84px", display: "flex", flexDirection: "column", gap: "4px", padding: "2px 18px 2px 0", marginRight: "18px", borderRight: "1px solid transparent" }}>
                                <span style={{ fontSize: ".8125rem", color: "#8C8B85" }}>
                                  Na loja
                                </span>
                                <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: "1.375rem", fontWeight: "700", letterSpacing: "-0.03em", whiteSpace: "nowrap", color: "#F3F2ED" }}>
                                  5 de 6
                                </span>
                              </div>
                            </div>
                            <div style={{ display: "flex", alignItems: "flex-end", gap: "clamp(6px, 1.2vw, 14px)", height: "150px", paddingTop: "8px" }}>
                              <div style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", height: "100%", justifyContent: "flex-end" }}>
                                <div className="grow" style={{ width: "100%", height: "24%", background: "#303036", borderRadius: "4px 4px 0 0", "--i": "0", animationDelay: "200ms" }} />
                                <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".6875rem", color: "#8C8B85" }}>
                                  8h
                                </span>
                              </div>
                              <div style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", height: "100%", justifyContent: "flex-end" }}>
                                <div className="grow" style={{ width: "100%", height: "42%", background: "#303036", borderRadius: "4px 4px 0 0", "--i": "1", animationDelay: "270ms" }} />
                                <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".6875rem", color: "#8C8B85" }}>
                                  9h
                                </span>
                              </div>
                              <div style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", height: "100%", justifyContent: "flex-end" }}>
                                <div className="grow" style={{ width: "100%", height: "56%", background: "#303036", borderRadius: "4px 4px 0 0", "--i": "2", animationDelay: "340ms" }} />
                                <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".6875rem", color: "#8C8B85" }}>
                                  10h
                                </span>
                              </div>
                              <div style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", height: "100%", justifyContent: "flex-end" }}>
                                <div className="grow" style={{ width: "100%", height: "76%", background: "#303036", borderRadius: "4px 4px 0 0", "--i": "3", animationDelay: "410ms" }} />
                                <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".6875rem", color: "#8C8B85" }}>
                                  11h
                                </span>
                              </div>
                              <div style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", height: "100%", justifyContent: "flex-end" }}>
                                <div className="grow" style={{ width: "100%", height: "100%", background: "#F5B93A", borderRadius: "4px 4px 0 0", "--i": "4", animationDelay: "480ms" }} />
                                <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".6875rem", color: "#8C8B85" }}>
                                  12h
                                </span>
                              </div>
                              <div style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", height: "100%", justifyContent: "flex-end" }}>
                                <div className="grow" style={{ width: "100%", height: "67%", background: "#303036", borderRadius: "4px 4px 0 0", "--i": "5", animationDelay: "550ms" }} />
                                <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".6875rem", color: "#8C8B85" }}>
                                  13h
                                </span>
                              </div>
                              <div style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", height: "100%", justifyContent: "flex-end" }}>
                                <div className="grow" style={{ width: "100%", height: "57%", background: "#303036", borderRadius: "4px 4px 0 0", "--i": "6", animationDelay: "620ms" }} />
                                <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".6875rem", color: "#8C8B85" }}>
                                  14h
                                </span>
                              </div>
                              <div style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", height: "100%", justifyContent: "flex-end" }}>
                                <div className="grow" style={{ width: "100%", height: "67%", background: "#303036", borderRadius: "4px 4px 0 0", "--i": "7", animationDelay: "690ms" }} />
                                <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".6875rem", color: "#8C8B85" }}>
                                  15h
                                </span>
                              </div>
                            </div>
                          </div>
                          <div style={{ flex: "1 1 270px", minWidth: "0", background: "#111113", padding: "clamp(18px, 2.4vw, 28px)", display: "flex", flexDirection: "column", gap: "10px", boxSizing: "border-box" }}>
                            <div className="in" style={{ "--i": "5", display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px" }}>
                              <span style={{ fontSize: ".9375rem", fontWeight: "700", color: "#F3F2ED" }}>
                                Entrou sem digitar
                              </span>
                            </div>
                            <div style={{ display: "flex", flexDirection: "column" }}>
                              <div className="in" style={{ "--i": "6", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "14px", padding: "11px 0", borderBottom: "1px solid #232327" }}>
                                <span style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                                  <span style={{ fontSize: ".9375rem", color: "#F3F2ED" }}>
                                    Nota de compra lida
                                  </span>
                                  <span style={{ fontSize: ".8125rem", color: "#8C8B85" }}>
                                    38 itens no estoque
                                  </span>
                                </span>
                                <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".875rem", color: "#ABAAA3", textAlign: "right", whiteSpace: "nowrap" }}>
                                  R$ 4.870,00
                                </span>
                              </div>
                              <div className="in" style={{ "--i": "7", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "14px", padding: "11px 0", borderBottom: "1px solid #232327" }}>
                                <span style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                                  <span style={{ fontSize: ".9375rem", color: "#F3F2ED" }}>
                                    Boleto fotografado
                                  </span>
                                  <span style={{ fontSize: ".8125rem", color: "#8C8B85" }}>
                                    Vence na sexta
                                  </span>
                                </span>
                                <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".875rem", color: "#ABAAA3", textAlign: "right", whiteSpace: "nowrap" }}>
                                  R$ 1.240,00
                                </span>
                              </div>
                              <div className="in" style={{ "--i": "8", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "14px", padding: "11px 0", borderBottom: "1px solid #232327" }}>
                                <span style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                                  <span style={{ fontSize: ".9375rem", color: "#F3F2ED" }}>
                                    Extrato conciliado
                                  </span>
                                  <span style={{ fontSize: ".8125rem", color: "#8C8B85" }}>
                                    Sem pendências
                                  </span>
                                </span>
                                <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".875rem", color: "#ABAAA3", textAlign: "right", whiteSpace: "nowrap" }}>
                                  hoje
                                </span>
                              </div>
                              <div className="in" style={{ "--i": "9", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "14px", padding: "11px 0", borderBottom: "1px solid #232327" }}>
                                <span style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                                  <span style={{ fontSize: ".9375rem", color: "#F3F2ED" }}>
                                    Câmeras da loja
                                  </span>
                                  <span style={{ fontSize: ".8125rem", color: "#8C8B85" }}>
                                    3 ao vivo no app
                                  </span>
                                </span>
                                <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".875rem", color: "#6FD99A", textAlign: "right", whiteSpace: "nowrap" }}>
                                  online
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      {" "}
                      <div className="pn" data-k="odos" data-on={v.odos.on1} style={{ gridArea: "1 / 1", minWidth: "0", display: "flex", flexDirection: "column", opacity: v.odos.op, visibility: v.odos.vis, transform: v.odos.tf, filter: v.odos.fl, pointerEvents: v.odos.pe, transition: `opacity .45s ease ${v.odos.dl}, transform .65s cubic-bezier(.16,1,.3,1) ${v.odos.dl}, filter .5s ease ${v.odos.dl}, visibility 0s ${v.odos.vdl}` }}>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: "1px", background: "#232327", flex: "1" }}>
                          <div style={{ flex: "1.8 1 400px", minWidth: "0", background: "#111113", padding: "clamp(18px, 2.4vw, 28px)", display: "flex", flexDirection: "column", gap: "18px", boxSizing: "border-box" }}>
                            <div className="in" style={{ "--i": "1", display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px" }}>
                              <span style={{ fontSize: ".9375rem", fontWeight: "700", color: "#F3F2ED" }}>
                                Resultado por veículo
                              </span>
                              <span style={{ fontSize: ".8125rem", color: "#8C8B85", whiteSpace: "nowrap" }}>
                                março
                              </span>
                            </div>
                            <div style={{ overflowX: "auto" }}>
                              <table style={{ width: "100%", minWidth: "380px", borderCollapse: "collapse" }}>
                                <thead>
                                  <tr>
                                    <th scope="col" style={{ padding: "0 0 10px", fontSize: ".8125rem", fontWeight: "500", color: "#8C8B85", textAlign: "left", borderBottom: "1px solid #303036" }}>
                                      Veículo
                                    </th>
                                    <th scope="col" style={{ padding: "0 0 10px", fontSize: ".8125rem", fontWeight: "500", color: "#8C8B85", textAlign: "right", borderBottom: "1px solid #303036" }}>
                                      Faturamento
                                    </th>
                                    <th scope="col" style={{ padding: "0 0 10px", fontSize: ".8125rem", fontWeight: "500", color: "#8C8B85", textAlign: "right", borderBottom: "1px solid #303036" }}>
                                      Custo
                                    </th>
                                    <th scope="col" style={{ padding: "0 0 10px", fontSize: ".8125rem", fontWeight: "500", color: "#8C8B85", textAlign: "right", borderBottom: "1px solid #303036" }}>
                                      Resultado
                                    </th>
                                    <th scope="col" style={{ padding: "0 0 10px", fontSize: ".8125rem", fontWeight: "500", color: "#8C8B85", textAlign: "right", borderBottom: "1px solid #303036" }}>
                                      R$/km
                                    </th>
                                  </tr>
                                </thead>
                                <tbody>
                                  <tr className="in" style={{ "--i": "2" }}>
                                    <td style={{ padding: "12px 0 12px 0", fontSize: ".875rem", fontWeight: "600", color: "#F3F2ED", textAlign: "left", borderBottom: "1px solid #232327", whiteSpace: "nowrap" }}>
                                      ABC1D23
                                    </td>
                                    <td style={{ padding: "12px 0 12px 10px", fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".875rem", fontWeight: "400", color: "#ABAAA3", textAlign: "right", borderBottom: "1px solid #232327", whiteSpace: "nowrap" }}>
                                      21.900
                                    </td>
                                    <td style={{ padding: "12px 0 12px 10px", fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".875rem", fontWeight: "400", color: "#ABAAA3", textAlign: "right", borderBottom: "1px solid #232327", whiteSpace: "nowrap" }}>
                                      17.520
                                    </td>
                                    <td style={{ padding: "12px 0 12px 10px", fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".875rem", fontWeight: "400", color: "#6FD99A", textAlign: "right", borderBottom: "1px solid #232327", whiteSpace: "nowrap" }}>
                                      + 4.380
                                    </td>
                                    <td style={{ padding: "12px 0 12px 10px", fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".875rem", fontWeight: "400", color: "#ABAAA3", textAlign: "right", borderBottom: "1px solid #232327", whiteSpace: "nowrap" }}>
                                      3,65
                                    </td>
                                  </tr>
                                  <tr className="in" style={{ "--i": "3" }}>
                                    <td style={{ padding: "12px 0 12px 0", fontSize: ".875rem", fontWeight: "600", color: "#F3F2ED", textAlign: "left", borderBottom: "1px solid #232327", whiteSpace: "nowrap" }}>
                                      DEF4G56
                                    </td>
                                    <td style={{ padding: "12px 0 12px 10px", fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".875rem", fontWeight: "400", color: "#ABAAA3", textAlign: "right", borderBottom: "1px solid #232327", whiteSpace: "nowrap" }}>
                                      18.400
                                    </td>
                                    <td style={{ padding: "12px 0 12px 10px", fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".875rem", fontWeight: "400", color: "#ABAAA3", textAlign: "right", borderBottom: "1px solid #232327", whiteSpace: "nowrap" }}>
                                      14.950
                                    </td>
                                    <td style={{ padding: "12px 0 12px 10px", fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".875rem", fontWeight: "400", color: "#6FD99A", textAlign: "right", borderBottom: "1px solid #232327", whiteSpace: "nowrap" }}>
                                      + 3.450
                                    </td>
                                    <td style={{ padding: "12px 0 12px 10px", fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".875rem", fontWeight: "400", color: "#ABAAA3", textAlign: "right", borderBottom: "1px solid #232327", whiteSpace: "nowrap" }}>
                                      3,40
                                    </td>
                                  </tr>
                                  <tr className="in" style={{ "--i": "4" }}>
                                    <td style={{ padding: "12px 0 12px 0", fontSize: ".875rem", fontWeight: "600", color: "#F3F2ED", textAlign: "left", borderBottom: "1px solid #232327", whiteSpace: "nowrap" }}>
                                      HIJ7K89
                                    </td>
                                    <td style={{ padding: "12px 0 12px 10px", fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".875rem", fontWeight: "400", color: "#ABAAA3", textAlign: "right", borderBottom: "1px solid #232327", whiteSpace: "nowrap" }}>
                                      16.750
                                    </td>
                                    <td style={{ padding: "12px 0 12px 10px", fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".875rem", fontWeight: "400", color: "#ABAAA3", textAlign: "right", borderBottom: "1px solid #232327", whiteSpace: "nowrap" }}>
                                      13.900
                                    </td>
                                    <td style={{ padding: "12px 0 12px 10px", fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".875rem", fontWeight: "400", color: "#6FD99A", textAlign: "right", borderBottom: "1px solid #232327", whiteSpace: "nowrap" }}>
                                      + 2.850
                                    </td>
                                    <td style={{ padding: "12px 0 12px 10px", fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".875rem", fontWeight: "400", color: "#ABAAA3", textAlign: "right", borderBottom: "1px solid #232327", whiteSpace: "nowrap" }}>
                                      3,52
                                    </td>
                                  </tr>
                                  <tr className="in" style={{ "--i": "5" }}>
                                    <td style={{ padding: "12px 0 12px 0", fontSize: ".875rem", fontWeight: "600", color: "#F3F2ED", textAlign: "left", borderBottom: "1px solid #232327", whiteSpace: "nowrap" }}>
                                      XYZ9K87
                                    </td>
                                    <td style={{ padding: "12px 0 12px 10px", fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".875rem", fontWeight: "400", color: "#ABAAA3", textAlign: "right", borderBottom: "1px solid #232327", whiteSpace: "nowrap" }}>
                                      12.300
                                    </td>
                                    <td style={{ padding: "12px 0 12px 10px", fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".875rem", fontWeight: "400", color: "#ABAAA3", textAlign: "right", borderBottom: "1px solid #232327", whiteSpace: "nowrap" }}>
                                      13.420
                                    </td>
                                    <td style={{ padding: "12px 0 12px 10px", fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".875rem", fontWeight: "400", color: "#FF8A7A", textAlign: "right", borderBottom: "1px solid #232327", whiteSpace: "nowrap" }}>
                                      − 1.120
                                    </td>
                                    <td style={{ padding: "12px 0 12px 10px", fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".875rem", fontWeight: "400", color: "#ABAAA3", textAlign: "right", borderBottom: "1px solid #232327", whiteSpace: "nowrap" }}>
                                      4,10
                                    </td>
                                  </tr>
                                </tbody>
                              </table>
                            </div>
                          </div>
                          <div style={{ flex: "1 1 270px", minWidth: "0", background: "#111113", padding: "clamp(18px, 2.4vw, 28px)", display: "flex", flexDirection: "column", gap: "10px", boxSizing: "border-box" }}>
                            <div className="in" style={{ "--i": "6", display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px" }}>
                              <span style={{ fontSize: ".9375rem", fontWeight: "700", color: "#F3F2ED" }}>
                                Vencimentos
                              </span>
                            </div>
                            <div style={{ display: "flex", flexDirection: "column" }}>
                              <div className="in" style={{ "--i": "7", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "14px", padding: "11px 0", borderBottom: "1px solid #232327" }}>
                                <span style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                                  <span style={{ fontSize: ".9375rem", color: "#F3F2ED" }}>
                                    Tacógrafo
                                  </span>
                                  <span style={{ fontSize: ".8125rem", color: "#8C8B85" }}>
                                    ABC1D23
                                  </span>
                                </span>
                                <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".875rem", color: "#FF9A4D", textAlign: "right", whiteSpace: "nowrap" }}>
                                  9 dias
                                </span>
                              </div>
                              <div className="in" style={{ "--i": "8", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "14px", padding: "11px 0", borderBottom: "1px solid #232327" }}>
                                <span style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                                  <span style={{ fontSize: ".9375rem", color: "#F3F2ED" }}>
                                    CNH do motorista
                                  </span>
                                  <span style={{ fontSize: ".8125rem", color: "#8C8B85" }}>
                                    DEF4G56
                                  </span>
                                </span>
                                <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".875rem", color: "#ABAAA3", textAlign: "right", whiteSpace: "nowrap" }}>
                                  21 dias
                                </span>
                              </div>
                              <div className="in" style={{ "--i": "9", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "14px", padding: "11px 0", borderBottom: "1px solid #232327" }}>
                                <span style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                                  <span style={{ fontSize: ".9375rem", color: "#F3F2ED" }}>
                                    Troca de óleo
                                  </span>
                                  <span style={{ fontSize: ".8125rem", color: "#8C8B85" }}>
                                    XYZ9K87
                                  </span>
                                </span>
                                <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".875rem", color: "#ABAAA3", textAlign: "right", whiteSpace: "nowrap" }}>
                                  600 km
                                </span>
                              </div>
                              <div className="in" style={{ "--i": "10", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "14px", padding: "11px 0", borderBottom: "1px solid #232327" }}>
                                <span style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                                  <span style={{ fontSize: ".9375rem", color: "#F3F2ED" }}>
                                    Licenciamento
                                  </span>
                                  <span style={{ fontSize: ".8125rem", color: "#8C8B85" }}>
                                    HIJ7K89
                                  </span>
                                </span>
                                <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".875rem", color: "#ABAAA3", textAlign: "right", whiteSpace: "nowrap" }}>
                                  34 dias
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      {" "}
                      <div className="pn" data-k="pin" data-on={v.pin.on1} style={{ gridArea: "1 / 1", minWidth: "0", display: "flex", flexDirection: "column", opacity: v.pin.op, visibility: v.pin.vis, transform: v.pin.tf, filter: v.pin.fl, pointerEvents: v.pin.pe, transition: `opacity .45s ease ${v.pin.dl}, transform .65s cubic-bezier(.16,1,.3,1) ${v.pin.dl}, filter .5s ease ${v.pin.dl}, visibility 0s ${v.pin.vdl}` }}>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: "1px", background: "#232327", flex: "1" }}>
                          <div style={{ flex: "1.8 1 400px", minWidth: "0", background: "#111113", padding: "clamp(18px, 2.4vw, 28px)", display: "flex", flexDirection: "column", gap: "18px", boxSizing: "border-box" }}>
                            <div className="in" style={{ "--i": "1", display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px" }}>
                              <span style={{ fontSize: ".9375rem", fontWeight: "700", color: "#F3F2ED" }}>
                                Agora
                              </span>
                              <span style={{ fontSize: ".8125rem", color: "#8C8B85", whiteSpace: "nowrap" }}>
                                14 veículos no mapa
                              </span>
                            </div>
                            <svg role="img" aria-label="Mapa de exemplo com veículos, uma rota e uma cerca virtual" viewBox="0 0 600 250" preserveAspectRatio="xMidYMid slice" style={{ width: "100%", height: "250px", display: "block", background: "#18181B", borderRadius: "10px" }}>
                              {" "}
                              <g stroke="#202024" strokeLinecap="round" fill="none">
                                <path d="M-10 70 L210 60 L370 96 L610 80" strokeWidth="16" />
                                <path d="M120 -10 L150 110 L128 260" strokeWidth="12" />
                                <path d="M-10 190 L150 172 L330 204 L610 176" strokeWidth="12" />
                                <path d="M420 -10 L392 98 L440 260" strokeWidth="10" />
                                <path d="M250 -10 L268 260" strokeWidth="6" />
                                <path d="M-10 128 L610 132" strokeWidth="5" />
                              </g>
                              {" "}
                              <circle cx="205" cy="126" r="78" fill="rgba(111,184,255,0.07)" stroke="#6FB8FF" strokeWidth="1.5" strokeDasharray="5 6" />
                              {" "}
                              <path d="M128 236 L146 172 L150 110 L210 60 L370 96 L394 98" fill="none" stroke="rgba(111,184,255,0.35)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                              {" "}
                              <path className="draw" d="M128 236 L146 172 L150 110 L210 60 L370 96 L394 98" fill="none" stroke="#6FB8FF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" pathLength="100" />
                              {" "}
                              <circle cx="170" cy="150" r="7" fill="#F3F2ED" stroke="#18181B" strokeWidth="3" />
                              <circle cx="232" cy="96" r="7" fill="#F3F2ED" stroke="#18181B" strokeWidth="3" />
                              <circle cx="500" cy="182" r="7" fill="#F3F2ED" stroke="#18181B" strokeWidth="3" />
                              {" "}
                              <circle className="ping" cx="318" cy="200" r="9" fill="none" stroke="#FF8A7A" strokeWidth="2" />
                              <circle cx="318" cy="200" r="8" fill="#FF8A7A" stroke="#18181B" strokeWidth="3" />
                              {" "}
                              <circle r="9" fill="#6FB8FF" stroke="#18181B" strokeWidth="3">
                                <animateMotion dur="7s" repeatCount="indefinite" path="M128 236 L146 172 L150 110 L210 60 L370 96 L394 98" keyPoints="0;1;1" keyTimes="0;0.8;1" calcMode="linear" />
                              </circle>
                              {" "}
                            </svg>
                          </div>
                          <div style={{ flex: "1 1 270px", minWidth: "0", background: "#111113", padding: "clamp(18px, 2.4vw, 28px)", display: "flex", flexDirection: "column", gap: "10px", boxSizing: "border-box" }}>
                            <div className="in" style={{ "--i": "2", display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px" }}>
                              <span style={{ fontSize: ".9375rem", fontWeight: "700", color: "#F3F2ED" }}>
                                Alertas de hoje
                              </span>
                            </div>
                            <div style={{ display: "flex", flexDirection: "column" }}>
                              <div className="in" style={{ "--i": "3", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "14px", padding: "11px 0", borderBottom: "1px solid #232327" }}>
                                <span style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                                  <span style={{ fontSize: ".9375rem", color: "#F3F2ED" }}>
                                    XYZ9K87
                                  </span>
                                  <span style={{ fontSize: ".8125rem", color: "#8C8B85" }}>
                                    Saiu da cerca virtual
                                  </span>
                                </span>
                                <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".875rem", color: "#FF8A7A", textAlign: "right", whiteSpace: "nowrap" }}>
                                  14:12
                                </span>
                              </div>
                              <div className="in" style={{ "--i": "4", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "14px", padding: "11px 0", borderBottom: "1px solid #232327" }}>
                                <span style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                                  <span style={{ fontSize: ".9375rem", color: "#F3F2ED" }}>
                                    DEF4G56
                                  </span>
                                  <span style={{ fontSize: ".8125rem", color: "#8C8B85" }}>
                                    Acima de 110 km/h
                                  </span>
                                </span>
                                <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".875rem", color: "#F5B93A", textAlign: "right", whiteSpace: "nowrap" }}>
                                  11:37
                                </span>
                              </div>
                              <div className="in" style={{ "--i": "5", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "14px", padding: "11px 0", borderBottom: "1px solid #232327" }}>
                                <span style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                                  <span style={{ fontSize: ".9375rem", color: "#F3F2ED" }}>
                                    ABC1D23
                                  </span>
                                  <span style={{ fontSize: ".8125rem", color: "#8C8B85" }}>
                                    Em movimento, 62 km/h
                                  </span>
                                </span>
                                <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".875rem", color: "#6FB8FF", textAlign: "right", whiteSpace: "nowrap" }}>
                                  agora
                                </span>
                              </div>
                              <div className="in" style={{ "--i": "6", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "14px", padding: "11px 0", borderBottom: "1px solid #232327" }}>
                                <span style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                                  <span style={{ fontSize: ".9375rem", color: "#F3F2ED" }}>
                                    HIJ7K89
                                  </span>
                                  <span style={{ fontSize: ".8125rem", color: "#8C8B85" }}>
                                    Parado há 12 min
                                  </span>
                                </span>
                                <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".875rem", color: "#ABAAA3", textAlign: "right", whiteSpace: "nowrap" }}>
                                  agora
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      {" "}
                      <div className="pn" data-k="promotor" data-on={v.promotor.on1} style={{ gridArea: "1 / 1", minWidth: "0", display: "flex", flexDirection: "column", opacity: v.promotor.op, visibility: v.promotor.vis, transform: v.promotor.tf, filter: v.promotor.fl, pointerEvents: v.promotor.pe, transition: `opacity .45s ease ${v.promotor.dl}, transform .65s cubic-bezier(.16,1,.3,1) ${v.promotor.dl}, filter .5s ease ${v.promotor.dl}, visibility 0s ${v.promotor.vdl}` }}>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: "1px", background: "#232327", flex: "1" }}>
                          <div style={{ flex: "1.8 1 400px", minWidth: "0", background: "#111113", padding: "clamp(18px, 2.4vw, 28px)", display: "flex", flexDirection: "column", gap: "18px", boxSizing: "border-box" }}>
                            <div className="in" style={{ "--i": "1", display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px" }}>
                              <span style={{ fontSize: ".9375rem", fontWeight: "700", color: "#F3F2ED" }}>
                                Torre de controle
                              </span>
                              <span style={{ fontSize: ".8125rem", color: "#8C8B85", whiteSpace: "nowrap" }}>
                                6 promotores em rota
                              </span>
                            </div>
                            <div style={{ display: "flex", flexDirection: "column" }}>
                              <div className="in" style={{ "--i": "2", display: "flex", flexDirection: "column", gap: "8px", padding: "12px 0", borderBottom: "1px solid #232327" }}>
                                <div style={{ display: "flex", justifyContent: "space-between", gap: "12px", alignItems: "baseline" }}>
                                  <span style={{ fontSize: ".9375rem", color: "#F3F2ED" }}>
                                    Rafael, rota Centro
                                  </span>
                                  <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".875rem", color: "#ABAAA3", whiteSpace: "nowrap" }}>
                                    4 de 7
                                  </span>
                                </div>
                                <div style={{ height: "6px", background: "#202024", borderRadius: "3px", overflow: "hidden" }}>
                                  <div className="fill" style={{ width: "57%", height: "100%", background: "#B79CFF", borderRadius: "3px" }} />
                                </div>
                                <span style={{ fontSize: ".8125rem", color: "#8C8B85" }}>
                                  Em loja agora. Check-in com rosto e GPS conferidos
                                </span>
                              </div>
                              <div className="in" style={{ "--i": "3", display: "flex", flexDirection: "column", gap: "8px", padding: "12px 0", borderBottom: "1px solid #232327" }}>
                                <div style={{ display: "flex", justifyContent: "space-between", gap: "12px", alignItems: "baseline" }}>
                                  <span style={{ fontSize: ".9375rem", color: "#F3F2ED" }}>
                                    Bianca, rota Norte
                                  </span>
                                  <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".875rem", color: "#ABAAA3", whiteSpace: "nowrap" }}>
                                    5 de 6
                                  </span>
                                </div>
                                <div style={{ height: "6px", background: "#202024", borderRadius: "3px", overflow: "hidden" }}>
                                  <div className="fill" style={{ width: "83%", height: "100%", background: "#B79CFF", borderRadius: "3px" }} />
                                </div>
                                <span style={{ fontSize: ".8125rem", color: "#8C8B85" }}>
                                  Em deslocamento para a próxima loja
                                </span>
                              </div>
                              <div className="in" style={{ "--i": "4", display: "flex", flexDirection: "column", gap: "8px", padding: "12px 0", borderBottom: "1px solid #232327" }}>
                                <div style={{ display: "flex", justifyContent: "space-between", gap: "12px", alignItems: "baseline" }}>
                                  <span style={{ fontSize: ".9375rem", color: "#F3F2ED" }}>
                                    João, rota Sul
                                  </span>
                                  <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".875rem", color: "#ABAAA3", whiteSpace: "nowrap" }}>
                                    3 de 7
                                  </span>
                                </div>
                                <div style={{ height: "6px", background: "#202024", borderRadius: "3px", overflow: "hidden" }}>
                                  <div className="fill" style={{ width: "43%", height: "100%", background: "#B79CFF", borderRadius: "3px" }} />
                                </div>
                                <span style={{ fontSize: ".8125rem", color: "#8C8B85" }}>
                                  Alerta: check-in feito a 400 m da loja
                                </span>
                              </div>
                            </div>
                          </div>
                          <div style={{ flex: "1 1 270px", minWidth: "0", background: "#111113", padding: "clamp(18px, 2.4vw, 28px)", display: "flex", flexDirection: "column", gap: "10px", boxSizing: "border-box" }}>
                            <div className="in" style={{ "--i": "5", display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px" }}>
                              <span style={{ fontSize: ".9375rem", fontWeight: "700", color: "#F3F2ED" }}>
                                Última pesquisa
                              </span>
                              <span style={{ fontSize: ".8125rem", color: "#8C8B85", whiteSpace: "nowrap" }}>
                                rota Centro
                              </span>
                            </div>
                            <div style={{ display: "flex", flexDirection: "column" }}>
                              <div className="in" style={{ "--i": "6", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "14px", padding: "11px 0", borderBottom: "1px solid #232327" }}>
                                <span style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                                  <span style={{ fontSize: ".9375rem", color: "#F3F2ED" }}>
                                    Validade
                                  </span>
                                  <span style={{ fontSize: ".8125rem", color: "#8C8B85" }}>
                                    3 produtos no vermelho
                                  </span>
                                </span>
                                <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".875rem", color: "#FF8A7A", textAlign: "right", whiteSpace: "nowrap" }}>
                                  alerta
                                </span>
                              </div>
                              <div className="in" style={{ "--i": "7", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "14px", padding: "11px 0", borderBottom: "1px solid #232327" }}>
                                <span style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                                  <span style={{ fontSize: ".9375rem", color: "#F3F2ED" }}>
                                    Ruptura
                                  </span>
                                  <span style={{ fontSize: ".8125rem", color: "#8C8B85" }}>
                                    2 itens em falta na gôndola
                                  </span>
                                </span>
                                <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".875rem", color: "#F5B93A", textAlign: "right", whiteSpace: "nowrap" }}>
                                  alerta
                                </span>
                              </div>
                              <div className="in" style={{ "--i": "8", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "14px", padding: "11px 0", borderBottom: "1px solid #232327" }}>
                                <span style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                                  <span style={{ fontSize: ".9375rem", color: "#F3F2ED" }}>
                                    Preço de ponta
                                  </span>
                                  <span style={{ fontSize: ".8125rem", color: "#8C8B85" }}>
                                    Menor, maior e média
                                  </span>
                                </span>
                                <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".875rem", color: "#ABAAA3", textAlign: "right", whiteSpace: "nowrap" }}>
                                  ok
                                </span>
                              </div>
                              <div className="in" style={{ "--i": "9", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "14px", padding: "11px 0", borderBottom: "1px solid #232327" }}>
                                <span style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}>
                                  <span style={{ fontSize: ".9375rem", color: "#F3F2ED" }}>
                                    Fotos da gôndola
                                  </span>
                                  <span style={{ fontSize: ".8125rem", color: "#8C8B85" }}>
                                    Antes e depois, com horário
                                  </span>
                                </span>
                                <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".875rem", color: "#ABAAA3", textAlign: "right", whiteSpace: "nowrap" }}>
                                  2
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </section>
          {" "}
          <section className="tick" aria-label="Exemplo de um dia de operação" style={{ borderBlock: "1px solid #232327", background: "#111113", display: "flex", alignItems: "center", overflow: "hidden", fontSize: ".9375rem" }}>
            {" "}
            <span style={{ flex: "none", position: "relative", zIndex: "1", alignSelf: "stretch", display: "flex", alignItems: "center", gap: "10px", padding: "16px clamp(16px, 2.4vw, 28px)", background: "#111113", boxShadow: "1px 0 0 #232327, 24px 0 24px -8px #111113", fontWeight: "700", color: "#F3F2ED", whiteSpace: "nowrap" }}>
              <span className="blink" aria-hidden="true" style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#F5B93A" }} />
              Um dia de operação
            </span>
            {" "}
            <div style={{ minWidth: "0", overflow: "hidden", paddingLeft: "28px" }}>
              <div className="marq" style={{ display: "flex", width: "max-content" }}>
                <div style={{ display: "flex", flex: "none" }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "10px", paddingRight: "44px", whiteSpace: "nowrap" }}>
                    <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#FF8FB1" }} />
                    <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", color: "#8C8B85" }}>
                      07:58
                    </span>
                    <span style={{ fontWeight: "700", color: "#F3F2ED" }}>
                      Squadra
                    </span>
                    <span style={{ color: "#ABAAA3" }}>
                      Rafael bateu ponto, rosto conferido
                    </span>
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "10px", paddingRight: "44px", whiteSpace: "nowrap" }}>
                    <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#F5B93A" }} />
                    <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", color: "#8C8B85" }}>
                      08:14
                    </span>
                    <span style={{ fontWeight: "700", color: "#F3F2ED" }}>
                      Merks
                    </span>
                    <span style={{ color: "#ABAAA3" }}>
                      Nota de compra lida: 38 itens no estoque
                    </span>
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "10px", paddingRight: "44px", whiteSpace: "nowrap" }}>
                    <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#5EE0A0" }} />
                    <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", color: "#8C8B85" }}>
                      08:41
                    </span>
                    <span style={{ fontWeight: "700", color: "#F3F2ED" }}>
                      Artha
                    </span>
                    <span style={{ color: "#ABAAA3" }}>
                      Extrato importado: 212 lançamentos conciliados
                    </span>
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "10px", paddingRight: "44px", whiteSpace: "nowrap" }}>
                    <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#B79CFF" }} />
                    <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", color: "#8C8B85" }}>
                      09:05
                    </span>
                    <span style={{ fontWeight: "700", color: "#F3F2ED" }}>
                      promotor.tec
                    </span>
                    <span style={{ color: "#ABAAA3" }}>
                      Check-in na loja 1 de 7, GPS conferido
                    </span>
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "10px", paddingRight: "44px", whiteSpace: "nowrap" }}>
                    <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#FF9A4D" }} />
                    <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", color: "#8C8B85" }}>
                      10:22
                    </span>
                    <span style={{ fontWeight: "700", color: "#F3F2ED" }}>
                      Odos
                    </span>
                    <span style={{ color: "#ABAAA3" }}>
                      Abastecimento lançado no ABC1D23
                    </span>
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "10px", paddingRight: "44px", whiteSpace: "nowrap" }}>
                    <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#6FB8FF" }} />
                    <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", color: "#8C8B85" }}>
                      11:37
                    </span>
                    <span style={{ fontWeight: "700", color: "#F3F2ED" }}>
                      PIN
                    </span>
                    <span style={{ color: "#ABAAA3" }}>
                      DEF4G56 acima de 110 km/h
                    </span>
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "10px", paddingRight: "44px", whiteSpace: "nowrap" }}>
                    <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#F5B93A" }} />
                    <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", color: "#8C8B85" }}>
                      12:10
                    </span>
                    <span style={{ fontWeight: "700", color: "#F3F2ED" }}>
                      Merks
                    </span>
                    <span style={{ color: "#ABAAA3" }}>
                      Boleto fotografado: vence na sexta
                    </span>
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "10px", paddingRight: "44px", whiteSpace: "nowrap" }}>
                    <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#B79CFF" }} />
                    <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", color: "#8C8B85" }}>
                      13:02
                    </span>
                    <span style={{ fontWeight: "700", color: "#F3F2ED" }}>
                      promotor.tec
                    </span>
                    <span style={{ color: "#ABAAA3" }}>
                      Validade: 3 produtos no vermelho
                    </span>
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "10px", paddingRight: "44px", whiteSpace: "nowrap" }}>
                    <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#6FB8FF" }} />
                    <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", color: "#8C8B85" }}>
                      14:12
                    </span>
                    <span style={{ fontWeight: "700", color: "#F3F2ED" }}>
                      PIN
                    </span>
                    <span style={{ color: "#ABAAA3" }}>
                      XYZ9K87 saiu da cerca virtual
                    </span>
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "10px", paddingRight: "44px", whiteSpace: "nowrap" }}>
                    <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#F5B93A" }} />
                    <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", color: "#8C8B85" }}>
                      15:00
                    </span>
                    <span style={{ fontWeight: "700", color: "#F3F2ED" }}>
                      Merks
                    </span>
                    <span style={{ color: "#ABAAA3" }}>
                      Vendas do dia: R$ 6.310
                    </span>
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "10px", paddingRight: "44px", whiteSpace: "nowrap" }}>
                    <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#FF8FB1" }} />
                    <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", color: "#8C8B85" }}>
                      16:20
                    </span>
                    <span style={{ fontWeight: "700", color: "#F3F2ED" }}>
                      Squadra
                    </span>
                    <span style={{ color: "#ABAAA3" }}>
                      Contracheque assinado: 36 de 48
                    </span>
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "10px", paddingRight: "44px", whiteSpace: "nowrap" }}>
                    <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#FF9A4D" }} />
                    <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", color: "#8C8B85" }}>
                      17:45
                    </span>
                    <span style={{ fontWeight: "700", color: "#F3F2ED" }}>
                      Odos
                    </span>
                    <span style={{ color: "#ABAAA3" }}>
                      Tacógrafo do ABC1D23 vence em 9 dias
                    </span>
                  </span>
                </div>
                <div aria-hidden="true" style={{ display: "flex", flex: "none" }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "10px", paddingRight: "44px", whiteSpace: "nowrap" }}>
                    <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#FF8FB1" }} />
                    <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", color: "#8C8B85" }}>
                      07:58
                    </span>
                    <span style={{ fontWeight: "700", color: "#F3F2ED" }}>
                      Squadra
                    </span>
                    <span style={{ color: "#ABAAA3" }}>
                      Rafael bateu ponto, rosto conferido
                    </span>
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "10px", paddingRight: "44px", whiteSpace: "nowrap" }}>
                    <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#F5B93A" }} />
                    <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", color: "#8C8B85" }}>
                      08:14
                    </span>
                    <span style={{ fontWeight: "700", color: "#F3F2ED" }}>
                      Merks
                    </span>
                    <span style={{ color: "#ABAAA3" }}>
                      Nota de compra lida: 38 itens no estoque
                    </span>
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "10px", paddingRight: "44px", whiteSpace: "nowrap" }}>
                    <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#5EE0A0" }} />
                    <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", color: "#8C8B85" }}>
                      08:41
                    </span>
                    <span style={{ fontWeight: "700", color: "#F3F2ED" }}>
                      Artha
                    </span>
                    <span style={{ color: "#ABAAA3" }}>
                      Extrato importado: 212 lançamentos conciliados
                    </span>
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "10px", paddingRight: "44px", whiteSpace: "nowrap" }}>
                    <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#B79CFF" }} />
                    <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", color: "#8C8B85" }}>
                      09:05
                    </span>
                    <span style={{ fontWeight: "700", color: "#F3F2ED" }}>
                      promotor.tec
                    </span>
                    <span style={{ color: "#ABAAA3" }}>
                      Check-in na loja 1 de 7, GPS conferido
                    </span>
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "10px", paddingRight: "44px", whiteSpace: "nowrap" }}>
                    <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#FF9A4D" }} />
                    <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", color: "#8C8B85" }}>
                      10:22
                    </span>
                    <span style={{ fontWeight: "700", color: "#F3F2ED" }}>
                      Odos
                    </span>
                    <span style={{ color: "#ABAAA3" }}>
                      Abastecimento lançado no ABC1D23
                    </span>
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "10px", paddingRight: "44px", whiteSpace: "nowrap" }}>
                    <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#6FB8FF" }} />
                    <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", color: "#8C8B85" }}>
                      11:37
                    </span>
                    <span style={{ fontWeight: "700", color: "#F3F2ED" }}>
                      PIN
                    </span>
                    <span style={{ color: "#ABAAA3" }}>
                      DEF4G56 acima de 110 km/h
                    </span>
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "10px", paddingRight: "44px", whiteSpace: "nowrap" }}>
                    <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#F5B93A" }} />
                    <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", color: "#8C8B85" }}>
                      12:10
                    </span>
                    <span style={{ fontWeight: "700", color: "#F3F2ED" }}>
                      Merks
                    </span>
                    <span style={{ color: "#ABAAA3" }}>
                      Boleto fotografado: vence na sexta
                    </span>
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "10px", paddingRight: "44px", whiteSpace: "nowrap" }}>
                    <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#B79CFF" }} />
                    <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", color: "#8C8B85" }}>
                      13:02
                    </span>
                    <span style={{ fontWeight: "700", color: "#F3F2ED" }}>
                      promotor.tec
                    </span>
                    <span style={{ color: "#ABAAA3" }}>
                      Validade: 3 produtos no vermelho
                    </span>
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "10px", paddingRight: "44px", whiteSpace: "nowrap" }}>
                    <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#6FB8FF" }} />
                    <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", color: "#8C8B85" }}>
                      14:12
                    </span>
                    <span style={{ fontWeight: "700", color: "#F3F2ED" }}>
                      PIN
                    </span>
                    <span style={{ color: "#ABAAA3" }}>
                      XYZ9K87 saiu da cerca virtual
                    </span>
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "10px", paddingRight: "44px", whiteSpace: "nowrap" }}>
                    <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#F5B93A" }} />
                    <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", color: "#8C8B85" }}>
                      15:00
                    </span>
                    <span style={{ fontWeight: "700", color: "#F3F2ED" }}>
                      Merks
                    </span>
                    <span style={{ color: "#ABAAA3" }}>
                      Vendas do dia: R$ 6.310
                    </span>
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "10px", paddingRight: "44px", whiteSpace: "nowrap" }}>
                    <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#FF8FB1" }} />
                    <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", color: "#8C8B85" }}>
                      16:20
                    </span>
                    <span style={{ fontWeight: "700", color: "#F3F2ED" }}>
                      Squadra
                    </span>
                    <span style={{ color: "#ABAAA3" }}>
                      Contracheque assinado: 36 de 48
                    </span>
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "10px", paddingRight: "44px", whiteSpace: "nowrap" }}>
                    <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#FF9A4D" }} />
                    <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", color: "#8C8B85" }}>
                      17:45
                    </span>
                    <span style={{ fontWeight: "700", color: "#F3F2ED" }}>
                      Odos
                    </span>
                    <span style={{ color: "#ABAAA3" }}>
                      Tacógrafo do ABC1D23 vence em 9 dias
                    </span>
                  </span>
                </div>
              </div>
            </div>
            {" "}
          </section>
          {" "}
          <section id="ia" style={{ maxWidth: "1200px", margin: "0 auto", paddingInline: "clamp(20px, 4vw, 40px)", boxSizing: "border-box", paddingBlock: "clamp(80px, 10vw, 136px)", display: "flex", flexDirection: "column", gap: "clamp(32px, 4vw, 52px)" }}>
            {" "}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(360px, 100%), 1fr))", gap: "18px clamp(40px, 6vw, 88px)", alignItems: "end" }}>
              {" "}
              <h2 style={{ margin: "0", fontSize: "clamp(1.875rem, 3.5vw, 2.875rem)", fontWeight: "700", lineHeight: "1.1", letterSpacing: "-0.03em", textWrap: "balance", color: "#F3F2ED", fontSize: "clamp(2.25rem, 4.6vw, 3.75rem)", fontWeight: "800", lineHeight: "1", maxWidth: "11ch" }}>
                Você fotografa. A IA lança.
              </h2>
              {" "}
              <p style={{ margin: "0", fontSize: "clamp(1.0625rem, 1.25vw, 1.1875rem)", lineHeight: "1.55", color: "#ABAAA3", maxWidth: "58ch", textWrap: "pretty", maxWidth: "46ch" }}>
                Uma nota de compra com 38 itens: quanto tempo alguém aí leva para digitar? Aqui é uma foto. A IA lê fornecedor, itens, valor e vencimento, e lança no estoque e nas contas a pagar. Você só confere.
              </p>
              {" "}
            </div>
            {" "}
            <div style={{ position: "relative", overflow: "hidden", background: "#111113", borderRadius: "22px", boxShadow: "inset 0 0 0 1px #232327", padding: "clamp(20px, 3vw, 36px)", display: "flex", flexDirection: "column", gap: "clamp(24px, 3vw, 40px)" }}>
              {" "}
              <div aria-hidden="true" style={{ position: "absolute", inset: "0", backgroundImage: "radial-gradient(circle, rgba(245,185,58,0.5) 1px, rgba(0,0,0,0) 1.6px)", backgroundSize: "26px 26px", opacity: ".5", WebkitMaskImage: "radial-gradient(ellipse 60% 80% at 50% 60%, #000 0%, rgba(0,0,0,0) 75%)", maskImage: "radial-gradient(ellipse 60% 80% at 50% 60%, #000 0%, rgba(0,0,0,0) 75%)" }} />
              {" "}
              <div role="group" aria-label="Escolha um documento" style={{ position: "relative", display: "flex", flexWrap: "wrap", gap: "10px" }}>
                <button type="button" className="chip" aria-pressed={v.dNota.pressed} onClick={v.dNota.pick} style={{ position: "relative", overflow: "hidden", display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "48px", padding: "0 18px 0 12px", background: v.dNota.bg, color: v.dNota.fg, border: "0", borderRadius: "12px", boxShadow: "inset 0 0 0 1px #303036", font: "inherit", fontSize: "1rem", fontWeight: "700", cursor: "pointer" }}>
                  <span style={{ display: "flex", color: "#F5B93A" }}>
                    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" style={{ flex: "none", display: "block" }}>
                      <rect x="4" y="2" width="16" height="20" rx="3" fill="currentColor" opacity=".4" />
                      <rect x="7.5" y="6.3" width="9" height="2.2" rx="1.1" fill="currentColor" />
                      <rect x="7.5" y="10.9" width="6" height="2.2" rx="1.1" fill="currentColor" />
                      <rect x="7.5" y="15.5" width="9" height="2.2" rx="1.1" fill="currentColor" />
                    </svg>
                  </span>
                  Nota de compra
                  {v.dNota.timing && (
                    <>
                      <span className="timer" aria-hidden="true" style={{ position: "absolute", left: "0", right: "0", bottom: "0", height: "2px", background: "#F5B93A" }} />
                    </>
                  )}
                </button>
                <button type="button" className="chip" aria-pressed={v.dBoleto.pressed} onClick={v.dBoleto.pick} style={{ position: "relative", overflow: "hidden", display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "48px", padding: "0 18px 0 12px", background: v.dBoleto.bg, color: v.dBoleto.fg, border: "0", borderRadius: "12px", boxShadow: "inset 0 0 0 1px #303036", font: "inherit", fontSize: "1rem", fontWeight: "700", cursor: "pointer" }}>
                  <span style={{ display: "flex", color: "#F5B93A" }}>
                    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" style={{ flex: "none", display: "block" }}>
                      <rect x="2" y="4" width="20" height="16" rx="3" fill="currentColor" opacity=".4" />
                      <rect x="5.5" y="7.5" width="2" height="9" rx="1" fill="currentColor" />
                      <rect x="9" y="7.5" width="3" height="9" rx="1" fill="currentColor" />
                      <rect x="13.5" y="7.5" width="2" height="9" rx="1" fill="currentColor" />
                      <rect x="17" y="7.5" width="2" height="9" rx="1" fill="currentColor" />
                    </svg>
                  </span>
                  Boleto
                  {v.dBoleto.timing && (
                    <>
                      <span className="timer" aria-hidden="true" style={{ position: "absolute", left: "0", right: "0", bottom: "0", height: "2px", background: "#F5B93A" }} />
                    </>
                  )}
                </button>
                <button type="button" className="chip" aria-pressed={v.dCupom.pressed} onClick={v.dCupom.pick} style={{ position: "relative", overflow: "hidden", display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "48px", padding: "0 18px 0 12px", background: v.dCupom.bg, color: v.dCupom.fg, border: "0", borderRadius: "12px", boxShadow: "inset 0 0 0 1px #303036", font: "inherit", fontSize: "1rem", fontWeight: "700", cursor: "pointer" }}>
                  <span style={{ display: "flex", color: "#F5B93A" }}>
                    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" style={{ flex: "none", display: "block" }}>
                      <path d="M5 4.5A2.5 2.5 0 0 1 7.5 2h9A2.5 2.5 0 0 1 19 4.5V22l-2.33-1.8L14.33 22 12 20.2 9.67 22 7.33 20.2 5 22z" fill="currentColor" opacity=".4" />
                      <rect x="8" y="5.8" width="8" height="2.2" rx="1.1" fill="currentColor" />
                      <rect x="8" y="10.2" width="5" height="2.2" rx="1.1" fill="currentColor" />
                      <rect x="8" y="14.6" width="8" height="2.2" rx="1.1" fill="currentColor" />
                    </svg>
                  </span>
                  Cupom do posto
                  {v.dCupom.timing && (
                    <>
                      <span className="timer" aria-hidden="true" style={{ position: "absolute", left: "0", right: "0", bottom: "0", height: "2px", background: "#F5B93A" }} />
                    </>
                  )}
                </button>
              </div>
              {" "}
              <div style={{ position: "relative", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: "28px 0", minHeight: "380px" }}>
                {" "}
                <div style={{ flex: "1 1 320px", display: "flex", justifyContent: "center", padding: "10px" }}>
                  {v.dNota.on && (
                    <>
                      <div role="img" aria-label="Nota fiscal de compra de exemplo" style={{ position: "relative", overflow: "hidden", width: "100%", maxWidth: "440px", background: "#F2F0E8", color: "#17171A", borderRadius: "6px", padding: "clamp(18px, 2.4vw, 26px)", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "14px", fontSize: ".8125rem", lineHeight: "1.4", fontVariantNumeric: "tabular-nums", transform: "rotate(-1.6deg)", boxShadow: "0 40px 70px -36px rgba(0,0,0,.95)" }}>
                        <span className="scan1" aria-hidden="true" style={{ position: "absolute", left: "0", right: "0", top: "0", height: "70px", marginTop: "-70px", background: "linear-gradient(to bottom, rgba(245,185,58,0), rgba(245,185,58,.3))", borderBottom: "2px solid #F5B93A", opacity: "0", pointerEvents: "none" }} />
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px", paddingBottom: "10px", borderBottom: "2px solid #17171A" }}>
                          <span style={{ fontSize: ".9375rem", fontWeight: "800", letterSpacing: ".02em" }}>
                            NOTA FISCAL DE COMPRA
                          </span>
                          <span>
                            Nº 000.482
                          </span>
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", gap: "2px", alignItems: "flex-start" }}>
                          <span style={{ fontSize: ".6875rem", fontWeight: "700", letterSpacing: ".06em", color: "#55534B" }}>
                            EMITENTE
                          </span>
                          <span style={{ fontSize: ".9375rem", fontWeight: "800" }}>
                            <span className="hl1" style={{ background: "rgba(245,185,58,.5)", padding: "1px 5px", margin: "-1px -5px", borderRadius: "3px", animationDelay: "0.5s" }}>
                              Distribuidora Exemplo Ltda.
                            </span>
                          </span>
                        </div>
                        <div style={{ display: "flex", flexDirection: "column" }}>
                          <div style={{ display: "flex", gap: "10px", paddingBottom: "6px", borderBottom: "1px solid #17171A", fontSize: ".6875rem", fontWeight: "700", letterSpacing: ".06em", color: "#55534B" }}>
                            <span style={{ flex: "0 0 2.2rem" }}>
                              QTD
                            </span>
                            <span style={{ flex: "1" }}>
                              DESCRIÇÃO
                            </span>
                            <span style={{ flex: "0 0 4.2rem", textAlign: "right" }}>
                              UNIT.
                            </span>
                            <span style={{ flex: "0 0 4.8rem", textAlign: "right" }}>
                              TOTAL
                            </span>
                          </div>
                          <div style={{ display: "flex", gap: "10px", padding: "7px 0", borderBottom: "1px solid #D6D3C8" }}>
                            <span style={{ flex: "0 0 2.2rem" }}>
                              <span className="hl1" style={{ background: "rgba(245,185,58,.5)", padding: "1px 5px", margin: "-1px -5px", borderRadius: "3px", animationDelay: "0.8s" }}>
                                12
                              </span>
                            </span>
                            <span style={{ flex: "1" }}>
                              <span className="hl1" style={{ background: "rgba(245,185,58,.5)", padding: "1px 5px", margin: "-1px -5px", borderRadius: "3px", animationDelay: "0.8s" }}>
                                Arroz 5 kg, fardo
                              </span>
                            </span>
                            <span style={{ flex: "0 0 4.2rem", textAlign: "right" }}>
                              150,00
                            </span>
                            <span style={{ flex: "0 0 4.8rem", textAlign: "right" }}>
                              1.800,00
                            </span>
                          </div>
                          <div style={{ display: "flex", gap: "10px", padding: "7px 0", borderBottom: "1px solid #D6D3C8" }}>
                            <span style={{ flex: "0 0 2.2rem" }}>
                              <span className="hl1" style={{ background: "rgba(245,185,58,.5)", padding: "1px 5px", margin: "-1px -5px", borderRadius: "3px", animationDelay: "1.0s" }}>
                                14
                              </span>
                            </span>
                            <span style={{ flex: "1" }}>
                              <span className="hl1" style={{ background: "rgba(245,185,58,.5)", padding: "1px 5px", margin: "-1px -5px", borderRadius: "3px", animationDelay: "1.0s" }}>
                                Feijão 1 kg, fardo
                              </span>
                            </span>
                            <span style={{ flex: "0 0 4.2rem", textAlign: "right" }}>
                              125,00
                            </span>
                            <span style={{ flex: "0 0 4.8rem", textAlign: "right" }}>
                              1.750,00
                            </span>
                          </div>
                          <div style={{ display: "flex", gap: "10px", padding: "7px 0", borderBottom: "1px solid #D6D3C8" }}>
                            <span style={{ flex: "0 0 2.2rem" }}>
                              <span className="hl1" style={{ background: "rgba(245,185,58,.5)", padding: "1px 5px", margin: "-1px -5px", borderRadius: "3px", animationDelay: "1.2s" }}>
                                12
                              </span>
                            </span>
                            <span style={{ flex: "1" }}>
                              <span className="hl1" style={{ background: "rgba(245,185,58,.5)", padding: "1px 5px", margin: "-1px -5px", borderRadius: "3px", animationDelay: "1.2s" }}>
                                Óleo de soja, caixa
                              </span>
                            </span>
                            <span style={{ flex: "0 0 4.2rem", textAlign: "right" }}>
                              110,00
                            </span>
                            <span style={{ flex: "0 0 4.8rem", textAlign: "right" }}>
                              1.320,00
                            </span>
                          </div>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", gap: "16px" }}>
                          <div style={{ display: "flex", flexDirection: "column", gap: "2px", alignItems: "flex-start" }}>
                            <span style={{ fontSize: ".6875rem", fontWeight: "700", letterSpacing: ".06em", color: "#55534B" }}>
                              VENCIMENTO
                            </span>
                            <span style={{ fontSize: ".9375rem", fontWeight: "800" }}>
                              <span className="hl1" style={{ background: "rgba(245,185,58,.5)", padding: "1px 5px", margin: "-1px -5px", borderRadius: "3px", animationDelay: "1.45s" }}>
                                28/03
                              </span>
                            </span>
                          </div>
                          <div style={{ display: "flex", flexDirection: "column", gap: "2px", alignItems: "flex-end" }}>
                            <span style={{ fontSize: ".6875rem", fontWeight: "700", letterSpacing: ".06em", color: "#55534B" }}>
                              VALOR TOTAL
                            </span>
                            <span style={{ fontSize: "1.125rem", fontWeight: "800" }}>
                              <span className="hl1" style={{ background: "rgba(245,185,58,.5)", padding: "1px 5px", margin: "-1px -5px", borderRadius: "3px", animationDelay: "1.65s" }}>
                                R$ 4.870,00
                              </span>
                            </span>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                  {v.dBoleto.on && (
                    <>
                      <div role="img" aria-label="Boleto de exemplo" style={{ position: "relative", overflow: "hidden", width: "100%", maxWidth: "440px", background: "#F2F0E8", color: "#17171A", borderRadius: "6px", padding: "clamp(18px, 2.4vw, 26px)", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "14px", fontSize: ".8125rem", lineHeight: "1.4", fontVariantNumeric: "tabular-nums", transform: "rotate(1.4deg)", boxShadow: "0 40px 70px -36px rgba(0,0,0,.95)" }}>
                        <span className="scan1" aria-hidden="true" style={{ position: "absolute", left: "0", right: "0", top: "0", height: "70px", marginTop: "-70px", background: "linear-gradient(to bottom, rgba(245,185,58,0), rgba(245,185,58,.3))", borderBottom: "2px solid #F5B93A", opacity: "0", pointerEvents: "none" }} />
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px", paddingBottom: "10px", borderBottom: "2px solid #17171A" }}>
                          <span style={{ fontSize: ".9375rem", fontWeight: "800", letterSpacing: ".02em" }}>
                            BOLETO
                          </span>
                          <span>
                            Banco Exemplo
                          </span>
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", gap: "2px", alignItems: "flex-start" }}>
                          <span style={{ fontSize: ".6875rem", fontWeight: "700", letterSpacing: ".06em", color: "#55534B" }}>
                            BENEFICIÁRIO
                          </span>
                          <span style={{ fontSize: ".9375rem", fontWeight: "800" }}>
                            <span className="hl1" style={{ background: "rgba(245,185,58,.5)", padding: "1px 5px", margin: "-1px -5px", borderRadius: "3px", animationDelay: "0.5s" }}>
                              Energia Exemplo S.A.
                            </span>
                          </span>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", gap: "16px" }}>
                          <div style={{ display: "flex", flexDirection: "column", gap: "2px", alignItems: "flex-start" }}>
                            <span style={{ fontSize: ".6875rem", fontWeight: "700", letterSpacing: ".06em", color: "#55534B" }}>
                              VENCIMENTO
                            </span>
                            <span style={{ fontSize: ".9375rem", fontWeight: "800" }}>
                              <span className="hl1" style={{ background: "rgba(245,185,58,.5)", padding: "1px 5px", margin: "-1px -5px", borderRadius: "3px", animationDelay: "0.9s" }}>
                                05/04
                              </span>
                            </span>
                          </div>
                          <div style={{ display: "flex", flexDirection: "column", gap: "2px", alignItems: "flex-end" }}>
                            <span style={{ fontSize: ".6875rem", fontWeight: "700", letterSpacing: ".06em", color: "#55534B" }}>
                              VALOR
                            </span>
                            <span style={{ fontSize: "1.125rem", fontWeight: "800" }}>
                              <span className="hl1" style={{ background: "rgba(245,185,58,.5)", padding: "1px 5px", margin: "-1px -5px", borderRadius: "3px", animationDelay: "1.3s" }}>
                                R$ 1.284,10
                              </span>
                            </span>
                          </div>
                        </div>
                        <div aria-hidden="true" style={{ display: "flex", gap: "2px", height: "46px", paddingTop: "6px" }}>
                          <span style={{ width: "3px", background: "#17171A" }} />
                          <span style={{ width: "1px", background: "#17171A" }} />
                          <span style={{ width: "2px", background: "#17171A" }} />
                          <span style={{ width: "4px", background: "#17171A" }} />
                          <span style={{ width: "1px", background: "#17171A" }} />
                          <span style={{ width: "3px", background: "#17171A" }} />
                          <span style={{ width: "2px", background: "#17171A" }} />
                          <span style={{ width: "1px", background: "#17171A" }} />
                          <span style={{ width: "4px", background: "#17171A" }} />
                          <span style={{ width: "2px", background: "#17171A" }} />
                          <span style={{ width: "1px", background: "#17171A" }} />
                          <span style={{ width: "3px", background: "#17171A" }} />
                          <span style={{ width: "1px", background: "#17171A" }} />
                          <span style={{ width: "2px", background: "#17171A" }} />
                          <span style={{ width: "4px", background: "#17171A" }} />
                          <span style={{ width: "1px", background: "#17171A" }} />
                          <span style={{ width: "2px", background: "#17171A" }} />
                          <span style={{ width: "3px", background: "#17171A" }} />
                          <span style={{ width: "1px", background: "#17171A" }} />
                          <span style={{ width: "4px", background: "#17171A" }} />
                          <span style={{ width: "2px", background: "#17171A" }} />
                          <span style={{ width: "1px", background: "#17171A" }} />
                          <span style={{ width: "3px", background: "#17171A" }} />
                          <span style={{ width: "2px", background: "#17171A" }} />
                          <span style={{ width: "4px", background: "#17171A" }} />
                          <span style={{ width: "1px", background: "#17171A" }} />
                          <span style={{ width: "2px", background: "#17171A" }} />
                          <span style={{ width: "1px", background: "#17171A" }} />
                          <span style={{ width: "3px", background: "#17171A" }} />
                          <span style={{ width: "2px", background: "#17171A" }} />
                        </div>
                      </div>
                    </>
                  )}
                  {v.dCupom.on && (
                    <>
                      <div role="img" aria-label="Cupom de abastecimento de exemplo" style={{ position: "relative", overflow: "hidden", width: "100%", maxWidth: "290px", background: "#F2F0E8", color: "#17171A", borderRadius: "6px", padding: "clamp(18px, 2.4vw, 26px)", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "14px", fontSize: ".8125rem", lineHeight: "1.4", fontVariantNumeric: "tabular-nums", transform: "rotate(-2.2deg)", boxShadow: "0 40px 70px -36px rgba(0,0,0,.95)" }}>
                        <span className="scan1" aria-hidden="true" style={{ position: "absolute", left: "0", right: "0", top: "0", height: "70px", marginTop: "-70px", background: "linear-gradient(to bottom, rgba(245,185,58,0), rgba(245,185,58,.3))", borderBottom: "2px solid #F5B93A", opacity: "0", pointerEvents: "none" }} />
                        <div style={{ textAlign: "center", fontSize: ".9375rem", fontWeight: "800", letterSpacing: ".04em", paddingBottom: "10px", borderBottom: "1px dashed #17171A" }}>
                          POSTO EXEMPLO
                          <br />
                          <span style={{ fontSize: ".75rem", fontWeight: "600", letterSpacing: ".06em" }}>
                            CUPOM FISCAL · 12/03 08:14
                          </span>
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", gap: "2px", alignItems: "flex-start" }}>
                          <span style={{ fontSize: ".6875rem", fontWeight: "700", letterSpacing: ".06em", color: "#55534B" }}>
                            PRODUTO
                          </span>
                          <span style={{ fontSize: ".9375rem", fontWeight: "800" }}>
                            <span className="hl1" style={{ background: "rgba(245,185,58,.5)", padding: "1px 5px", margin: "-1px -5px", borderRadius: "3px", animationDelay: "0.5s" }}>
                              Diesel S10
                            </span>
                          </span>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", gap: "16px" }}>
                          <div style={{ display: "flex", flexDirection: "column", gap: "2px", alignItems: "flex-start" }}>
                            <span style={{ fontSize: ".6875rem", fontWeight: "700", letterSpacing: ".06em", color: "#55534B" }}>
                              LITROS
                            </span>
                            <span style={{ fontSize: ".9375rem", fontWeight: "800" }}>
                              <span className="hl1" style={{ background: "rgba(245,185,58,.5)", padding: "1px 5px", margin: "-1px -5px", borderRadius: "3px", animationDelay: "0.9s" }}>
                                120,0 L
                              </span>
                            </span>
                          </div>
                          <div style={{ display: "flex", flexDirection: "column", gap: "2px", alignItems: "flex-end" }}>
                            <span style={{ fontSize: ".6875rem", fontWeight: "700", letterSpacing: ".06em", color: "#55534B" }}>
                              PREÇO
                            </span>
                            <span style={{ fontSize: ".9375rem", fontWeight: "800" }}>
                              <span className="" style={{ padding: "1px 5px", margin: "-1px -5px", borderRadius: "3px", animationDelay: "0s" }}>
                                R$ 6,05
                              </span>
                            </span>
                          </div>
                        </div>
                        <div style={{ paddingTop: "10px", borderTop: "1px dashed #17171A" }}>
                          <div style={{ display: "flex", flexDirection: "column", gap: "2px", alignItems: "flex-start" }}>
                            <span style={{ fontSize: ".6875rem", fontWeight: "700", letterSpacing: ".06em", color: "#55534B" }}>
                              TOTAL
                            </span>
                            <span style={{ fontSize: "1.25rem", fontWeight: "800" }}>
                              <span className="hl1" style={{ background: "rgba(245,185,58,.5)", padding: "1px 5px", margin: "-1px -5px", borderRadius: "3px", animationDelay: "1.3s" }}>
                                R$ 726,00
                              </span>
                            </span>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </div>
                {" "}
                <svg className="hide-s" aria-hidden="true" width="120" height="220" viewBox="0 0 120 220" fill="none" style={{ flex: "none" }}>
                  <path d="M0 50 C60 50 60 78 120 78" stroke="#303036" strokeWidth="1.5" strokeDasharray="3 6" />
                  <circle r="4.5" fill="#F5B93A">
                    <animateMotion dur="1.7s" begin="0s" repeatCount="indefinite" path="M0 50 C60 50 60 78 120 78" />
                  </circle>
                  <path d="M0 110 C60 110 60 110 120 110" stroke="#303036" strokeWidth="1.5" strokeDasharray="3 6" />
                  <circle r="4.5" fill="#F5B93A">
                    <animateMotion dur="1.7s" begin="0.55s" repeatCount="indefinite" path="M0 110 C60 110 60 110 120 110" />
                  </circle>
                  <path d="M0 170 C60 170 60 142 120 142" stroke="#303036" strokeWidth="1.5" strokeDasharray="3 6" />
                  <circle r="4.5" fill="#F5B93A">
                    <animateMotion dur="1.7s" begin="1.1s" repeatCount="indefinite" path="M0 170 C60 170 60 142 120 142" />
                  </circle>
                </svg>
                {" "}
                <div style={{ flex: "1 1 320px", display: "flex", justifyContent: "center", padding: "10px" }}>
                  {v.dNota.on && (
                    <>
                      <div style={{ width: "100%", maxWidth: "460px", background: "#111113", borderRadius: "16px", boxShadow: "inset 0 0 0 1px #303036, 0 40px 70px -40px rgba(0,0,0,.9)", padding: "clamp(18px, 2.4vw, 26px)", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "6px" }}>
                        {" "}
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", paddingBottom: "8px" }}>
                          <span style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "1rem", fontWeight: "800", color: "#F3F2ED" }}>
                            <span aria-hidden="true" style={{ flex: "none", width: "32px", height: "32px", borderRadius: "10px", background: "rgba(245,185,58,0.13)", boxShadow: "inset 0 0 0 1px rgba(245,185,58,0.26)", display: "flex", alignItems: "center", justifyContent: "center", color: "#F5B93A" }}>
                              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" style={{ flex: "none", display: "block" }}>
                                <path d="M11 4c.55 4.2 2.8 6.45 7 7-4.2.55-6.45 2.8-7 7-.55-4.2-2.8-6.45-7-7 4.2-.55 6.45-2.8 7-7z" fill="currentColor" />
                                <path d="M18.5 14.5c.3 2 1.5 3.2 3.5 3.5-2 .3-3.2 1.5-3.5 3.5-.3-2-1.5-3.2-3.5-3.5 2-.3 3.2-1.5 3.5-3.5z" fill="currentColor" opacity=".4" />
                                <path d="M18.8 2.2c.22 1.7 1.3 2.78 3 3-1.7.22-2.78 1.3-3 3-.22-1.7-1.3-2.78-3-3 1.7-.22 2.78-1.3 3-3z" fill="currentColor" opacity=".4" />
                              </svg>
                            </span>
                            Lançado no Merks
                          </span>
                          <span className="in" style={{ "--i": "26" }}>
                            <span style={{ fontSize: ".75rem", color: "#F5B93A", background: "rgba(245,185,58,0.12)", padding: "2px 8px", borderRadius: "999px", whiteSpace: "nowrap" }}>
                              sem digitar
                            </span>
                          </span>
                        </div>
                        {" "}
                        <div className="in" style={{ "--i": "30", display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "14px", padding: "13px 0", borderBottom: "1px solid #232327" }}>
                          <span style={{ fontSize: "1rem", color: "#F3F2ED" }}>
                            Arroz 5 kg, fardo
                          </span>
                          <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".9375rem", fontWeight: "600", color: "#6FD99A", whiteSpace: "nowrap" }}>
                            + 12 no estoque
                          </span>
                        </div>
                        <div className="in" style={{ "--i": "35", display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "14px", padding: "13px 0", borderBottom: "1px solid #232327" }}>
                          <span style={{ fontSize: "1rem", color: "#F3F2ED" }}>
                            Feijão 1 kg, fardo
                          </span>
                          <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".9375rem", fontWeight: "600", color: "#6FD99A", whiteSpace: "nowrap" }}>
                            + 14 no estoque
                          </span>
                        </div>
                        <div className="in" style={{ "--i": "40", display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "14px", padding: "13px 0", borderBottom: "1px solid #232327" }}>
                          <span style={{ fontSize: "1rem", color: "#F3F2ED" }}>
                            Óleo de soja, caixa
                          </span>
                          <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".9375rem", fontWeight: "600", color: "#6FD99A", whiteSpace: "nowrap" }}>
                            + 12 no estoque
                          </span>
                        </div>
                        <div className="in" style={{ "--i": "45", display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "14px", padding: "13px 0", borderBottom: "1px solid #232327" }}>
                          <span style={{ fontSize: "1rem", color: "#F3F2ED" }}>
                            Conta a pagar
                          </span>
                          <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".9375rem", fontWeight: "600", color: "#ABAAA3", whiteSpace: "nowrap" }}>
                            R$ 4.870,00
                          </span>
                        </div>
                        <div className="in" style={{ "--i": "50", display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "14px", padding: "13px 0", borderBottom: "1px solid #232327" }}>
                          <span style={{ fontSize: "1rem", color: "#F3F2ED" }}>
                            Vencimento
                          </span>
                          <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".9375rem", fontWeight: "600", color: "#F5B93A", whiteSpace: "nowrap" }}>
                            28/03
                          </span>
                        </div>
                        {" "}
                      </div>
                    </>
                  )}
                  {v.dBoleto.on && (
                    <>
                      <div style={{ width: "100%", maxWidth: "460px", background: "#111113", borderRadius: "16px", boxShadow: "inset 0 0 0 1px #303036, 0 40px 70px -40px rgba(0,0,0,.9)", padding: "clamp(18px, 2.4vw, 26px)", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "6px" }}>
                        {" "}
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", paddingBottom: "8px" }}>
                          <span style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "1rem", fontWeight: "800", color: "#F3F2ED" }}>
                            <span aria-hidden="true" style={{ flex: "none", width: "32px", height: "32px", borderRadius: "10px", background: "rgba(245,185,58,0.13)", boxShadow: "inset 0 0 0 1px rgba(245,185,58,0.26)", display: "flex", alignItems: "center", justifyContent: "center", color: "#F5B93A" }}>
                              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" style={{ flex: "none", display: "block" }}>
                                <path d="M11 4c.55 4.2 2.8 6.45 7 7-4.2.55-6.45 2.8-7 7-.55-4.2-2.8-6.45-7-7 4.2-.55 6.45-2.8 7-7z" fill="currentColor" />
                                <path d="M18.5 14.5c.3 2 1.5 3.2 3.5 3.5-2 .3-3.2 1.5-3.5 3.5-.3-2-1.5-3.2-3.5-3.5 2-.3 3.2-1.5 3.5-3.5z" fill="currentColor" opacity=".4" />
                                <path d="M18.8 2.2c.22 1.7 1.3 2.78 3 3-1.7.22-2.78 1.3-3 3-.22-1.7-1.3-2.78-3-3 1.7-.22 2.78-1.3 3-3z" fill="currentColor" opacity=".4" />
                              </svg>
                            </span>
                            Lançado no Merks
                          </span>
                          <span className="in" style={{ "--i": "26" }}>
                            <span style={{ fontSize: ".75rem", color: "#F5B93A", background: "rgba(245,185,58,0.12)", padding: "2px 8px", borderRadius: "999px", whiteSpace: "nowrap" }}>
                              sem digitar
                            </span>
                          </span>
                        </div>
                        {" "}
                        <div className="in" style={{ "--i": "30", display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "14px", padding: "13px 0", borderBottom: "1px solid #232327" }}>
                          <span style={{ fontSize: "1rem", color: "#F3F2ED" }}>
                            Conta a pagar
                          </span>
                          <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".9375rem", fontWeight: "600", color: "#ABAAA3", whiteSpace: "nowrap" }}>
                            Energia Exemplo S.A.
                          </span>
                        </div>
                        <div className="in" style={{ "--i": "35", display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "14px", padding: "13px 0", borderBottom: "1px solid #232327" }}>
                          <span style={{ fontSize: "1rem", color: "#F3F2ED" }}>
                            Valor
                          </span>
                          <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".9375rem", fontWeight: "600", color: "#ABAAA3", whiteSpace: "nowrap" }}>
                            R$ 1.284,10
                          </span>
                        </div>
                        <div className="in" style={{ "--i": "40", display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "14px", padding: "13px 0", borderBottom: "1px solid #232327" }}>
                          <span style={{ fontSize: "1rem", color: "#F3F2ED" }}>
                            Vencimento
                          </span>
                          <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".9375rem", fontWeight: "600", color: "#F5B93A", whiteSpace: "nowrap" }}>
                            05/04
                          </span>
                        </div>
                        {" "}
                      </div>
                    </>
                  )}
                  {v.dCupom.on && (
                    <>
                      <div style={{ width: "100%", maxWidth: "460px", background: "#111113", borderRadius: "16px", boxShadow: "inset 0 0 0 1px #303036, 0 40px 70px -40px rgba(0,0,0,.9)", padding: "clamp(18px, 2.4vw, 26px)", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "6px" }}>
                        {" "}
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", paddingBottom: "8px" }}>
                          <span style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "1rem", fontWeight: "800", color: "#F3F2ED" }}>
                            <span aria-hidden="true" style={{ flex: "none", width: "32px", height: "32px", borderRadius: "10px", background: "rgba(245,185,58,0.13)", boxShadow: "inset 0 0 0 1px rgba(245,185,58,0.26)", display: "flex", alignItems: "center", justifyContent: "center", color: "#F5B93A" }}>
                              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" style={{ flex: "none", display: "block" }}>
                                <path d="M11 4c.55 4.2 2.8 6.45 7 7-4.2.55-6.45 2.8-7 7-.55-4.2-2.8-6.45-7-7 4.2-.55 6.45-2.8 7-7z" fill="currentColor" />
                                <path d="M18.5 14.5c.3 2 1.5 3.2 3.5 3.5-2 .3-3.2 1.5-3.5 3.5-.3-2-1.5-3.2-3.5-3.5 2-.3 3.2-1.5 3.5-3.5z" fill="currentColor" opacity=".4" />
                                <path d="M18.8 2.2c.22 1.7 1.3 2.78 3 3-1.7.22-2.78 1.3-3 3-.22-1.7-1.3-2.78-3-3 1.7-.22 2.78-1.3 3-3z" fill="currentColor" opacity=".4" />
                              </svg>
                            </span>
                            Lançado no PIN
                          </span>
                          <span className="in" style={{ "--i": "26" }}>
                            <span style={{ fontSize: ".75rem", color: "#F5B93A", background: "rgba(245,185,58,0.12)", padding: "2px 8px", borderRadius: "999px", whiteSpace: "nowrap" }}>
                              sem digitar
                            </span>
                          </span>
                        </div>
                        {" "}
                        <div className="in" style={{ "--i": "30", display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "14px", padding: "13px 0", borderBottom: "1px solid #232327" }}>
                          <span style={{ fontSize: "1rem", color: "#F3F2ED" }}>
                            Abastecimento
                          </span>
                          <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".9375rem", fontWeight: "600", color: "#ABAAA3", whiteSpace: "nowrap" }}>
                            Diesel S10
                          </span>
                        </div>
                        <div className="in" style={{ "--i": "35", display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "14px", padding: "13px 0", borderBottom: "1px solid #232327" }}>
                          <span style={{ fontSize: "1rem", color: "#F3F2ED" }}>
                            Litros
                          </span>
                          <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".9375rem", fontWeight: "600", color: "#ABAAA3", whiteSpace: "nowrap" }}>
                            120,0 L
                          </span>
                        </div>
                        <div className="in" style={{ "--i": "40", display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "14px", padding: "13px 0", borderBottom: "1px solid #232327" }}>
                          <span style={{ fontSize: "1rem", color: "#F3F2ED" }}>
                            Valor
                          </span>
                          <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".9375rem", fontWeight: "600", color: "#ABAAA3", whiteSpace: "nowrap" }}>
                            R$ 726,00
                          </span>
                        </div>
                        <div className="in" style={{ "--i": "45", display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "14px", padding: "13px 0", borderBottom: "1px solid #232327" }}>
                          <span style={{ fontSize: "1rem", color: "#F3F2ED" }}>
                            Gasto médio do mês
                          </span>
                          <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".9375rem", fontWeight: "600", color: "#6FD99A", whiteSpace: "nowrap" }}>
                            atualizado
                          </span>
                        </div>
                        {" "}
                      </div>
                    </>
                  )}
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <p style={{ margin: "0", fontSize: "1.0625rem", lineHeight: "1.55", color: "#ABAAA3", maxWidth: "78ch" }}>
              {"Funciona igual com o "}
              <strong style={{ color: "#F3F2ED", fontWeight: "700" }}>
                extrato do banco
              </strong>
              {" no Artha, com "}
              <strong style={{ color: "#F3F2ED", fontWeight: "700" }}>
                notas, recibos e XML de frete
              </strong>
              {" no Odos e com os "}
              <strong style={{ color: "#F3F2ED", fontWeight: "700" }}>
                documentos de admissão
              </strong>
              {" no Squadra. Documentos de exemplo, com dados fictícios."}
            </p>
            {" "}
          </section>
          {" "}
          <section id="sistemas" style={{ background: "#111113", borderBlock: "1px solid #232327" }}>
            {" "}
            <div style={{ maxWidth: "1200px", margin: "0 auto", paddingInline: "clamp(20px, 4vw, 40px)", boxSizing: "border-box", paddingBlock: "clamp(80px, 10vw, 136px)", display: "flex", flexDirection: "column", gap: "28px" }}>
              {" "}
              <div style={{ display: "flex", flexDirection: "column", gap: "16px", paddingBottom: "12px" }}>
                {" "}
                <h2 style={{ margin: "0", fontSize: "clamp(1.875rem, 3.5vw, 2.875rem)", fontWeight: "700", lineHeight: "1.1", letterSpacing: "-0.03em", textWrap: "balance", color: "#F3F2ED", maxWidth: "18ch" }}>
                  Comece pelo que mais dói.
                </h2>
                {" "}
                <p style={{ margin: "0", fontSize: "clamp(1.0625rem, 1.25vw, 1.1875rem)", lineHeight: "1.55", color: "#ABAAA3", maxWidth: "58ch", textWrap: "pretty" }}>
                  São seis sistemas, e você não precisa dos seis. Cada um funciona sozinho, com a própria demonstração. Resolveu um problema, parte para o próximo.
                </p>
                {" "}
              </div>
              {" "}
              <div style={{ display: "flex", flexDirection: "column", borderTop: "1px solid #303036" }}>
                {" "}
                <article className="row" style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", gap: "14px clamp(24px, 3.4vw, 48px)", padding: "clamp(22px, 2.8vw, 34px) clamp(12px, 1.6vw, 20px)", marginInline: "calc(-1 * clamp(12px, 1.6vw, 20px))", borderBottom: "1px solid #232327", borderRadius: "14px" }}>
                  {" "}
                  <div style={{ flex: "1 1 270px", display: "flex", gap: "16px", alignItems: "flex-start" }}>
                    <span aria-hidden="true" style={{ flex: "none", width: "48px", height: "48px", borderRadius: "14px", background: "rgba(94,224,160,0.13)", boxShadow: "inset 0 0 0 1px rgba(94,224,160,0.26)", display: "flex", alignItems: "center", justifyContent: "center", color: "#5EE0A0" }}>
                      <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" style={{ flex: "none", display: "block" }}>
                        <rect x="3" y="3" width="18" height="18" rx="3.5" fill="currentColor" opacity=".4" />
                        <path d="M6.8 15.6l3.4-3.6 3 2.4 4-5.2" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M14.4 8.4h3.4v3.4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                      <h3 style={{ margin: "0", display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "2px 12px", fontSize: "clamp(1.5rem, 2.2vw, 1.875rem)", fontWeight: "800", letterSpacing: "-0.03em", lineHeight: "1.1", color: "#F3F2ED" }}>
                        Artha
                        <span style={{ fontSize: ".9375rem", fontWeight: "500", letterSpacing: "0", color: "#8C8B85" }}>
                          Financeiro
                        </span>
                      </h3>
                      <p style={{ margin: "0", fontSize: "1rem", lineHeight: "1.45", color: "#ABAAA3", maxWidth: "28ch", textWrap: "pretty" }}>
                        O extrato do banco diz uma coisa. A planilha diz outra.
                      </p>
                      <span style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "8px", marginTop: "6px", padding: "5px 12px 5px 10px", borderRadius: "999px", background: "rgba(94,224,160,0.1)", color: "#5EE0A0", fontSize: ".8125rem", fontWeight: "600", whiteSpace: "nowrap" }}>
                        <span className="blink" style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#5EE0A0" }} />
                        Lucro de março: R$ 18.420
                      </span>
                    </div>
                  </div>
                  {" "}
                  <ul style={{ flex: "1.3 1 320px", margin: "0", padding: "4px 0 0", listStyle: "none", display: "flex", flexDirection: "column", gap: "10px", fontSize: "1rem", lineHeight: "1.45", color: "#F3F2ED" }}>
                    <li style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="#5EE0A0" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", marginTop: "4px" }}>
                        <path d="M4 10.5l4 4 8-9" />
                      </svg>
                      <span>
                        Importe o extrato do banco e veja o DRE do mês pronto
                      </span>
                    </li>
                    <li style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="#5EE0A0" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", marginTop: "4px" }}>
                        <path d="M4 10.5l4 4 8-9" />
                      </svg>
                      <span>
                        Saiba hoje se vai faltar caixa nos próximos 30 dias
                      </span>
                    </li>
                    <li style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="#5EE0A0" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", marginTop: "4px" }}>
                        <path d="M4 10.5l4 4 8-9" />
                      </svg>
                      <span>
                        Empresa e contas pessoais no mesmo acesso, sem misturar
                      </span>
                    </li>
                  </ul>
                  {" "}
                  <div style={{ flex: "0 1 200px", display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
                    <a className="gl" href="https://www.artha.tec.br/" target="_blank" rel="noopener" style={{ display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "44px", color: "#F5B93A", fontWeight: "700", textDecoration: "none" }}>
                      {"Abrir demonstração "}
                      <span className="go" style={{ display: "flex" }}>
                        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M7 5h8v8M15 5L5 15" />
                        </svg>
                      </span>
                    </a>
                    <a className="lnk" href="https://www.artha.tec.br/" target="_blank" rel="noopener" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", color: "#ABAAA3", fontWeight: "500", textDecoration: "none" }}>
                      Testar o app
                    </a>
                  </div>
                  {" "}
                </article>
                {" "}
                <article className="row" style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", gap: "14px clamp(24px, 3.4vw, 48px)", padding: "clamp(22px, 2.8vw, 34px) clamp(12px, 1.6vw, 20px)", marginInline: "calc(-1 * clamp(12px, 1.6vw, 20px))", borderBottom: "1px solid #232327", borderRadius: "14px" }}>
                  {" "}
                  <div style={{ flex: "1 1 270px", display: "flex", gap: "16px", alignItems: "flex-start" }}>
                    <span aria-hidden="true" style={{ flex: "none", width: "48px", height: "48px", borderRadius: "14px", background: "rgba(255,143,177,0.13)", boxShadow: "inset 0 0 0 1px rgba(255,143,177,0.26)", display: "flex", alignItems: "center", justifyContent: "center", color: "#FF8FB1" }}>
                      <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" style={{ flex: "none", display: "block" }}>
                        <path d="M4 21v-1.5A6.5 6.5 0 0 1 10.5 13h3a6.5 6.5 0 0 1 6.5 6.5V21a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z" fill="currentColor" opacity=".4" />
                        <circle cx="12" cy="7" r="4.6" fill="currentColor" />
                        <rect x="10" y="16" width="4" height="3.6" rx="1.2" fill="currentColor" />
                      </svg>
                    </span>
                    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                      <h3 style={{ margin: "0", display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "2px 12px", fontSize: "clamp(1.5rem, 2.2vw, 1.875rem)", fontWeight: "800", letterSpacing: "-0.03em", lineHeight: "1.1", color: "#F3F2ED" }}>
                        Squadra
                        <span style={{ fontSize: ".9375rem", fontWeight: "500", letterSpacing: "0", color: "#8C8B85" }}>
                          Pessoas e ponto
                        </span>
                      </h3>
                      <p style={{ margin: "0", fontSize: "1rem", lineHeight: "1.45", color: "#ABAAA3", maxWidth: "28ch", textWrap: "pretty" }}>
                        Contracheque impresso, admissão por WhatsApp, ponto no papel.
                      </p>
                      <span style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "8px", marginTop: "6px", padding: "5px 12px 5px 10px", borderRadius: "999px", background: "rgba(255,143,177,0.1)", color: "#FF8FB1", fontSize: ".8125rem", fontWeight: "600", whiteSpace: "nowrap" }}>
                        <span className="blink" style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#FF8FB1" }} />
                        46 de 48 bateram ponto
                      </span>
                    </div>
                  </div>
                  {" "}
                  <ul style={{ flex: "1.3 1 320px", margin: "0", padding: "4px 0 0", listStyle: "none", display: "flex", flexDirection: "column", gap: "10px", fontSize: "1rem", lineHeight: "1.45", color: "#F3F2ED" }}>
                    <li style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="#FF8FB1" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", marginTop: "4px" }}>
                        <path d="M4 10.5l4 4 8-9" />
                      </svg>
                      <span>
                        Admissão por um link: o candidato manda tudo pelo celular
                      </span>
                    </li>
                    <li style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="#FF8FB1" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", marginTop: "4px" }}>
                        <path d="M4 10.5l4 4 8-9" />
                      </svg>
                      <span>
                        Ponto pelo celular, com o rosto conferido e banco de horas
                      </span>
                    </li>
                    <li style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="#FF8FB1" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", marginTop: "4px" }}>
                        <path d="M4 10.5l4 4 8-9" />
                      </svg>
                      <span>
                        Contracheque assinado no celular, e você vê quem falta assinar
                      </span>
                    </li>
                  </ul>
                  {" "}
                  <div style={{ flex: "0 1 200px", display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
                    <a className="gl" href="https://squadra.tec.br/" target="_blank" rel="noopener" style={{ display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "44px", color: "#F5B93A", fontWeight: "700", textDecoration: "none" }}>
                      {"Abrir demonstração "}
                      <span className="go" style={{ display: "flex" }}>
                        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M7 5h8v8M15 5L5 15" />
                        </svg>
                      </span>
                    </a>
                    <a className="lnk" href="https://squadra.tec.br/" target="_blank" rel="noopener" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", color: "#ABAAA3", fontWeight: "500", textDecoration: "none" }}>
                      Testar o app
                    </a>
                  </div>
                  {" "}
                </article>
                {" "}
                <article className="row" style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", gap: "14px clamp(24px, 3.4vw, 48px)", padding: "clamp(22px, 2.8vw, 34px) clamp(12px, 1.6vw, 20px)", marginInline: "calc(-1 * clamp(12px, 1.6vw, 20px))", borderBottom: "1px solid #232327", borderRadius: "14px" }}>
                  {" "}
                  <div style={{ flex: "1 1 270px", display: "flex", gap: "16px", alignItems: "flex-start" }}>
                    <span aria-hidden="true" style={{ flex: "none", width: "48px", height: "48px", borderRadius: "14px", background: "rgba(245,185,58,0.13)", boxShadow: "inset 0 0 0 1px rgba(245,185,58,0.26)", display: "flex", alignItems: "center", justifyContent: "center", color: "#F5B93A" }}>
                      <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" style={{ flex: "none", display: "block" }}>
                        <rect x="4" y="10" width="16" height="12" rx="2.5" fill="currentColor" opacity=".4" />
                        <path d="M4.7 3h14.6a1.5 1.5 0 0 1 1.45 1.1l1.05 3.9a3 3 0 0 1-2.9 3.8H5.1a3 3 0 0 1-2.9-3.8l1.05-3.9A1.5 1.5 0 0 1 4.7 3z" fill="currentColor" />
                        <rect x="10" y="15.5" width="4" height="6.5" rx="1.2" fill="currentColor" />
                      </svg>
                    </span>
                    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                      <h3 style={{ margin: "0", display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "2px 12px", fontSize: "clamp(1.5rem, 2.2vw, 1.875rem)", fontWeight: "800", letterSpacing: "-0.03em", lineHeight: "1.1", color: "#F3F2ED" }}>
                        Merks
                        <span style={{ fontSize: ".9375rem", fontWeight: "500", letterSpacing: "0", color: "#8C8B85" }}>
                          Loja
                        </span>
                      </h3>
                      <p style={{ margin: "0", fontSize: "1rem", lineHeight: "1.45", color: "#ABAAA3", maxWidth: "28ch", textWrap: "pretty" }}>
                        A nota de compra chega e alguém passa a tarde digitando.
                      </p>
                      <span style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "8px", marginTop: "6px", padding: "5px 12px 5px 10px", borderRadius: "999px", background: "rgba(245,185,58,0.1)", color: "#F5B93A", fontSize: ".8125rem", fontWeight: "600", whiteSpace: "nowrap" }}>
                        <span className="blink" style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#F5B93A" }} />
                        R$ 6.310 vendidos hoje
                      </span>
                    </div>
                  </div>
                  {" "}
                  <ul style={{ flex: "1.3 1 320px", margin: "0", padding: "4px 0 0", listStyle: "none", display: "flex", flexDirection: "column", gap: "10px", fontSize: "1rem", lineHeight: "1.45", color: "#F3F2ED" }}>
                    <li style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="#F5B93A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", marginTop: "4px" }}>
                        <path d="M4 10.5l4 4 8-9" />
                      </svg>
                      <span>
                        A nota de compra vira estoque e conta a pagar, sem digitar
                      </span>
                    </li>
                    <li style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="#F5B93A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", marginTop: "4px" }}>
                        <path d="M4 10.5l4 4 8-9" />
                      </svg>
                      <span>
                        Vendas e margem do dia, hora a hora, no seu celular
                      </span>
                    </li>
                    <li style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="#F5B93A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", marginTop: "4px" }}>
                        <path d="M4 10.5l4 4 8-9" />
                      </svg>
                      <span>
                        Câmeras da loja ao vivo, ao lado das vendas
                      </span>
                    </li>
                  </ul>
                  {" "}
                  <div style={{ flex: "0 1 200px", display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
                    <a className="gl" href="https://site-merks.web.app/" target="_blank" rel="noopener" style={{ display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "44px", color: "#F5B93A", fontWeight: "700", textDecoration: "none" }}>
                      {"Abrir demonstração "}
                      <span className="go" style={{ display: "flex" }}>
                        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M7 5h8v8M15 5L5 15" />
                        </svg>
                      </span>
                    </a>
                    <a className="lnk" href="https://site-merks.web.app/" target="_blank" rel="noopener" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", color: "#ABAAA3", fontWeight: "500", textDecoration: "none" }}>
                      Testar o app
                    </a>
                  </div>
                  {" "}
                </article>
                {" "}
                <article className="row" style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", gap: "14px clamp(24px, 3.4vw, 48px)", padding: "clamp(22px, 2.8vw, 34px) clamp(12px, 1.6vw, 20px)", marginInline: "calc(-1 * clamp(12px, 1.6vw, 20px))", borderBottom: "1px solid #232327", borderRadius: "14px" }}>
                  {" "}
                  <div style={{ flex: "1 1 270px", display: "flex", gap: "16px", alignItems: "flex-start" }}>
                    <span aria-hidden="true" style={{ flex: "none", width: "48px", height: "48px", borderRadius: "14px", background: "rgba(255,154,77,0.13)", boxShadow: "inset 0 0 0 1px rgba(255,154,77,0.26)", display: "flex", alignItems: "center", justifyContent: "center", color: "#FF9A4D" }}>
                      <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" style={{ flex: "none", display: "block" }}>
                        <rect x="2" y="5" width="12.5" height="11.5" rx="2.5" fill="currentColor" opacity=".4" />
                        <path d="M14.5 8.5h3.4a2 2 0 0 1 1.7.95l2.1 3.4a2 2 0 0 1 .3 1.05v1.6a1 1 0 0 1-1 1h-6.5z" fill="currentColor" />
                        <circle cx="7" cy="17.4" r="2.7" fill="currentColor" />
                        <circle cx="17.2" cy="17.4" r="2.7" fill="currentColor" />
                      </svg>
                    </span>
                    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                      <h3 style={{ margin: "0", display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "2px 12px", fontSize: "clamp(1.5rem, 2.2vw, 1.875rem)", fontWeight: "800", letterSpacing: "-0.03em", lineHeight: "1.1", color: "#F3F2ED" }}>
                        Odos
                        <span style={{ fontSize: ".9375rem", fontWeight: "500", letterSpacing: "0", color: "#8C8B85" }}>
                          Frota
                        </span>
                      </h3>
                      <p style={{ margin: "0", fontSize: "1rem", lineHeight: "1.45", color: "#ABAAA3", maxWidth: "28ch", textWrap: "pretty" }}>
                        O caminhão rodou o mês inteiro. Deu lucro ou prejuízo?
                      </p>
                      <span style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "8px", marginTop: "6px", padding: "5px 12px 5px 10px", borderRadius: "999px", background: "rgba(255,154,77,0.1)", color: "#FF9A4D", fontSize: ".8125rem", fontWeight: "600", whiteSpace: "nowrap" }}>
                        <span className="blink" style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#FF9A4D" }} />
                        1 caminhão no prejuízo
                      </span>
                    </div>
                  </div>
                  {" "}
                  <ul style={{ flex: "1.3 1 320px", margin: "0", padding: "4px 0 0", listStyle: "none", display: "flex", flexDirection: "column", gap: "10px", fontSize: "1rem", lineHeight: "1.45", color: "#F3F2ED" }}>
                    <li style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="#FF9A4D" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", marginTop: "4px" }}>
                        <path d="M4 10.5l4 4 8-9" />
                      </svg>
                      <span>
                        Lucro ou prejuízo de cada veículo, com custo por km
                      </span>
                    </li>
                    <li style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="#FF9A4D" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", marginTop: "4px" }}>
                        <path d="M4 10.5l4 4 8-9" />
                      </svg>
                      <span>
                        Tudo o que vai vencer numa lista só: CNH, tacógrafo, óleo, pneus
                      </span>
                    </li>
                    <li style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="#FF9A4D" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", marginTop: "4px" }}>
                        <path d="M4 10.5l4 4 8-9" />
                      </svg>
                      <span>
                        Mude um valor no simulador e veja o resultado do mês
                      </span>
                    </li>
                  </ul>
                  {" "}
                  <div style={{ flex: "0 1 200px", display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
                    <a className="gl" href="https://site-odos.web.app/" target="_blank" rel="noopener" style={{ display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "44px", color: "#F5B93A", fontWeight: "700", textDecoration: "none" }}>
                      {"Abrir demonstração "}
                      <span className="go" style={{ display: "flex" }}>
                        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M7 5h8v8M15 5L5 15" />
                        </svg>
                      </span>
                    </a>
                  </div>
                  {" "}
                </article>
                {" "}
                <article className="row" style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", gap: "14px clamp(24px, 3.4vw, 48px)", padding: "clamp(22px, 2.8vw, 34px) clamp(12px, 1.6vw, 20px)", marginInline: "calc(-1 * clamp(12px, 1.6vw, 20px))", borderBottom: "1px solid #232327", borderRadius: "14px" }}>
                  {" "}
                  <div style={{ flex: "1 1 270px", display: "flex", gap: "16px", alignItems: "flex-start" }}>
                    <span aria-hidden="true" style={{ flex: "none", width: "48px", height: "48px", borderRadius: "14px", background: "rgba(111,184,255,0.13)", boxShadow: "inset 0 0 0 1px rgba(111,184,255,0.26)", display: "flex", alignItems: "center", justifyContent: "center", color: "#6FB8FF" }}>
                      <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" style={{ flex: "none", display: "block" }}>
                        <ellipse cx="12" cy="19.8" rx="7.5" ry="2.2" fill="currentColor" opacity=".4" />
                        <path d="M12 2a7.5 7.5 0 0 1 7.5 7.5c0 4.6-4.8 8.7-6.6 10a1.5 1.5 0 0 1-1.8 0c-1.8-1.3-6.6-5.4-6.6-10A7.5 7.5 0 0 1 12 2zM12 6.5a3 3 0 1 0 0 6a3 3 0 1 0 0-6z" fill="currentColor" fillRule="evenodd" />
                      </svg>
                    </span>
                    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                      <h3 style={{ margin: "0", display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "2px 12px", fontSize: "clamp(1.5rem, 2.2vw, 1.875rem)", fontWeight: "800", letterSpacing: "-0.03em", lineHeight: "1.1", color: "#F3F2ED" }}>
                        PIN
                        <span style={{ fontSize: ".9375rem", fontWeight: "500", letterSpacing: "0", color: "#8C8B85" }}>
                          Rastreamento
                        </span>
                      </h3>
                      <p style={{ margin: "0", fontSize: "1rem", lineHeight: "1.45", color: "#ABAAA3", maxWidth: "28ch", textWrap: "pretty" }}>
                        O veículo saiu e ninguém sabe onde ele está.
                      </p>
                      <span style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "8px", marginTop: "6px", padding: "5px 12px 5px 10px", borderRadius: "999px", background: "rgba(111,184,255,0.1)", color: "#6FB8FF", fontSize: ".8125rem", fontWeight: "600", whiteSpace: "nowrap" }}>
                        <span className="blink" style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#6FB8FF" }} />
                        14 veículos no mapa
                      </span>
                    </div>
                  </div>
                  {" "}
                  <ul style={{ flex: "1.3 1 320px", margin: "0", padding: "4px 0 0", listStyle: "none", display: "flex", flexDirection: "column", gap: "10px", fontSize: "1rem", lineHeight: "1.45", color: "#F3F2ED" }}>
                    <li style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="#6FB8FF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", marginTop: "4px" }}>
                        <path d="M4 10.5l4 4 8-9" />
                      </svg>
                      <span>
                        Veja no mapa onde está, a que velocidade e por onde passou
                      </span>
                    </li>
                    <li style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="#6FB8FF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", marginTop: "4px" }}>
                        <path d="M4 10.5l4 4 8-9" />
                      </svg>
                      <span>
                        Alerta no celular se correr demais ou sair da área que você marcou
                      </span>
                    </li>
                    <li style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="#6FB8FF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", marginTop: "4px" }}>
                        <path d="M4 10.5l4 4 8-9" />
                      </svg>
                      <span>
                        A partir de R$ 60 por mês por veículo, rastreador à parte
                      </span>
                    </li>
                  </ul>
                  {" "}
                  <div style={{ flex: "0 1 200px", display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
                    <a className="gl" href="https://pin.tec.br/" target="_blank" rel="noopener" style={{ display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "44px", color: "#F5B93A", fontWeight: "700", textDecoration: "none" }}>
                      {"Abrir demonstração "}
                      <span className="go" style={{ display: "flex" }}>
                        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M7 5h8v8M15 5L5 15" />
                        </svg>
                      </span>
                    </a>
                    <a className="lnk" href="https://pin.tec.br/" target="_blank" rel="noopener" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", color: "#ABAAA3", fontWeight: "500", textDecoration: "none" }}>
                      Testar o app
                    </a>
                  </div>
                  {" "}
                </article>
                {" "}
                <article className="row" style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", gap: "14px clamp(24px, 3.4vw, 48px)", padding: "clamp(22px, 2.8vw, 34px) clamp(12px, 1.6vw, 20px)", marginInline: "calc(-1 * clamp(12px, 1.6vw, 20px))", borderBottom: "1px solid #232327", borderRadius: "14px" }}>
                  {" "}
                  <div style={{ flex: "1 1 270px", display: "flex", gap: "16px", alignItems: "flex-start" }}>
                    <span aria-hidden="true" style={{ flex: "none", width: "48px", height: "48px", borderRadius: "14px", background: "rgba(183,156,255,0.13)", boxShadow: "inset 0 0 0 1px rgba(183,156,255,0.26)", display: "flex", alignItems: "center", justifyContent: "center", color: "#B79CFF" }}>
                      <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" style={{ flex: "none", display: "block" }}>
                        <rect x="4" y="4" width="16" height="18" rx="3" fill="currentColor" opacity=".4" />
                        <rect x="8" y="2" width="8" height="4.6" rx="1.8" fill="currentColor" />
                        <path d="M8.4 13.6l2.6 2.6 4.8-5.2" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                      <h3 style={{ margin: "0", display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "2px 12px", fontSize: "clamp(1.5rem, 2.2vw, 1.875rem)", fontWeight: "800", letterSpacing: "-0.03em", lineHeight: "1.1", color: "#F3F2ED" }}>
                        promotor.tec
                        <span style={{ fontSize: ".9375rem", fontWeight: "500", letterSpacing: "0", color: "#8C8B85" }}>
                          Equipe de rua
                        </span>
                      </h3>
                      <p style={{ margin: "0", fontSize: "1rem", lineHeight: "1.45", color: "#ABAAA3", maxWidth: "28ch", textWrap: "pretty" }}>
                        O promotor diz que passou na loja. Dá para conferir?
                      </p>
                      <span style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "8px", marginTop: "6px", padding: "5px 12px 5px 10px", borderRadius: "999px", background: "rgba(183,156,255,0.1)", color: "#B79CFF", fontSize: ".8125rem", fontWeight: "600", whiteSpace: "nowrap" }}>
                        <span className="blink" style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#B79CFF" }} />
                        23 de 41 lojas visitadas
                      </span>
                    </div>
                  </div>
                  {" "}
                  <ul style={{ flex: "1.3 1 320px", margin: "0", padding: "4px 0 0", listStyle: "none", display: "flex", flexDirection: "column", gap: "10px", fontSize: "1rem", lineHeight: "1.45", color: "#F3F2ED" }}>
                    <li style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="#B79CFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", marginTop: "4px" }}>
                        <path d="M4 10.5l4 4 8-9" />
                      </svg>
                      <span>
                        Check-in com selfie e GPS: você sabe que ele esteve lá
                      </span>
                    </li>
                    <li style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="#B79CFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", marginTop: "4px" }}>
                        <path d="M4 10.5l4 4 8-9" />
                      </svg>
                      <span>
                        Foto da gôndola antes e depois, com horário
                      </span>
                    </li>
                    <li style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="#B79CFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", marginTop: "4px" }}>
                        <path d="M4 10.5l4 4 8-9" />
                      </svg>
                      <span>
                        Preço, validade e ruptura de cada loja, em PDF para a diretoria
                      </span>
                    </li>
                  </ul>
                  {" "}
                  <div style={{ flex: "0 1 200px", display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
                    <a className="gl" href="https://promotor.tec.br/" target="_blank" rel="noopener" style={{ display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "44px", color: "#F5B93A", fontWeight: "700", textDecoration: "none" }}>
                      {"Abrir demonstração "}
                      <span className="go" style={{ display: "flex" }}>
                        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M7 5h8v8M15 5L5 15" />
                        </svg>
                      </span>
                    </a>
                    <a className="lnk" href="https://promotor.tec.br/" target="_blank" rel="noopener" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", color: "#ABAAA3", fontWeight: "500", textDecoration: "none" }}>
                      Testar o app
                    </a>
                  </div>
                  {" "}
                </article>
                {" "}
              </div>
              {" "}
              <p style={{ margin: "0", fontSize: ".8125rem", color: "#8C8B85" }}>
                Indicadores de exemplo, com dados fictícios.
              </p>
              {" "}
            </div>
            {" "}
          </section>
          {" "}
          <section id="comeco" style={{ maxWidth: "1200px", margin: "0 auto", paddingInline: "clamp(20px, 4vw, 40px)", boxSizing: "border-box", paddingBlock: "clamp(80px, 10vw, 136px)", display: "flex", flexDirection: "column", gap: "56px" }}>
            {" "}
            <h2 style={{ margin: "0", fontSize: "clamp(1.875rem, 3.5vw, 2.875rem)", fontWeight: "700", lineHeight: "1.1", letterSpacing: "-0.03em", textWrap: "balance", color: "#F3F2ED", maxWidth: "18ch" }}>
              Você não começa do zero. Nem sozinho.
            </h2>
            {" "}
            <div style={{ position: "relative" }}>
              {" "}
              <div className="hide-s" aria-hidden="true" style={{ position: "absolute", left: "28px", right: "28px", top: "27px", height: "2px", background: "#303036", overflow: "hidden" }}>
                <div className="rail" style={{ height: "100%", background: "#F5B93A", transformOrigin: "left" }} />
              </div>
              {" "}
              <ol style={{ position: "relative", margin: "0", padding: "0", listStyle: "none", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(230px, 100%), 1fr))", gap: "40px 32px" }}>
                {" "}
                <li style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                  {" "}
                  <span className="st" aria-hidden="true" style={{ animationDelay: "0s", width: "56px", height: "56px", borderRadius: "16px", background: "#18181B", boxShadow: "inset 0 0 0 1px #303036", color: "#ABAAA3", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" style={{ flex: "none", display: "block" }}>
                      <rect x="2" y="3.5" width="20" height="14.5" rx="3" fill="currentColor" opacity=".4" />
                      <path d="M10 7.9v5.7a.8.8 0 0 0 1.22.68l4.6-2.85a.8.8 0 0 0 0-1.36l-4.6-2.85A.8.8 0 0 0 10 7.9z" fill="currentColor" />
                      <rect x="7.5" y="19.8" width="9" height="2.2" rx="1.1" fill="currentColor" />
                    </svg>
                  </span>
                  {" "}
                  <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".875rem", fontWeight: "600", color: "#F5B93A" }}>
                    Passo 1
                  </span>
                  {" "}
                  <h3 style={{ margin: "0", fontSize: "1.3125rem", fontWeight: "800", letterSpacing: "-0.02em", lineHeight: "1.2", color: "#F3F2ED", textWrap: "balance", maxWidth: "16ch" }}>
                    Teste sem falar com ninguém
                  </h3>
                  {" "}
                  <p style={{ margin: "0", fontSize: "1rem", lineHeight: "1.55", color: "#ABAAA3", maxWidth: "30ch" }}>
                    Abra a demonstração e mexa à vontade. Sem cadastro, sem ligação de vendedor.
                  </p>
                  {" "}
                </li>
                <li style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                  {" "}
                  <span className="st" aria-hidden="true" style={{ animationDelay: "3s", width: "56px", height: "56px", borderRadius: "16px", background: "#18181B", boxShadow: "inset 0 0 0 1px #303036", color: "#ABAAA3", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" style={{ flex: "none", display: "block" }}>
                      <path d="M5.5 3h13A3.5 3.5 0 0 1 22 6.5v8a3.5 3.5 0 0 1-3.5 3.5H12l-4.4 3.5a1 1 0 0 1-1.6-.8V18h-.5A3.5 3.5 0 0 1 2 14.5v-8A3.5 3.5 0 0 1 5.500 3z" fill="currentColor" opacity=".4" />
                      <circle cx="8" cy="10.5" r="1.6" fill="currentColor" />
                      <circle cx="12" cy="10.5" r="1.6" fill="currentColor" />
                      <circle cx="16" cy="10.5" r="1.6" fill="currentColor" />
                    </svg>
                  </span>
                  {" "}
                  <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".875rem", fontWeight: "600", color: "#F5B93A" }}>
                    Passo 2
                  </span>
                  {" "}
                  <h3 style={{ margin: "0", fontSize: "1.3125rem", fontWeight: "800", letterSpacing: "-0.02em", lineHeight: "1.2", color: "#F3F2ED", textWrap: "balance", maxWidth: "16ch" }}>
                    Veja com os seus dados
                  </h3>
                  {" "}
                  <p style={{ margin: "0", fontSize: "1rem", lineHeight: "1.55", color: "#ABAAA3", maxWidth: "30ch" }}>
                    Gostou? A gente mostra o sistema funcionando com os produtos da sua loja ou com a sua frota.
                  </p>
                  {" "}
                </li>
                <li style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                  {" "}
                  <span className="st" aria-hidden="true" style={{ animationDelay: "6s", width: "56px", height: "56px", borderRadius: "16px", background: "#18181B", boxShadow: "inset 0 0 0 1px #303036", color: "#ABAAA3", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" style={{ flex: "none", display: "block" }}>
                      <rect x="3" y="3" width="18" height="18" rx="3.5" fill="currentColor" opacity=".4" />
                      <path d="M12 6.5v7.2" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M8.6 10.6l3.4 3.4 3.4-3.4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                      <rect x="6.5" y="16.3" width="11" height="2.4" rx="1.2" fill="currentColor" />
                    </svg>
                  </span>
                  {" "}
                  <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".875rem", fontWeight: "600", color: "#F5B93A" }}>
                    Passo 3
                  </span>
                  {" "}
                  <h3 style={{ margin: "0", fontSize: "1.3125rem", fontWeight: "800", letterSpacing: "-0.02em", lineHeight: "1.2", color: "#F3F2ED", textWrap: "balance", maxWidth: "16ch" }}>
                    Traga o que você já tem
                  </h3>
                  {" "}
                  <p style={{ margin: "0", fontSize: "1rem", lineHeight: "1.55", color: "#ABAAA3", maxWidth: "30ch" }}>
                    Planilhas, cadastros e documentos são importados. Você não redigita do zero.
                  </p>
                  {" "}
                </li>
                <li style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                  {" "}
                  <span className="st" aria-hidden="true" style={{ animationDelay: "9s", width: "56px", height: "56px", borderRadius: "16px", background: "#18181B", boxShadow: "inset 0 0 0 1px #303036", color: "#ABAAA3", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" style={{ flex: "none", display: "block" }}>
                      <circle cx="12" cy="12" r="10" fill="currentColor" opacity=".4" />
                      <path d="M7.4 12.4l3.1 3.1 6.1-6.4" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  {" "}
                  <span style={{ fontVariantNumeric: "tabular-nums", fontFeatureSettings: "'tnum' 1", fontSize: ".875rem", fontWeight: "600", color: "#F5B93A" }}>
                    Passo 4
                  </span>
                  {" "}
                  <h3 style={{ margin: "0", fontSize: "1.3125rem", fontWeight: "800", letterSpacing: "-0.02em", lineHeight: "1.2", color: "#F3F2ED", textWrap: "balance", maxWidth: "16ch" }}>
                    Equipe treinada, sistema rodando
                  </h3>
                  {" "}
                  <p style={{ margin: "0", fontSize: "1rem", lineHeight: "1.55", color: "#ABAAA3", maxWidth: "30ch" }}>
                    A gente treina quem vai usar no dia a dia.
                  </p>
                  {" "}
                </li>
                {" "}
              </ol>
              {" "}
            </div>
            {" "}
          </section>
          {" "}
          <section id="sob-medida" style={{ background: "#111113", borderBlock: "1px solid #232327" }}>
            {" "}
            <div style={{ maxWidth: "1200px", margin: "0 auto", paddingInline: "clamp(20px, 4vw, 40px)", boxSizing: "border-box", paddingBlock: "clamp(80px, 10vw, 136px)", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(360px, 100%), 1fr))", gap: "48px clamp(40px, 6vw, 88px)", alignItems: "center" }}>
              {" "}
              <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                {" "}
                <h2 style={{ margin: "0", fontSize: "clamp(1.875rem, 3.5vw, 2.875rem)", fontWeight: "700", lineHeight: "1.1", letterSpacing: "-0.03em", textWrap: "balance", color: "#F3F2ED", maxWidth: "15ch" }}>
                  E a pergunta que só a sua empresa faz?
                </h2>
                {" "}
                <p style={{ margin: "0", fontSize: "clamp(1.0625rem, 1.25vw, 1.1875rem)", lineHeight: "1.55", color: "#ABAAA3", maxWidth: "58ch", textWrap: "pretty", maxWidth: "44ch" }}>
                  Toda empresa tem um jeito próprio de trabalhar. Quando o sistema pronto não dá conta, a gente adapta, integra ou constrói: o seu sistema, do seu jeito.
                </p>
                {" "}
                <ul style={{ margin: "0", padding: "10px 0 0", listStyle: "none", display: "flex", flexDirection: "column", gap: "18px" }}>
                  <li style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
                    <span aria-hidden="true" style={{ flex: "none", width: "44px", height: "44px", borderRadius: "13px", background: "rgba(245,185,58,0.13)", boxShadow: "inset 0 0 0 1px rgba(245,185,58,0.26)", display: "flex", alignItems: "center", justifyContent: "center", color: "#F5B93A" }}>
                      <svg aria-hidden="true" width="27" height="27" viewBox="0 0 24 24" style={{ flex: "none", display: "block" }}>
                        <rect x="3" y="3" width="18" height="18" rx="3.5" fill="currentColor" opacity=".4" />
                        <rect x="6" y="7.4" width="12" height="2.2" rx="1.1" fill="currentColor" />
                        <circle cx="9.5" cy="8.5" r="2.5" fill="currentColor" />
                        <rect x="6" y="14.4" width="12" height="2.2" rx="1.1" fill="currentColor" />
                        <circle cx="14.5" cy="15.5" r="2.5" fill="currentColor" />
                      </svg>
                    </span>
                    <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                      <span style={{ fontSize: "1.125rem", fontWeight: "800", letterSpacing: "-0.015em", color: "#F3F2ED" }}>
                        Customização
                      </span>
                      <span style={{ fontSize: "1rem", lineHeight: "1.5", color: "#ABAAA3" }}>
                        A gente ajusta os nossos sistemas à sua rotina, e não o contrário.
                      </span>
                    </span>
                  </li>
                  <li style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
                    <span aria-hidden="true" style={{ flex: "none", width: "44px", height: "44px", borderRadius: "13px", background: "rgba(245,185,58,0.13)", boxShadow: "inset 0 0 0 1px rgba(245,185,58,0.26)", display: "flex", alignItems: "center", justifyContent: "center", color: "#F5B93A" }}>
                      <svg aria-hidden="true" width="27" height="27" viewBox="0 0 24 24" style={{ flex: "none", display: "block" }}>
                        <rect x="8.2" y="2" width="2.4" height="5.6" rx="1.2" fill="currentColor" />
                        <rect x="13.4" y="2" width="2.4" height="5.6" rx="1.2" fill="currentColor" />
                        <path d="M6 7.2h12v3.8a6 6 0 0 1-12 0z" fill="currentColor" opacity=".4" />
                        <path d="M12 17v3.6" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                      <span style={{ fontSize: "1.125rem", fontWeight: "800", letterSpacing: "-0.015em", color: "#F3F2ED" }}>
                        Integração
                      </span>
                      <span style={{ fontSize: "1rem", lineHeight: "1.5", color: "#ABAAA3" }}>
                        Ligamos com o sistema que você já usa. Ninguém precisa trocar tudo.
                      </span>
                    </span>
                  </li>
                  <li style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
                    <span aria-hidden="true" style={{ flex: "none", width: "44px", height: "44px", borderRadius: "13px", background: "rgba(245,185,58,0.13)", boxShadow: "inset 0 0 0 1px rgba(245,185,58,0.26)", display: "flex", alignItems: "center", justifyContent: "center", color: "#F5B93A" }}>
                      <svg aria-hidden="true" width="27" height="27" viewBox="0 0 24 24" style={{ flex: "none", display: "block" }}>
                        <rect x="2" y="4" width="20" height="16" rx="3.5" fill="currentColor" opacity=".4" />
                        <path d="M9.6 9l-3 3 3 3" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M14.4 9l3 3-3 3" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                      <span style={{ fontSize: "1.125rem", fontWeight: "800", letterSpacing: "-0.015em", color: "#F3F2ED" }}>
                        Do zero
                      </span>
                      <span style={{ fontSize: "1rem", lineHeight: "1.5", color: "#ABAAA3" }}>
                        Se ainda não existe, a gente desenvolve para a sua operação.
                      </span>
                    </span>
                  </li>
                </ul>
                {" "}
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 18px", paddingTop: "14px" }}>
                  {" "}
                  <a className="bg" href="https://wa.me/5524992911174?text=Ol%C3%A1!%20Quero%20falar%20sobre%20um%20projeto%20personalizado." target="_blank" rel="noopener" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "10px", minHeight: "48px", padding: "0 20px", boxSizing: "border-box", fontSize: "1rem", fontWeight: "600", textDecoration: "none", borderRadius: "10px", whiteSpace: "nowrap", background: "#F5B93A", color: "#0A0A0B", minHeight: "52px", padding: "0 22px" }}>
                    {"Falar do meu projeto "}
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 10h12M11 5l5 5-5 5" />
                    </svg>
                  </a>
                  {" "}
                  <span style={{ fontSize: ".875rem", color: "#8C8B85" }}>
                    Abre o WhatsApp: (24) 99291-1174
                  </span>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              <div role="img" aria-label="Diagrama: o seu sistema ligado ao sistema que você já usa, às suas planilhas, ao banco e ao WhatsApp" style={{ position: "relative", width: "100%", maxWidth: "600px", aspectRatio: "560 / 380", marginInline: "auto" }}>
                {" "}
                <svg viewBox="0 0 560 380" preserveAspectRatio="none" fill="none" style={{ position: "absolute", inset: "0", width: "100%", height: "100%" }}>
                  <path d="M86 66 L280 190" stroke="#4A4A52" strokeWidth="1.5" strokeDasharray="3 6" />
                  <circle r="4.5" fill="#F5B93A">
                    <animateMotion dur="2.4s" begin="0s" repeatCount="indefinite" path="M86 66 L280 190" />
                  </circle>
                  <path d="M474 66 L280 190" stroke="#4A4A52" strokeWidth="1.5" strokeDasharray="3 6" />
                  <circle r="4.5" fill="#F5B93A">
                    <animateMotion dur="2.4s" begin="0.6s" repeatCount="indefinite" path="M474 66 L280 190" />
                  </circle>
                  <path d="M280 190 L86 314" stroke="#4A4A52" strokeWidth="1.5" strokeDasharray="3 6" />
                  <circle r="4.5" fill="#F5B93A">
                    <animateMotion dur="2.4s" begin="1.2s" repeatCount="indefinite" path="M280 190 L86 314" />
                  </circle>
                  <path d="M280 190 L474 314" stroke="#4A4A52" strokeWidth="1.5" strokeDasharray="3 6" />
                  <circle r="4.5" fill="#F5B93A">
                    <animateMotion dur="2.4s" begin="1.8s" repeatCount="indefinite" path="M280 190 L474 314" />
                  </circle>
                </svg>
                {" "}
                <div style={{ position: "absolute", left: "15.36%", top: "17.37%", transform: "translate(-50%, -50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
                  <span style={{ width: "56px", height: "56px", borderRadius: "16px", background: "#18181B", boxShadow: "inset 0 0 0 1px #303036", color: "#F3F2ED", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" style={{ flex: "none", display: "block" }}>
                      <rect x="2" y="4" width="20" height="16" rx="3.5" fill="currentColor" opacity=".4" />
                      <path d="M5.5 4h13A3.5 3.5 0 0 1 22 7.5V9H2V7.5A3.5 3.5 0 0 1 5.500 4z" fill="currentColor" />
                      <rect x="5" y="12" width="6" height="5" rx="1.2" fill="currentColor" />
                      <rect x="13" y="12" width="6" height="2.2" rx="1.1" fill="currentColor" />
                    </svg>
                  </span>
                  <span style={{ fontSize: ".875rem", fontWeight: "600", color: "#ABAAA3", whiteSpace: "nowrap" }}>
                    Sistema que você já usa
                  </span>
                </div>
                <div style={{ position: "absolute", left: "84.64%", top: "17.37%", transform: "translate(-50%, -50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
                  <span style={{ width: "56px", height: "56px", borderRadius: "16px", background: "#18181B", boxShadow: "inset 0 0 0 1px #303036", color: "#F3F2ED", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" style={{ flex: "none", display: "block" }}>
                      <rect x="3" y="3" width="18" height="18" rx="3.5" fill="currentColor" opacity=".4" />
                      <path d="M6.5 3h11A3.5 3.5 0 0 1 21 6.5V9H3V6.5A3.5 3.5 0 0 1 6.500 3z" fill="currentColor" />
                      <rect x="10.9" y="11" width="2.2" height="8" rx="1.1" fill="currentColor" />
                      <rect x="5.5" y="13.9" width="13" height="2.2" rx="1.1" fill="currentColor" />
                    </svg>
                  </span>
                  <span style={{ fontSize: ".875rem", fontWeight: "600", color: "#ABAAA3", whiteSpace: "nowrap" }}>
                    Suas planilhas
                  </span>
                </div>
                <div style={{ position: "absolute", left: "15.36%", top: "82.63%", transform: "translate(-50%, -50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
                  <span style={{ width: "56px", height: "56px", borderRadius: "16px", background: "#18181B", boxShadow: "inset 0 0 0 1px #303036", color: "#F3F2ED", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" style={{ flex: "none", display: "block" }}>
                      <rect x="5" y="10.5" width="3" height="7.5" rx="1" fill="currentColor" opacity=".4" />
                      <rect x="10.5" y="10.5" width="3" height="7.5" rx="1" fill="currentColor" opacity=".4" />
                      <rect x="16" y="10.5" width="3" height="7.5" rx="1" fill="currentColor" opacity=".4" />
                      <path d="M11.1 2.5a1.8 1.8 0 0 1 1.8 0l7.5 4.3c.95.55.56 2-.54 2H4.14c-1.1 0-1.49-1.45-.54-2z" fill="currentColor" />
                      <rect x="3" y="18.6" width="18" height="3" rx="1.5" fill="currentColor" />
                    </svg>
                  </span>
                  <span style={{ fontSize: ".875rem", fontWeight: "600", color: "#ABAAA3", whiteSpace: "nowrap" }}>
                    Banco
                  </span>
                </div>
                <div style={{ position: "absolute", left: "84.64%", top: "82.63%", transform: "translate(-50%, -50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
                  <span style={{ width: "56px", height: "56px", borderRadius: "16px", background: "#18181B", boxShadow: "inset 0 0 0 1px #303036", color: "#F3F2ED", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" style={{ flex: "none", display: "block" }}>
                      <path d="M5.5 3h13A3.5 3.5 0 0 1 22 6.5v8a3.5 3.5 0 0 1-3.5 3.5H12l-4.4 3.5a1 1 0 0 1-1.6-.8V18h-.5A3.5 3.5 0 0 1 2 14.5v-8A3.5 3.5 0 0 1 5.500 3z" fill="currentColor" opacity=".4" />
                      <circle cx="8" cy="10.5" r="1.6" fill="currentColor" />
                      <circle cx="12" cy="10.5" r="1.6" fill="currentColor" />
                      <circle cx="16" cy="10.5" r="1.6" fill="currentColor" />
                    </svg>
                  </span>
                  <span style={{ fontSize: ".875rem", fontWeight: "600", color: "#ABAAA3", whiteSpace: "nowrap" }}>
                    WhatsApp
                  </span>
                </div>
                {" "}
                <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: "10px" }}>
                  <span style={{ position: "relative", width: "88px", height: "88px", borderRadius: "24px", background: "#F5B93A", color: "#0A0A0B", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <span className="pingh" style={{ position: "absolute", inset: "0", borderRadius: "24px", boxShadow: "0 0 0 2px #F5B93A" }} />
                    <svg aria-hidden="true" width="46" height="46" viewBox="0 0 24 24" style={{ flex: "none", display: "block" }}>
                      <rect x="2" y="4" width="20" height="16" rx="3.5" fill="currentColor" opacity=".4" />
                      <path d="M9.6 9l-3 3 3 3" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M14.4 9l3 3-3 3" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <span style={{ fontSize: "1rem", fontWeight: "800", color: "#F3F2ED", whiteSpace: "nowrap", background: "#111113", padding: "0 8px" }}>
                    O seu sistema
                  </span>
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </section>
          {" "}
          <section id="duvidas" style={{ maxWidth: "1200px", margin: "0 auto", paddingInline: "clamp(20px, 4vw, 40px)", boxSizing: "border-box", paddingBlock: "clamp(80px, 10vw, 136px)", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(360px, 100%), 1fr))", gap: "32px clamp(40px, 6vw, 88px)", alignItems: "start" }}>
            {" "}
            <h2 style={{ margin: "0", fontSize: "clamp(1.875rem, 3.5vw, 2.875rem)", fontWeight: "700", lineHeight: "1.1", letterSpacing: "-0.03em", textWrap: "balance", color: "#F3F2ED", maxWidth: "12ch" }}>
              O que todo dono pergunta antes de contratar.
            </h2>
            {" "}
            <div style={{ display: "flex", flexDirection: "column", borderTop: "1px solid #303036" }}>
              {" "}
              <details style={{ borderBottom: "1px solid #232327" }}>
                {" "}
                <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px", minHeight: "64px", padding: "6px 0", fontSize: "1.125rem", fontWeight: "600", color: "#F3F2ED", cursor: "pointer" }}>
                  Preciso contratar os seis?
                  <svg className="pm" aria-hidden="true" width="20" height="20" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M5 8l6 6 6-6" />
                  </svg>
                </summary>
                {" "}
                <p style={{ margin: "0", padding: "0 0 22px", fontSize: "1rem", lineHeight: "1.6", color: "#ABAAA3", maxWidth: "64ch" }}>
                  Não. Cada sistema funciona sozinho. Comece pelo que mais dói e só contrate outro se fizer sentido para você.
                </p>
                {" "}
              </details>
              <details style={{ borderBottom: "1px solid #232327" }}>
                {" "}
                <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px", minHeight: "64px", padding: "6px 0", fontSize: "1.125rem", fontWeight: "600", color: "#F3F2ED", cursor: "pointer" }}>
                  Quanto custa?
                  <svg className="pm" aria-hidden="true" width="20" height="20" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M5 8l6 6 6-6" />
                  </svg>
                </summary>
                {" "}
                <p style={{ margin: "0", padding: "0 0 22px", fontSize: "1rem", lineHeight: "1.6", color: "#ABAAA3", maxWidth: "64ch" }}>
                  O PIN parte de R$ 60 por mês por veículo, com o rastreador à parte. [PREÇO DOS OUTROS SISTEMAS: informar valor ou como é calculado]
                </p>
                {" "}
              </details>
              <details style={{ borderBottom: "1px solid #232327" }}>
                {" "}
                <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px", minHeight: "64px", padding: "6px 0", fontSize: "1.125rem", fontWeight: "600", color: "#F3F2ED", cursor: "pointer" }}>
                  Vai dar trabalho para implantar?
                  <svg className="pm" aria-hidden="true" width="20" height="20" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M5 8l6 6 6-6" />
                  </svg>
                </summary>
                {" "}
                <p style={{ margin: "0", padding: "0 0 22px", fontSize: "1rem", lineHeight: "1.6", color: "#ABAAA3", maxWidth: "64ch" }}>
                  Menos do que você imagina. A gente importa as planilhas, os cadastros e os documentos que você já tem e treina a sua equipe. Você não começa do zero.
                </p>
                {" "}
              </details>
              <details style={{ borderBottom: "1px solid #232327" }}>
                {" "}
                <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px", minHeight: "64px", padding: "6px 0", fontSize: "1.125rem", fontWeight: "600", color: "#F3F2ED", cursor: "pointer" }}>
                  Minha equipe vai conseguir usar?
                  <svg className="pm" aria-hidden="true" width="20" height="20" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M5 8l6 6 6-6" />
                  </svg>
                </summary>
                {" "}
                <p style={{ margin: "0", padding: "0 0 22px", fontSize: "1rem", lineHeight: "1.6", color: "#ABAAA3", maxWidth: "64ch" }}>
                  Vai. O dia a dia é no celular e do jeito que todo mundo já faz: bater o ponto com o rosto, fotografar a nota, fazer o check-in na loja. E o treinamento é com a gente.
                </p>
                {" "}
              </details>
              <details style={{ borderBottom: "1px solid #232327" }}>
                {" "}
                <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px", minHeight: "64px", padding: "6px 0", fontSize: "1.125rem", fontWeight: "600", color: "#F3F2ED", cursor: "pointer" }}>
                  Funciona no celular?
                  <svg className="pm" aria-hidden="true" width="20" height="20" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M5 8l6 6 6-6" />
                  </svg>
                </summary>
                {" "}
                <p style={{ margin: "0", padding: "0 0 22px", fontSize: "1rem", lineHeight: "1.6", color: "#ABAAA3", maxWidth: "64ch" }}>
                  Sim, todos têm versão para celular. Artha, PIN e promotor.tec instalam direto pelo navegador, no Android e no iPhone, sem loja de aplicativos.
                </p>
                {" "}
              </details>
              <details style={{ borderBottom: "1px solid #232327" }}>
                {" "}
                <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px", minHeight: "64px", padding: "6px 0", fontSize: "1.125rem", fontWeight: "600", color: "#F3F2ED", cursor: "pointer" }}>
                  Já uso outro sistema. Tenho que trocar tudo?
                  <svg className="pm" aria-hidden="true" width="20" height="20" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M5 8l6 6 6-6" />
                  </svg>
                </summary>
                {" "}
                <p style={{ margin: "0", padding: "0 0 22px", fontSize: "1rem", lineHeight: "1.6", color: "#ABAAA3", maxWidth: "64ch" }}>
                  Não. A gente integra com o sistema que você já usa e, se precisar, desenvolve a ligação sob medida.
                </p>
                {" "}
              </details>
              <details style={{ borderBottom: "1px solid #232327" }}>
                {" "}
                <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px", minHeight: "64px", padding: "6px 0", fontSize: "1.125rem", fontWeight: "600", color: "#F3F2ED", cursor: "pointer" }}>
                  Os dados da minha empresa ficam protegidos?
                  <svg className="pm" aria-hidden="true" width="20" height="20" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M5 8l6 6 6-6" />
                  </svg>
                </summary>
                {" "}
                <p style={{ margin: "0", padding: "0 0 22px", fontSize: "1rem", lineHeight: "1.6", color: "#ABAAA3", maxWidth: "64ch" }}>
                  Cada empresa vê somente os próprios dados. Onde há foto ou biometria, como no ponto e no check-in, o uso é só para confirmar a presença, com termo de consentimento, conforme a LGPD.
                </p>
                {" "}
              </details>
              {" "}
            </div>
            {" "}
          </section>
          {" "}
          <section aria-label="Começar" style={{ background: "#F5B93A", color: "#0A0A0B" }}>
            {" "}
            <div style={{ maxWidth: "1200px", margin: "0 auto", paddingInline: "clamp(20px, 4vw, 40px)", boxSizing: "border-box", paddingBlock: "clamp(64px, 9vw, 128px)", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(380px, 100%), 1fr))", gap: "32px clamp(40px, 6vw, 88px)", alignItems: "end" }}>
              {" "}
              <h2 style={{ margin: "0", fontSize: "clamp(2.5rem, 5.6vw, 4.75rem)", fontWeight: "800", lineHeight: ".98", letterSpacing: "-0.04em", textWrap: "balance", color: "#0A0A0B" }}>
                Faça a primeira pergunta.
              </h2>
              {" "}
              <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                {" "}
                <p style={{ margin: "0", fontSize: "clamp(1.0625rem, 1.3vw, 1.25rem)", lineHeight: "1.5", color: "#1D1A10", maxWidth: "46ch" }}>
                  Abra uma demonstração agora e veja o sistema responder. Sem cadastro: ninguém pede o seu telefone. Prefere conversar antes? É só chamar.
                </p>
                {" "}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                  {" "}
                  <a className="bk" href="#sistemas" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "10px", minHeight: "48px", padding: "0 20px", boxSizing: "border-box", fontSize: "1rem", fontWeight: "600", textDecoration: "none", borderRadius: "10px", whiteSpace: "nowrap", background: "#0A0A0B", color: "#FFFFFF", minHeight: "52px", padding: "0 22px" }}>
                    {"Abrir uma demonstração "}
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 10h12M11 5l5 5-5 5" />
                    </svg>
                  </a>
                  {" "}
                  <a className="bko" href="https://wa.me/5524992911174?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20LP%20Gest%C3%A3o." target="_blank" rel="noopener" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "10px", minHeight: "48px", padding: "0 20px", boxSizing: "border-box", fontSize: "1rem", fontWeight: "600", textDecoration: "none", borderRadius: "10px", whiteSpace: "nowrap", background: "transparent", color: "#0A0A0B", boxShadow: "inset 0 0 0 2px #0A0A0B", minHeight: "52px" }}>
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3.5 15.5l1-3.2A6.5 6.5 0 1 1 7.6 15l-4.1.5z" />
                    </svg>
                    {" WhatsApp (24) 99291-1174"}
                  </a>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </section>
          {" "}
        </main>
        {" "}
        <footer>
          {" "}
          <div style={{ maxWidth: "1200px", margin: "0 auto", paddingInline: "clamp(20px, 4vw, 40px)", boxSizing: "border-box", paddingBlock: "32px 48px", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "16px 48px", fontSize: ".875rem", color: "#8C8B85" }}>
            {" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <span style={{ fontSize: "1rem", fontWeight: "800", letterSpacing: "-0.02em", color: "#F3F2ED" }}>
                LP Gestão
              </span>
              <span>
                L.P. Gestão Comercial Ltda. CNPJ 46.281.146/0001-53
              </span>
            </div>
            {" "}
            <span style={{ maxWidth: "44ch", lineHeight: "1.6" }}>
              Artha, Squadra, Merks, Odos, PIN e promotor.tec são sistemas da LP Gestão. As telas desta página usam dados de uma empresa fictícia.
            </span>
            {" "}
          </div>
          {" "}
        </footer>
        {" "}
      </div>
    );
  }
}
