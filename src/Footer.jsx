const { Logo } = window.Ember;

// At the bottom of every page. The company line has to be on the website by law.
export const Footer = () => (
  <footer class="w-wrap" style="padding-bottom: 48px">
    <div class="w-glints" aria-hidden="true"><span style="width: min(36%, 420px)" /><span style="width: min(22%, 260px)" /><span style="width: min(10%, 110px)" /></div>
    <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px 32px; margin-top: 48px">
      <a href="/" class="w-link" aria-label="Halfsun home page"><Logo size={36} /></a>
      <nav aria-label="Footer" style="display: flex; flex-wrap: wrap; gap: 0 24px">
        <a class="w-link" href="/support/">Help and support</a>
        <a class="w-link" href="/privacy/">Privacy policy</a>
        <a class="w-link" href="/terms/">Terms and conditions</a>
        <a class="w-link" href="mailto:halfsun@asteriskcollective.co.uk">Contact</a>
      </nav>
    </div>
    <p class="body-sm" style="margin: 16px 0 0; color: var(--ink-muted); max-width: 60em">Asterisk Collective Ltd. Registered in Northern Ireland, NI746207. Registered office: 86 Upper Newtownards Road, Belfast BT4 3EN.</p>
    <p class="body-sm" style="margin: 8px 0 0; color: var(--ink-muted); max-width: 60em">Apple Health and Apple Watch are trademarks of Apple Inc. Fitbit is a trademark of Google LLC.</p>
  </footer>
);
